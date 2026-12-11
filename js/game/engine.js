import { level, tuning } from './level.js';
import { Player } from './player.js';
import { Camera } from './camera.js';
import { Renderer } from './renderer.js';
import { updatePickups } from './checkpoints.js';
export class Engine {
  constructor(canvas, state, input, notify, layout = level) {
    this.layout = layout;
    this.state = state;
    this.input = input;
    this.notify = notify;
    this.coins = layout.stages.flatMap(stage => stage.coins);
    this.renderer = new Renderer(canvas);
    const bounds = [layout.floor, ...layout.stages.flatMap(stage => stage.surfaces), layout.reward];
    this.camera = new Camera(bounds);
    this.frame = this.frame.bind(this);
    window.addEventListener('resize', () => {
      if (this.running) this.resize();
    });
  }
  reset() {
    this.stop();
    this.state.reset(this.layout.spawn);
    this.completedStages = 0;
    this.solids = [this.layout.floor, ...this.objective.surfaces];
    this.availableCoins = [...this.objective.coins];
    this.lowestFloor = this.layout.floor.y;
    this.player = new Player(this.layout.spawn);
    this.renderer.resetEffects();
    this.time = 0;
  }
  get objective() {
    return this.layout.stages[this.completedStages];
  }
  syncProgress() {
    const stage = this.objective;
    if (!stage || !this.state.discovered.has(stage.id) ||
        this.state.coinCount(stage) !== stage.coins.length) return;
    this.completedStages++;
    if (this.objective) {
      this.solids.push(...this.objective.surfaces);
      this.availableCoins.push(...this.objective.coins);
    } else {
      this.solids.push(this.layout.reward);
    }
  }
  resize(snap = true) {
    this.renderer.resize();
    if (snap) this.follow(0, true);
    this.renderer.draw(this);
  }
  follow(dt, snap = false) {
    this.camera.follow(this.player, this.renderer.width, this.renderer.height, dt, snap);
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.last = null;
    this.accumulator = 0;
    this.resize(this.time === 0);
    this.frameId = requestAnimationFrame(this.frame);
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.frameId);
    this.input.clear();
  }
  get interactionTarget() {
    const floor = this.player.floor;
    if (this.layout.platforms.includes(floor)) return floor;
    if (
      !floor || floor !== this.layout.reward || this.state.finished ||
      this.objective
    ) return null;
    const distance = Math.abs(this.player.x + this.player.w / 2 - (floor.x + floor.w / 2));
    return distance <= floor.interactionRange ? floor : null;
  }
  update(dt) {
    this.time += dt;
    const airborne = !this.player.floor && this.player.vy > 80;
    if (this.player.update(this.input, this.solids, dt)) this.notify('jump');
    if (airborne && this.player.floor) this.notify('land', this.player);
    const before = this.state.collected.size;
    updatePickups(this.player, this.availableCoins, this.state, this.notify);
    if (this.state.collected.size !== before) this.syncProgress();
    const floor = this.player.floor;
    if (floor) this.lowestFloor = this.layout.stages[floor.number - 1]?.lowestY ?? floor.y;
    if (this.player.y > this.lowestFloor + tuning.fallDistance) {
      this.player.place(this.state.checkpoint);
      this.input.clear();
      this.follow(0, true);
    }
    this.follow(dt);
  }
  frame(now) {
    if (!this.running) return;
    if (this.last !== null) this.accumulator += Math.min(tuning.maxFrame, (now - this.last) / 1000);
    this.last = now;
    // Allow sub-nanosecond clock rounding at an exact fixed-step boundary.
    while (this.accumulator + 1e-9 >= tuning.step) {
      this.update(tuning.step);
      this.accumulator = Math.max(0, this.accumulator - tuning.step);
    }
    this.renderer.draw(this);
    this.notify('frame');
    this.frameId = requestAnimationFrame(this.frame);
  }
}
