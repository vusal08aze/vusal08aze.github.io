import { tuning } from './level.js';
import { clamp } from './physics.js';
export class Camera {
  constructor(solids) {
    this.minX = Math.min(...solids.map((s) => s.x)) - 90;
    this.maxX = Math.max(...solids.map((s) => s.x + s.w)) + 90;
  }
  follow(p, w, h, dt, snap = false) {
    const lookAhead = p.vx * Math.min(0.45, w / 1200);
    const x = clamp(p.x + p.w / 2 - w / 2 + lookAhead, this.minX, Math.max(this.minX, this.maxX - w));
    let y = p.y + p.h - h * 0.62;
    // Give short jumps a little headroom before moving the horizon.
    if (!snap && !p.floor)
      y = this.y + Math.sign(y - this.y) * Math.max(0, Math.abs(y - this.y) - 21);
    const blend = snap ? 1 : 1 - Math.exp(-tuning.cameraRate * dt);
    this.x = snap ? x : this.x + (x - this.x) * blend;
    this.y = snap ? y : this.y + (y - this.y) * blend;
  }
}
