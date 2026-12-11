import {
  avatar,
  block,
  cloud,
  coinArt,
  place,
  skyRidge,
  sparkle,
  tint,
  tree,
} from '../ui/voxel-art.js';

const ink = '#20384c';
function sprite(w, h, draw) {
  const image = document.createElement('canvas');
  image.width = w;
  image.height = h;
  draw(image.getContext('2d'));
  return image;
}
// Position is a fraction of platform width; speed is radians per game second.
const flagStyle = { position: 0.5, scale: 2, speed: 3.2 };
const poleX = (p) => p.x + p.w * (p.id === 'reward' ? 0.5 : flagStyle.position);
const flagMaterials = new Map();

function flagMaterial(color, activated) {
  const key = color + activated;
  if (!flagMaterials.has(key)) {
    const glow = sprite(80, 80, (c) => {
      const light = c.createRadialGradient(40, 40, 0, 40, 40, 40);
      light.addColorStop(0, color + (activated ? 'c0' : '82'));
      light.addColorStop(1, color + '00');
      c.fillStyle = light;
      c.fillRect(0, 0, 80, 80);
    });
    const folds = Array.from({ length: 13 }, (_, i) =>
      tint(color, (activated ? 0.17 : -0.15) + i * 0.027)
    );
    flagMaterials.set(key, { glow, folds });
  }
  return flagMaterials.get(key);
}

function checkpointFlag(c, p, time, activated, age, reduced) {
  const { speed } = flagStyle;
  const scale = flagStyle.scale * (p.id === 'reward' ? 1.2 : 1);
  const phase = (reduced ? 0 : time * speed) + p.x * 0.013;
  const { glow, folds } = flagMaterial(p.color, activated);
  c.save();
  c.translate(poleX(p), p.y);
  c.scale(scale, scale);
  c.drawImage(glow, -22, -67, 68, 68);
  c.fillStyle = '#465b70';
  c.fillRect(-1.5, -43, 3, 42);
  c.fillRect(-4, -2, 8, 2);
  c.fillStyle = '#b6cbd2';
  c.fillRect(-1.5, -43, 1, 41);
  c.fillStyle = activated ? '#fff7bf' : '#607992';
  c.fillRect(-2, -44, 4, 2);
  let top = -42,
    bottom = -29;
  for (let i = 1; i <= 12; i++) {
    const u = i / 12;
    const wave = phase - u * 5;
    const nextTop = -42 + Math.sin(wave) * 2.3 * u;
    const nextBottom = nextTop + 13 - Math.max(0, u - 0.75) * 13;
    const x = 1 + (i - 1) * 2;
    c.fillStyle = folds[Math.round(6 + 6 * Math.cos(wave))];
    c.beginPath();
    c.moveTo(x, top);
    c.lineTo(x + 2.15, nextTop);
    c.lineTo(x + 2.15, nextBottom);
    c.lineTo(x, bottom);
    c.closePath();
    c.fill();
    top = nextTop;
    bottom = nextBottom;
  }
  if (activated) sparkle(c, 6, -36, 2.5, '#fff9d6');
  for (let i = 0; i < 3; i++) {
    const rise = ((reduced ? 0 : time * 0.35) + i / 3) % 1;
    sparkle(c, -5 + i * 16 + Math.sin(phase + i), -28 - rise * 20, 0.9, '#fffde7');
  }
  if (!reduced && age >= 0 && age < 1) {
    c.globalAlpha = 1 - age;
    c.beginPath();
    c.ellipse(0, -2, 5 + age * 23, 2 + age * 7, 0, 0, Math.PI * 2);
    c.strokeStyle = p.color;
    c.lineWidth = 3;
    c.stroke();
    c.strokeStyle = '#fff9d9';
    c.lineWidth = 1;
    c.stroke();
  }
  c.restore();
}

