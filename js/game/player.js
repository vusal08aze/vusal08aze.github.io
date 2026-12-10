import { tuning } from './level.js';
import { approach, moveBody } from './physics.js';
export class Player {
  constructor(spawn) {
    this.w = tuning.playerWidth;
    this.h = tuning.playerHeight;
    this.facing = 1;
    this.place(spawn);
  }
  place(point) {
    this.x = point.x;
    this.y = point.y;
    this.vx = 0;
    this.vy = 0;
    this.floor = null;
    this.grace = 0;
    this.buffer = 0;
  }
  update(input, solids, dt) {
    const axis = input.axis;
    if (axis) this.facing = axis;
    this.vx = approach(
      this.vx,
      axis * tuning.speed,
      (axis ? tuning.acceleration : tuning.braking) * dt
    );
    this.grace = this.floor ? tuning.coyoteTime : Math.max(0, this.grace - dt);
    this.buffer = input.takeJump() ? tuning.jumpBuffer : Math.max(0, this.buffer - dt);
    const jumped = this.grace > 0 && this.buffer > 0;
    if (jumped) {
      this.vy = -tuning.jumpSpeed;
      this.grace = 0;
      this.buffer = 0;
    }
    this.vy = Math.min(tuning.maxFall, this.vy + tuning.gravity * dt);
    this.floor = moveBody(this, solids, dt);
    return jumped;
  }
}
