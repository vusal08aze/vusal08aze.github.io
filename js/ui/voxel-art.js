// Local coordinates use x across the front, z toward the viewer and h upward.
const project = (x, z, h) => [x - z * 0.72, x * 0.22 + z * 0.39 - h];
function face(c, points, fill) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
export function tint(hex, amount) {
  const target = amount > 0 ? 255 : 0,
    t = Math.abs(amount);
  return (
    'rgb(' +
    [1, 3, 5]
      .map((i) => {
        const v = parseInt(hex.slice(i, i + 2), 16);
        return Math.round(v + (target - v) * t);
      })
      .join(',') +
    ')'
  );
}
export function block(c, x, z, h, w, d, height, color) {
  const top = h + height;
  const a = project(x, z, top),
    b = project(x + w, z, top),
    f = project(x, z + d, top),
    g = project(x + w, z + d, top);
  face(c, [b, project(x + w, z, h), project(x + w, z + d, h), g], tint(color, -0.26));
  face(c, [f, g, project(x + w, z + d, h), project(x, z + d, h)], color);
  face(c, [a, b, g, f], tint(color, 0.26));
}
function stud(c, x, z, h, r, color) {
  const [cx, cy] = project(x, z, h);
  c.fillStyle = tint(color, -0.16);
  c.beginPath();
  c.ellipse(cx, cy, r, r * 0.4, 0, 0, Math.PI * 2);
  c.fill();
  c.fillRect(cx - r, cy - r * 0.33, r * 2, r * 0.33);
  c.fillStyle = tint(color, 0.4);
  c.beginPath();
  c.ellipse(cx, cy - r * 0.33, r, r * 0.4, 0, 0, Math.PI * 2);
  c.fill();
}
export function brick(c, x, z, h, w, d, height, color, columns = 3, rows = 2) {
  block(c, x, z, h, w, d, height, color);
  const radius = Math.min(w / columns, d / rows) * 0.29;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++)
      stud(c, x + ((i + 0.5) * w) / columns, z + ((j + 0.5) * d) / rows, h + height, radius, color);
}
export function place(c, x, y, scale, draw) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  draw();
  c.restore();
}
export function coinArt(c, x, y, r, angle = 0) {
  c.save();
  c.translate(x, y);
  c.scale(0.42 + 0.58 * Math.abs(Math.cos(angle)), 1);
  c.rotate(0.12);
  function oval(dx, rx, ry, color) {
    c.beginPath();
    c.ellipse(dx, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  oval((3 * r) / 12, r * 0.78, r, '#b97519');
  oval(0, r * 0.78, r, '#ffbf26');
  oval(0, r * 0.62, r * 0.83, '#ffe680');
  oval(0, r * 0.51, r * 0.7, '#e99a19');
  oval(-r * 0.04, 0.43 * r, 0.6 * r, '#ffc83e');
  face(
    c,
    [
      [0, -r * 0.4],
      [r * 0.23, -r * 0.04],
      [0, r * 0.4],
      [-r * 0.23, r * 0.04],
    ],
    '#fff4ae'
  );
  c.restore();
}
export function sparkle(c, x, y, size, color = '#fff8ce') {
  face(
    c,
    [
      [x, y - size],
      [x + size * 0.24, y - size * 0.25],
      [x + size, y],
      [x + size * 0.24, y + size * 0.25],
      [x, y + size],
      [x - size * 0.24, y + size * 0.25],
      [x - size, y],
      [x - size * 0.24, y - size * 0.25],
    ],
    color
  );
}
// The model pivots around its feet. All poses are presentation-only.
export function avatar(c, x, y, size, pose = {}) {
  const { facing = 1, stride = 0, air = 0, squash = 0, breath = 0, wave = false, turn = 0 } = pose;
  c.save();
  c.translate(x, y);
  c.scale(size * facing * (1 + squash * 0.1 - turn * 0.08), size * (1 - squash * 0.09));
  c.translate(0, breath);
  function leg(cx, offset, swing) {
    const [px, py] = project(cx + 5, offset, 17);
    c.save();
    c.translate(px, py);
    c.rotate(swing);
    c.translate(-px, -py);
    block(c, cx, offset, 0, 11, 11, 17, '#57ad4a');
    c.restore();
  }
  leg(1, -4, -stride * 0.077 + air * 0.2);
  leg(-11, -3, stride * 0.077 - air * 0.16);
  function arm(cx, angle) {
    const [sx, sy] = project(cx, 0, 33);
    c.save();
    c.translate(sx, sy);
    c.rotate(angle);
    c.translate(-sx, -sy);
    block(c, cx - 4, -4, 17, 8.5, 10, 18, '#ffcf40');
    c.restore();
  }
  arm(16, wave ? -0.91 : stride * 0.045 - air * 0.24);
  block(c, -11, -5, 16, 23, 12, 20, '#247dec');
  // A small chest stripe reinforces the front face when turning.
  face(c, [project(2, 7, 32), project(8, 7, 32), project(8, 7, 30), project(2, 7, 30)], '#91c7ff');
  arm(-15, wave ? 0.23 : -stride * 0.045 + air * 0.22);
  block(c, -9, -6, 37, 19, 16, 18, '#ffd245');
  c.save();
  const [fx, fy] = project(-9, 10, 55);
  c.transform(1, 0.22, 0, 1, fx, fy);
  c.fillStyle = '#293445';
  c.fillRect(4.4, 5.5, 1.8, 3.1);
  c.fillRect(13.4, 5.5, 1.8, 3.1);
  c.strokeStyle = '#293445';
  c.lineWidth = 1.55;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(5.9, 11);
  c.bezierCurveTo(8, 14.5, 11.5, 15, 14, 10.7);
  c.stroke();
  c.restore();
  c.restore();
}
export function cloud(c, x, y, s) {
  place(c, x, y, s, () => {
    block(c, 0, 0, 0, 48, 15, 11, '#eefaff');
    block(c, 9, -2, 8, 25, 15, 10, '#f6fcff');
    block(c, 19, -5, 16, 13, 13, 7, '#fbfeff');
  });
}
export function tree(c, x, y, s) {
  place(c, x, y, s, () => {
    block(c, -3, -2, 0, 8, 8, 21, '#ac6a39');
    block(c, -13, -9, 16, 26, 23, 20, '#46ae69');
    block(c, -9, -7, 36, 18, 18, 12, '#69c770');
  });
}
export function skyRidge(c, w, h, offset, base, color, unit = 60) {
  // Repeat a continuous skyline in world space; no seams when the camera scrolls.
  const first = Math.floor(offset / unit) - 1;
  c.fillStyle = color;
  for (let i = first; i < first + w / unit + 3; i++) {
    const x = i * unit - offset;
    const height = (Math.sin(i * 1.27) * 0.5 + 0.5) * h * 0.16;
    const y = base - height;
    c.fillRect(x, y, unit + 1, h - y);
    c.fillRect(x + unit * 0.25, y - unit * 0.19, unit * 0.55, unit * 0.2);
  }
}
export function mapBrick(canvas, color) {
  canvas.width = 200;
  canvas.height = 150;
  const c = canvas.getContext('2d');
  place(c, 71, 66, 1.5, () => brick(c, 0, 0, 0, 67, 51, 24, color, 3, 2));
}

export function trophyArt(canvas) {
  canvas.width = 440;
  canvas.height = 300;
  const c = canvas.getContext('2d');
  place(c, 221, 255, 2.45, () => {
    block(c, -20, -11, 0, 40, 22, 7, '#384859');
    block(c, -19, -10, 7, 38, 20, 3, '#edac24');
    block(c, -12, -8, 10, 24, 16, 5, '#db8c18');
    block(c, -5, -4, 15, 10, 8, 15, '#ffbf30');
    // The handles step down into the cup, leaving their centers open.
    for (const side of [-1, 1]) {
      const outer = side < 0 ? -46 : 41;
      const inner = side < 0 ? -46 : 20;
      block(c, inner, -3, 73, 26, 6, 5, '#ffd34c');
      block(c, outer, -3, 57, 5, 6, 16, '#f3ac25');
      block(c, inner + (side < 0 ? 4 : 0), -3, 51, 22, 6, 6, '#ed9e19');
    }
    block(c, -10, -6, 29, 20, 12, 7, '#f5a21c');
    block(c, -17, -9, 36, 34, 18, 9, '#ffc236');
    block(c, -24, -12, 45, 48, 24, 28, '#ffbf2f');
    block(c, -27, -14, 73, 54, 28, 6, '#ffdc5b');
    face(c, [
      project(-22, -10, 79), project(22, -10, 79),
      project(22, 10, 79), project(-22, 10, 79),
    ], '#bf8117');
    const [x, y] = project(0, 12, 60);
    sparkle(c, x, y, 8, '#fff6ae');
    sparkle(c, -58, -83, 5, '#fffbe2');
    sparkle(c, 60, -49, 4, '#fffbe2');
  });
}