function distantTower(c) {
  place(c, 48, 91, 1, () => {
    block(c, 0, 0, -13, 47, 30, 13, '#81afbb');
    block(c, 9, -1, 0, 12, 14, 61, '#9cc5d0');
    block(c, 35, -2, 0, 9, 13, 66, '#aacbd5');
    for (let i = 0; i < 4; i++) {
      const x = i % 2 === 0 ? 1 : 23;
      block(c, x, 2, i * 16, 29, 18, 5, ['#8ebdd2', '#afa8d2', '#d3b6ac', '#ceafc7'][i]);
    }
    block(c, 6, -1, 65, 43, 21, 5, '#a9c5d2');
  });
}
function platformTile(color, index) {
  return sprite(80, 42, (c) => {
    c.fillStyle = color;
    c.fillRect(0, 0, 80, 42);
    c.fillStyle = tint(color, 0.48);
    c.fillRect(0, 0, 80, 4);
    c.fillStyle = tint(color, -0.16);
    c.fillRect(0, 35, 80, 7);
    c.fillStyle = tint(color, -0.24);
    c.fillRect(77, 4, 3, 31);
    c.fillStyle = tint(color, 0.18);
    c.fillRect(1, 5, 2, 29);
    for (let i = 0; i < 2; i++) {
      const x = i * 37 + 12;
      c.save();
      c.translate(x, 19);
      c.fillStyle = tint(color, -0.14);
      switch (index) {
        case 2:
          c.rotate(Math.PI / 4);
          c.fillRect(-5, -5, 10, 10);
          break;
        case 3:
          c.transform(1, 0, -0.48, 1, 0, 0);
          c.fillRect(-2, -8, 5, 15);
          c.fillRect(7, -8, 5, 15);
          break;
        case 4:
          c.fillRect(-5, -4, 13, 10);
          c.fillStyle = tint(color, 0.2);
          c.fillRect(-3, -2, 8, 5);
          break;
        default:
          c.beginPath();
          c.arc(0, 0, 5, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = tint(color, 0.13);
          c.beginPath();
          c.arc(-1, -1, 4, 0, Math.PI * 2);
          c.fill();
      }
      c.restore();
    }
  });
}
function platform(c, p, index, camera, width, tile, state, time, renderer) {
  const right = p.x + p.w;
  if (right < camera.x - 12 || p.x > camera.x + width + 12) return;
  const color = p.color || '#83c969';
  c.fillStyle = tint(color, 0.37);
  c.beginPath();
  c.moveTo(p.x, p.y);
  c.lineTo(p.x + 8, p.y - 6);
  c.lineTo(right + 8, p.y - 6);
  c.lineTo(right, p.y);
  c.closePath();
  c.fill();
  c.fillStyle = tint(color, -0.33);
  c.beginPath();
  c.moveTo(right, p.y);
  c.lineTo(right + 8, p.y - 6);
  c.lineTo(right + 8, p.y + p.h - 6);
  c.lineTo(right, p.y + p.h);
  c.fill();
  const first = Math.max(0, Math.floor((camera.x - p.x) / 80));
  for (let x = p.x + first * 80; x < Math.min(right, camera.x + width + 80); x += 80) {
    const size = Math.min(80, right - x);
    c.drawImage(tile, 0, 0, size, 42, x, p.y, size, p.h);
    for (let k = 9; k < size - 4; k += 20) {
      c.fillStyle = tint(color, -0.07);
      c.fillRect(x + k, p.y - 5, 8, 3);
      c.fillStyle = tint(color, 0.64);
      c.fillRect(x + k, p.y - 6, 8, 2);
    }
  }
  if (p.stageId === 'contact') {
    c.fillStyle = tint(color, -0.34);
    c.fillRect(p.x + p.w * 0.14, p.y + p.h, p.w * 0.69, 6);
    c.fillStyle = tint(color, -0.45);
    c.fillRect(p.x + p.w * 0.33, p.y + p.h + 6, p.w * 0.32, 6);
  }
  if (p.stageId && !p.checkpoint) return;
  const active = state.checkpoint.id === p.id,
    seen = state.discovered.has(p.id);
  const x = p.x + 36,
    y = p.y;
  if (p.id !== 'spawn') {
    const activatedAt = renderer.flagTimes.get(p.id);
    checkpointFlag(
      c,
      p,
      time,
      p.id === 'reward' || activatedAt !== undefined,
      time - activatedAt,
      renderer.motion.matches
    );
  } else {
    c.fillStyle = '#526779';
    c.fillRect(x, y - 42, 3, 42);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(x + 3, y - 42);
    c.lineTo(x + 27, y - 42);
    c.lineTo(x + 22, y - 35);
    c.lineTo(x + 27, y - 29);
    c.lineTo(x + 3, y - 29);
    c.fill();
    if (active) {
      const glow = c.createRadialGradient(x + 12, y - 36, 1, x + 12, y - 36, 18);
      glow.addColorStop(0, '#fff5a899');
      glow.addColorStop(1, '#fff5a800');
      c.fillStyle = glow;
      c.fillRect(x - 7, y - 54, 36, 36);
      c.fillStyle = '#fff6ad';
      c.fillRect(x + 6, y - 40, 4, 8);
    }
  }
  const title =
    p.id === 'reward'
      ? '★  Finish'
      : index
        ? String(index).padStart(2, '0') + '  /  ' + p.title
        : 'Spawn';
  c.font = 'bold 12px "Segoe UI", sans-serif';
  const tw = Math.ceil(c.measureText(title).width) + 16 + (seen ? 16 : 0);
  const sx = p.checkpoint ? p.x + (p.w - tw) / 2 : x - 8;
  const sy = p.checkpoint ? y + (p.h - 23) / 2 : y - 73;
  if (sx + tw >= camera.x && sx <= camera.x + width) {
    c.fillStyle = ink;
    c.beginPath();
    c.roundRect(sx, sy, tw, 23, 4);
    c.fill();
    c.fillStyle = color;
    c.fillRect(sx + 3, sy + 5, 3, 12);
    c.fillStyle = '#fff';
    c.fillText(title, sx + 10, sy + 16);
    if (seen) {
      c.fillStyle = '#ccf39e';
      c.fillText('✓', sx + tw - 14, sy + 16);
    }
  }
}
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.c = canvas.getContext('2d');
    this.tiles = new Map();
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.cloud = sprite(85, 47, (c) => cloud(c, 17, 27, 1));
    this.mesa = sprite(155, 98, (c) =>
      place(c, 49, 41, 1, () => {
        block(c, 8, 8, -30, 61, 38, 27, '#80aeb4');
        block(c, 0, 0, -8, 85, 53, 8, '#9bcab2');
        tree(c, 28, 9, 0.65);
        tree(c, 63, 17, 0.46);
      })
    );
    this.tower = sprite(134, 140, distantTower);
    this.resetEffects();
  }
  resetEffects() {
    this.flagTimes = new Map();
    this.particles = [];
    this.landing = -Infinity;
    this.lastCheckpoint = null;
    this.facing = 1;
    this.turn = -Infinity;
  }
  resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight,
      dpr = Math.min(2, devicePixelRatio || 1);
    this.scale = Math.max(0.85, Math.min(2, w / 780, h / 420));
    this.width = w / this.scale;
    this.height = h / this.scale;
    if (this.canvas.width !== Math.round(w * dpr) || this.canvas.height !== Math.round(h * dpr)) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
    }
    this.c.setTransform(dpr * this.scale, 0, 0, dpr * this.scale, 0, 0);
  }
  effect(kind, source, time) {
    if (kind === 'land') this.landing = time;
    if (kind === 'checkpoint') {
      this.flagTimes.set(source.id, time);
      this.lastCheckpoint = { time, id: source.id };
    }
    if (this.motion.matches) return;
    const x =
      kind === 'land' ? source.x + source.w / 2 : kind === 'checkpoint' ? poleX(source) : source.x;
    const y =
      kind === 'land'
        ? source.y + source.h
        : source.y - (kind === 'checkpoint' ? 36 * flagStyle.scale : 0);
    const count = kind === 'coin' ? 10 : 7;
    const colors =
      kind === 'coin'
        ? ['#fff4af', '#ffc12c', '#f2a12c']
        : kind === 'land'
          ? ['#fff8e2', '#e9e7cd']
          : ['#fffad2', source.color, '#ffc064', '#9deeff'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * (i + 0.5)) / count;
      this.particles.push({
        x,
        y,
        born: time,
        life: 0.32 + (i % 3) * 0.09,
        vx: Math.cos(a) * (24 + (i % 3) * 15),
        vy: -Math.sin(a) * (kind === 'land' ? 22 : 59),
        color: colors[i % colors.length],
        size: kind === 'land' ? 3 : 2,
        checkpoint: kind === 'checkpoint',
        star: (kind === 'coin' || kind === 'checkpoint') && i % 2 === 0,
      });
    }
    if (this.particles.length > 80) this.particles.splice(0, this.particles.length - 80);
  }
  scenery(camera, time) {
    const c = this.c,
      w = this.width,
      h = this.height;
    c.fillStyle = '#a7ddfa';
    c.fillRect(0, 0, w, h);
    const lift = -camera.y * 0.045;
    skyRidge(c, w, h, camera.x * 0.065, h * 0.81 + lift, '#92cfdc', 62);
    skyRidge(c, w, h, camera.x * 0.14, h * 0.98 + lift, '#7fc1c2', 78);
    const drift = this.motion.matches ? 0 : time * 1.8;
    const clouds = camera.x * 0.1 - drift;
    for (let i = Math.floor(clouds / 185) - 1; i < (clouds + w) / 185 + 1; i++) {
      const s = 0.8 + (Math.cos(i * 4) + 1) * 0.3;
      const x = i * 185 - clouds,
        y = h * 0.13 + (Math.sin(i * 3.65) + 1) * h * 0.1 + lift;
      c.drawImage(this.cloud, x, y, 85 * s, 47 * s);
      if (i % 3 === 0) c.drawImage(this.cloud, x - 22 * s, y + 4 * s, 51 * s, 28 * s);
    }
    const offset = camera.x * 0.24;
    c.save();
    c.globalAlpha = 0.66;
    for (let i = Math.floor(offset / 282) - 1; i < (offset + w) / 282 + 1; i++) {
      const x = i * 282 - offset,
        y = h * 0.5 + Math.sin(i * 4.2) * h * 0.14 + lift;
      if (i % 3 === 1) c.drawImage(this.tower, x, y - 39, 132, 138);
      else c.drawImage(this.mesa, x, y, 120, 76);
    }
    c.restore();
  }
  draw(engine) {
    const { camera, player: p, time, availableCoins, state, solids } = engine,
      c = this.c;
    this.scenery(camera, time);
    c.save();
    c.translate(-Math.round(camera.x), -Math.round(camera.y));
    solids.forEach((p) => {
      const color = p.color || '#83c969';
      const index = p.number ?? 0;
      if (!this.tiles.has(color)) this.tiles.set(color, platformTile(color, index));
      platform(c, p, index, camera, this.width, this.tiles.get(color), state, time, this);
    });
    const t = this.motion.matches ? 0 : time;
    for (const coin of availableCoins) {
      if (
        state.collected.has(coin.id) ||
        coin.x < camera.x - 12 ||
        coin.x > camera.x + this.width + 12
      )
        continue;
      coinArt(c, coin.x, coin.y + Math.sin(t * 3 + coin.x) * 2, 8.5, t * 2.5 + coin.x * 0.002);
    }
    if (p.facing !== this.facing) {
      this.turn = time;
      this.facing = p.facing;
    }
    const air = p.floor ? 0 : p.vy < 0 ? 1 : -1;
    const land = Math.max(0, 1 - (time - this.landing) / 0.16);
    if (p.floor) {
      c.fillStyle = '#284b6345';
      c.beginPath();
      c.ellipse(p.x + p.w / 2, p.floor.y, 12, 2.6, 0, 0, Math.PI * 2);
      c.fill();
    }
    avatar(c, p.x + p.w / 2, p.y + p.h - 2, 0.75, {
      facing: p.facing,
      air,
      stride: p.floor ? Math.sin(time * 14) * Math.min(5, Math.abs(p.vx) / 31) : 0,
      squash: this.motion.matches ? 0 : land - air * 0.42,
      turn: Math.max(0, 1 - (time - this.turn) / 0.12),
      breath: this.motion.matches || !p.floor ? 0 : Math.sin(time * 3) * 0.35,
    });
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const part = this.particles[i],
        age = time - part.born;
      if (age >= part.life || (part.checkpoint && this.motion.matches)) {
        this.particles.splice(i, 1);
        continue;
      }
      const x = part.x + part.vx * age,
        y = part.y + part.vy * age + 43 * age * age;
      c.globalAlpha = 1 - age / part.life;
      if (part.star) sparkle(c, x, y, part.size * 1.7, part.color);
      else {
        c.fillStyle = part.color;
        c.fillRect(x, y, part.size, part.size);
      }
    }
    c.globalAlpha = 1;
    c.restore();
  }
}
