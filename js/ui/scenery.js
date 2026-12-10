import { avatar, block, brick, cloud, coinArt, place, sparkle, tree } from './voxel-art.js';
import { level } from '../game/level.js';

function flag(c, x, y, scale) {
  place(c, x, y, scale, () => {
    block(c, -5, -2, 0, 12, 8, 4, '#d4e6ef');
    block(c, 0, 0, 3, 3, 3, 48, '#435a70');
    c.fillStyle = '#ff735e';
    c.beginPath();
    c.moveTo(2, -48);
    c.lineTo(36, -41);
    c.lineTo(28, -35);
    c.lineTo(35, -27);
    c.lineTo(2, -34);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff3da';
    c.fillRect(7, -43, 3, 7);
  });
}
function island(c) {
  // A terraced underside, a tiled grass cap, trees and studs all share one projection.
  block(c, 30, 25, -78, 115, 74, 28, '#9c7457');
  block(c, 10, 14, -54, 154, 109, 30, '#b28761');
  block(c, 0, 0, -29, 182, 134, 25, '#c89b65');
  for (const [x, z, w, h] of [
    [0, 112, 24, 10],
    [35, 126, 51, 7],
    [102, 119, 29, 15],
    [145, 116, 22, 9],
  ])
    block(c, x, z, -24, w, 134 - z, h, '#b38456');
  brick(c, -3, -2, -9, 188, 139, 12, '#7bce55', 8, 6);
}
function stageLayer(scale) {
  const image = document.createElement('canvas');
  image.width = 720 * scale;
  image.height = 470 * scale;
  const c = image.getContext('2d');
  c.scale(scale, scale);
  // Faded floating mesas establish distance behind the playable course.
  c.save();
  c.globalAlpha = 0.32;
  place(c, 18, 351, 0.8, () => {
    block(c, 8, 12, -59, 109, 64, 44, '#85babd');
    block(c, 0, 0, -18, 132, 89, 19, '#93d7b6');
    tree(c, 46, 12, 0.8);
  });
  place(c, 643, 259, 0.82, () => {
    block(c, 0, 0, -50, 126, 75, 50, '#84babe');
    tree(c, 31, 10, 0.7);
    tree(c, 84, 15, 0.52);
  });
  c.restore();
  const colors = level.platforms.map((p) => p.color);
  place(c, 664, 90, 0.7, () => {
    brick(c, 0, 0, 0, 86, 67, 18, colors[3], 4, 3);
    flag(c, 45, 4, 0.86);
  });
  place(c, 562, 140, 0.78, () => brick(c, 0, 0, 0, 72, 50, 18, colors[2], 3, 2));
  place(c, 493, 184, 0.85, () => brick(c, 0, 0, 0, 76, 59, 19, colors[1], 3, 2));
  place(c, 445, 223, 0.88, () => brick(c, 0, 0, 0, 73, 62, 20, colors[0], 3, 2));
  place(c, 268, 273, 1.22, () => island(c));
  tree(c, 252, 277, 1.36);
  tree(c, 228, 285, 0.7);
  flag(c, 455, 300, 0.87);
  c.fillStyle = '#386c4d42';
  c.beginPath();
  c.ellipse(342, 327, 51, 12, 0.12, 0, Math.PI * 2);
  c.fill();
  return image;
}
export function drawPreview(canvas) {
  const c = canvas.getContext('2d');
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 720 * scale;
  canvas.height = 470 * scale;
  const layer = stageLayer(scale),
    motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0,
    visible = false,
    last = -Infinity;
  function draw(ms) {
    const t = motion.matches ? 0 : ms / 1000;
    if (ms - last >= 32 || motion.matches) {
      last = ms;
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.clearRect(0, 0, 720, 470);
      for (const [x, y, s] of [
        [64, 98, 1.2],
        [362, 54, 0.85],
        [583, 67, 1.25],
        [612, 230, 0.65],
      ])
        cloud(c, x + Math.sin(t * 0.18 + x) * 7, y, s);
      c.drawImage(layer, 0, 0, 720, 470);
      avatar(c, 341, 318, 3.05, { wave: true, breath: Math.sin(t * 1.7) * 0.25 });
      for (const [i, x, y, r] of [
        [0, 404, 208, 13],
        [1, 427, 181, 13],
        [2, 455, 156, 12],
      ])
        coinArt(c, x, y + Math.sin(t * 1.5 + i) * 2, r, 0.45 + Math.sin(t * 0.7 + i) * 0.45);
      sparkle(c, 414, 171, 5);
      sparkle(c, 463, 141, 4);
      const drift = Math.sin(t * 0.9) * 3;
      place(c, 148, 198 + drift, 0.68, () => brick(c, 0, 0, 0, 18, 16, 17, '#f4b03c', 1, 1));
      place(c, 560, 338 - drift, 0.74, () => brick(c, 0, 0, 0, 20, 18, 17, '#549fe6', 1, 1));
      place(c, 184, 399 + drift, 0.9, () => block(c, 0, 0, 0, 13, 13, 13, '#b39068'));
    }
    frame = visible && !document.hidden && !motion.matches ? requestAnimationFrame(draw) : 0;
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = -Infinity;
    if (visible && !document.hidden) draw(performance.now());
  }
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(canvas);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}
export function projectIllustration(canvas, index) {
  canvas.width = 360;
  canvas.height = 165;
  const c = canvas.getContext('2d');
  const accent = ['#6db3f6', '#a47bef', '#f7a448'][index % 3];
  place(c, 154, 115, 1.15, () => {
    brick(c, -25, -13, -8, 97, 65, 10, accent, 5, 3);
    if (index === 2) {
      block(c, -6, -2, 10, 41, 23, 34, '#6091bc');
      block(c, -13, -4, 37, 56, 26, 31, '#ccdfef');
      c.fillStyle = '#243f57';
      c.fillRect(-25, -52, 41, 13);
      c.fillStyle = '#80dff2';
      c.fillRect(-20, -48, 6, 5);
      c.fillRect(5, -48, 6, 5);
      block(c, 12, 4, 69, 3, 3, 9, '#38556e');
      block(c, 9, 2, 77, 9, 7, 6, '#fcaa51');
    } else if (index === 1) {
      block(c, -13, -7, 6, 64, 10, 48, '#7052b5');
      c.save();
      c.transform(1, 0.22, 0, 1, -15, -46);
      c.fillStyle = '#2c3652';
      c.fillRect(0, 0, 56, 34);
      c.fillStyle = '#e6d2ff';
      c.font = 'bold 22px Consolas, monospace';
      c.fillText('</>', 9, 25);
      c.restore();
    } else {
      brick(c, -16, 0, 4, 42, 36, 21, '#379af0', 2, 2);
      brick(c, 10, -12, 25, 39, 30, 18, '#e7be49', 2, 2);
    }
  });
}
