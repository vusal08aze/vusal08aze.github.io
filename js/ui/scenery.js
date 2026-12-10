// A seeded landscape keeps the static preview and the playable world visually related.
function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
}
export function landscape(ctx, w, h) {
  const rand = random(1583);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#352948');
  sky.addColorStop(0.56, '#82669c');
  sky.addColorStop(1, '#bc96b6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 88; i++) {
    const x = Math.floor(rand() * w),
      y = Math.floor(rand() * h * 0.65);
    const size = rand() > 0.88 ? 2 : 1;
    ctx.fillStyle = rand() > 0.5 ? '#c6aad5' : '#a58db7';
    ctx.fillRect(x, y, size, size);
    if (i % 15 === 0) {
      ctx.fillRect(x - 2, y, 6, 1);
      ctx.fillRect(x, y - 2, 1, 5);
    }
  }
  // Low-resolution stepped moon and clouds.
  const moonX = w * 0.76,
    moonY = h * 0.2,
    radius = h * 0.105;
  for (let y = -radius; y <= radius; y += 3) {
    const reach = Math.floor(Math.sqrt(radius * radius - y * y) / 3) * 3;
    ctx.fillStyle = y < 0 ? '#c6a8d5' : '#bca0ce';
    ctx.fillRect(Math.round(moonX - reach), Math.round(moonY + y), 2 * reach, 3);
  }
  function cloud(x, y, scale) {
    ctx.fillStyle = '#d1afd233';
    [
      [0, 8, 70, 4],
      [11, 3, 48, 5],
      [25, 0, 22, 4],
      [45, 12, 50, 3],
    ].forEach(([dx, dy, cw, ch]) =>
      ctx.fillRect(x + dx * scale, y + dy * scale, cw * scale, ch * scale)
    );
  }
  cloud(w * 0.08, h * 0.23, 0.85);
  cloud(w * 0.55, h * 0.11, 0.6);
  cloud(w * 0.73, h * 0.27, 1);
  cloud(w * 0.32, h * 0.4, 0.6);
  const ranges = [
    [0.56, 0.17, 32, '#79648e'],
    [0.68, 0.23, 24, '#63527d'],
    [0.84, 0.3, 16, '#4c4067'],
    [1, 0.25, 12, '#3d3453'],
  ];
  for (const [base, amp, step, color] of ranges) {
    const phase = rand() * 9;
    for (let x = 0; x < w; x += step) {
      const ridge = Math.abs(
        Math.sin((x / w) * 7 + phase) * 0.64 + Math.sin((x / w) * 19 + phase) * 0.36
      );
      const y = Math.round(((base - amp * ridge) * h) / 4) * 4;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, step, h - y);
    }
  }
}
function box(ctx, x, y, rx, ry, height, top, left, right) {
  const d = rx * 0.48,
    e = ry * 0.48;
  polygon(
    ctx,
    [
      [x - rx, y + d],
      [x - rx + ry, y + d + e],
      [x - rx + ry, y + d + e + height],
      [x - rx, y + d + height],
    ],
    left
  );
  polygon(
    ctx,
    [
      [x - rx + ry, y + d + e],
      [x + ry, y + e],
      [x + ry, y + e + height],
      [x - rx + ry, y + d + e + height],
    ],
    right
  );
  polygon(
    ctx,
    [
      [x, y],
      [x + ry, y + e],
      [x - rx + ry, y + d + e],
      [x - rx, y + d],
    ],
    top
  );
}
function island(ctx, cx, cy, n, m, seed) {
  const rand = random(seed),
    t = 9;
  const green = ['#afce81', '#a6c878', '#b6d58a', '#9ebe73', '#c2dc94'];
  const lavender = ['#655877', '#776887', '#695d80', '#82718e'];
  const edge = (a, b) => a === 0 || b === 0 || a === n - 1 || b === m - 1;
  for (let row = 0; row < n + m - 1; row++)
    for (let a = 0; a < n; a++) {
      const b = row - a;
      if (b < 0 || b >= m || (edge(a, b) && (a + b) % 5 === 0 && rand() > 0.45)) continue;
      const x = cx + (a - b) * t,
        y = cy + (a + b) * t * 0.48;
      const tiers = 2 + Math.floor(rand() * 3);
      for (let k = tiers - 1; k >= 0; k--) {
        box(
          ctx,
          x,
          y + 6 + k * 8,
          t,
          t,
          9,
          '#887999',
          lavender[Math.floor(rand() * 4)],
          k % 2 ? '#514660' : '#554963'
        );
      }
      box(ctx, x, y, t, t, 5, green[Math.floor(rand() * 5)], '#779359', '#617e4b');
      if (rand() > 0.8) {
        ctx.fillStyle = '#d1e9a5';
        ctx.fillRect(x - 2, y + 4, 3, 1);
      }
    }
}
function pine(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  box(ctx, 0, -12, 3, 3, 13, '#907882', '#8d7279', '#65566b');
  [
    [13, -24],
    [10, -32],
    [6, -38],
  ].forEach(([r, top]) => box(ctx, 0, top, r, r, 10, '#8cb580', '#668e70', '#4a7260'));
  ctx.restore();
}
function coin(ctx, x, y) {
  ctx.fillStyle = '#855224';
  ctx.fillRect(x - 4, y - 8, 8, 17);
  ctx.fillRect(x - 6, y - 5, 12, 11);
  ctx.fillStyle = '#ffbc45';
  ctx.fillRect(x - 4, y - 7, 7, 14);
  ctx.fillRect(x - 6, y - 4, 10, 8);
  ctx.fillStyle = '#ffe185';
  ctx.fillRect(x - 3, y - 7, 5, 2);
  ctx.fillRect(x - 4, y - 4, 2, 8);
  ctx.fillStyle = '#cf852e';
  ctx.fillRect(x, y - 4, 2, 8);
}
function avatar(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // Two boots and trouser legs, lime jacket, square hands and a stepped haircut.
  box(ctx, -6, -20, 5, 7, 15, '#4b4660', '#3d394f', '#2d2b40');
  box(ctx, 6, -19, 5, 7, 15, '#524c65', '#454057', '#323043');
  box(ctx, -6, -6, 6, 8, 5, '#413d50', '#282734', '#373242');
  box(ctx, 6, -5, 6, 8, 5, '#413d50', '#282734', '#373242');
  box(ctx, -2, -43, 11, 14, 22, '#d1eb99', '#9bb968', '#accb76');
  box(ctx, -13, -40, 5, 6, 13, '#c7e68b', '#91ac60', '#a6c674');
  box(ctx, -13, -26, 5, 6, 6, '#f4c695', '#c59670', '#eab885');
  box(ctx, 12, -39, 5, 6, 13, '#d4ee9d', '#a0bf6b', '#b4d27e');
  box(ctx, 12, -25, 5, 6, 6, '#ffd4a1', '#ca9d74', '#eab885');
  box(ctx, 0, -66, 12, 13, 18, '#ffe0ac', '#d5aa82', '#f2c596');
  box(ctx, 0, -70, 13, 14, 6, '#514053', '#392f40', '#453446');
  ctx.fillStyle = '#3d3040';
  ctx.fillRect(-12, -58, 4, 7);
  ctx.fillRect(4, -52, 2, 3);
  ctx.fillRect(11, -55, 2, 3);
  ctx.fillRect(7, -47, 4, 1);
  ctx.restore();
}
export function drawPreview(canvas) {
  const c = canvas.getContext('2d');
  // Draw at half resolution for crisp voxel edges at every card width.
  canvas.width = 320;
  canvas.height = 173;
  c.scale(0.5, 0.5);
  landscape(c, 640, 346);
  island(c, 604, 127, 5, 4, 82);
  pine(c, 604, 141, 0.66);
  island(c, 477, 136, 7, 6, 31);
  pine(c, 495, 156, 0.85);
  c.fillStyle = '#514156';
  c.fillRect(455, 108, 4, 56);
  c.fillStyle = '#e0ccd4';
  c.fillRect(455, 108, 2, 55);
  polygon(
    c,
    [
      [459, 109],
      [483, 109],
      [483, 112],
      [489, 112],
      [483, 118],
      [489, 124],
      [466, 124],
      [466, 121],
      [459, 121],
    ],
    '#c1f383'
  );
  island(c, 319, 186, 6, 5, 345);
  pine(c, 293, 207, 0.58);
  island(c, 139, 215, 9, 8, 19);
  pine(c, 103, 244, 0.8);
  pine(c, 90, 248, 0.55);
  avatar(c, 152, 248);
  [
    [223, 209],
    [250, 195],
    [276, 184],
    [361, 166],
    [389, 155],
    [415, 148],
  ].forEach(([x, y]) => coin(c, x, y));
  [
    [235, 285, 6],
    [274, 258, 4],
    [393, 231, 5],
    [535, 224, 4],
    [69, 307, 7],
    [559, 192, 4],
  ].forEach(([x, y, r]) => box(c, x, y, r, r, r, '#9d8aa7', '#71627d', '#594d6b'));
}
