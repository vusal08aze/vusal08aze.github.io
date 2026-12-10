const overlaps = (a, size, b, length) => a < b + length && a + size > b;
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export function approach(value, target, amount) {
  return value + clamp(target - value, -amount, amount);
}
// Resolve the first crossed face on each axis. An exact top contact remains grounded.
export function moveBody(body, solids, dt) {
  let x = body.x + body.vx * dt;
  for (const s of solids) {
    if (!overlaps(body.y, body.h, s.y, s.h)) continue;
    if (body.vx > 0 && body.x + body.w <= s.x && x + body.w >= s.x) x = Math.min(x, s.x - body.w);
    if (body.vx < 0 && body.x >= s.x + s.w && x <= s.x + s.w) x = Math.max(x, s.x + s.w);
  }
  if (x !== body.x + body.vx * dt) body.vx = 0;
  body.x = x;
  let y = body.y + body.vy * dt,
    floor = null;
  for (const s of solids) {
    if (!overlaps(x, body.w, s.x, s.w)) continue;
    if (body.vy >= 0 && body.y + body.h <= s.y && y + body.h >= s.y) {
      y = s.y - body.h;
      floor = s;
    }
    if (body.vy < 0 && body.y >= s.y + s.h && y <= s.y + s.h) y = s.y + s.h;
  }
  if (floor || y !== body.y + body.vy * dt) body.vy = 0;
  body.y = y;
  return floor;
}
