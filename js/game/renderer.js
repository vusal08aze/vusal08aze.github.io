import { landscape } from '../ui/scenery.js';

function drawPlayer(c, p, time) {
  const stride = p.floor ? Math.round(Math.sin(time * 14) * Math.min(3, Math.abs(p.vx) / 50)) : 2;
  c.save();
  c.translate(Math.round(p.x + p.w / 2), Math.round(p.y));
  c.scale(p.facing, 1);
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  rect(-9, 28 + stride, 8, 12, '#48425a');
  rect(1, 28 - stride, 8, 12, '#575168');
  rect(-10, 38 + Math.min(0, stride), 10, 4, '#302a3e');
  rect(0, 38 - Math.max(0, stride), 11, 4, '#383143');
  rect(-10, 14, 19, 16, '#bcde85');
  rect(-10, 14, 4, 16, '#8ca663');
  rect(-13, 15, 6, 10, '#a7c778');
  rect(-13, 24, 6, 6, '#d5a881');
  rect(8, 15, 5, 11, '#d0e799');
  rect(8, 25, 5, 5, '#f3c79a');
  rect(-8, 1, 18, 13, '#f0c293');
  rect(-8, 1, 4, 13, '#d0a079');
  rect(-9, 0, 19, 5, '#4a3846');
  rect(-9, 4, 5, 5, '#4a3846');
  rect(2, 7, 2, 2, '#443544');
  rect(8, 7, 2, 2, '#443544');
  rect(5, 11, 3, 1, '#8f6254');
  c.restore();
}
function drawPlatform(c, p, number, camera, width) {
  const left = p.x,
    right = p.x + p.w;
  if (right < camera.x || left > camera.x + width) return;
  c.fillStyle = '#524561';
  c.fillRect(left, p.y, p.w, p.h);
  const start = Math.max(0, Math.floor((camera.x - left) / 24) - 1),
    end = Math.min(Math.ceil(p.w / 24), Math.ceil((camera.x + width - left) / 24) + 1);
  for (let i = start; i < end; i++) {
    const x = left + i * 24,
      w = Math.min(24, right - x);
    c.fillStyle = ['#736180', '#695974', '#796784'][i % 3];
    c.fillRect(x, p.y + 8, w - 1, 11);
    c.fillStyle = i % 2 ? '#665670' : '#5e4e69';
    c.fillRect(x + 1, p.y + 20, w - 2, p.h - 22);
    c.fillStyle = i % 2 ? '#a5c881' : '#b2cf8b';
    c.fillRect(x, p.y, w, 5);
    c.fillStyle = '#809e63';
    c.fillRect(x, p.y + 5, w, 4 + (i % 3));
    c.fillStyle = '#52465e';
    c.fillRect(x + 3, p.y + p.h, Math.min(13, w - 3), 4 + ((i * 7) % 15));
  }
  c.fillStyle = '#d6e7a6';
  c.fillRect(left, p.y, p.w, 2);
  const poleX = left + 36;
  c.fillStyle = '#534158';
  c.fillRect(poleX, p.y - 51, 4, 51);
  c.fillStyle = p.color || '#c3f683';
  c.fillRect(poleX + 4, p.y - 51, 24, 12);
  c.fillRect(poleX + 4, p.y - 39, 18, 3);
  c.font = 'bold 12px Consolas, monospace';
  const label = number ? String(number).padStart(2, '0') + ' / ' + p.title : 'SPAWN  ›';
  const labelWidth = c.measureText(label).width + 14;
  c.fillStyle = '#2b2339';
  c.fillRect(poleX - 4, p.y - 75, labelWidth, 19);
  c.fillStyle = p.color || '#c3f683';
  c.fillText(label, poleX + 3, p.y - 61);
}
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.c = canvas.getContext('2d');
    this.backdrop = document.createElement('canvas');
    this.backdrop.width = 800;
    this.backdrop.height = 480;
    landscape(this.backdrop.getContext('2d'), 800, 480);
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
    this.c.imageSmoothingEnabled = false;
  }
  draw(engine) {
    const { camera, player, time, coins, state, solids } = engine,
      c = this.c;
    const w = this.width,
      h = this.height;
    // Crop a wider backdrop on portrait screens to preserve the moon's aspect ratio.
    const bgW = Math.max(w + 80, (h * 800) / 480),
      bgH = (bgW * 480) / 800;
    const offset = Math.min(bgW - w, Math.max(0, camera.x * 0.025));
    c.drawImage(this.backdrop, -offset, (h - bgH) * 0.5, bgW, bgH);
    c.save();
    c.translate(-Math.round(camera.x), -Math.round(camera.y));
    solids.forEach((p, i) => drawPlatform(c, p, i, camera, w));
    for (const coin of coins) {
      if (state.collected.has(coin.id) || coin.x < camera.x - 10 || coin.x > camera.x + w + 10)
        continue;
      const x = Math.round(coin.x),
        y = Math.round(coin.y + Math.sin(time * 3 + coin.x) * 2);
      c.fillStyle = '#976429';
      c.fillRect(x - 6, y - 6, 12, 12);
      c.fillRect(x - 4, y - 9, 8, 18);
      c.fillStyle = '#ffc952';
      c.fillRect(x - 5, y - 5, 10, 10);
      c.fillRect(x - 3, y - 8, 6, 16);
      c.fillStyle = '#fff0a0';
      c.fillRect(x - 3, y - 5, 2, 9);
    }
    drawPlayer(c, player, time);
    c.restore();
  }
}
