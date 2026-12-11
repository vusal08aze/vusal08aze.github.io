// Shared pixel-grid icons. Path data is static artwork, never portfolio content.
const paths = {
  pin: 'M7 1h10v2h3v3h2v7h-2v3h-2v2h-2v2h-2v3h-4v-3H8v-2H6v-2H4v-3H2V6h2V3h3zm2 5v2H7v4h2v2h6v-2h2V8h-2V6z',
  instagram: 'M6 1h12v1h3v2h2v16h-2v2h-3v1H6v-1H3v-2H1V4h2V2h3zm0 3v1H4v14h2v1h12v-1h2V5h-2V4zm11 2h2v2h-2zm-7 1h4v1h2v2h1v4h-1v2h-2v1h-4v-1H8v-2H7v-4h1V8h2zm0 3v4h4v-4z',
  copy: 'M2 2h14v3H5v12H2zm5 5h15v15H7zm3 3v9h9v-9z',
  circuit: 'M2 2h7v7H7v4h6v2h3v-2h6v8h-7v-4h-4v-2H5V9H2zm2 2v3h3V4zm13 11v4h3v-4zM15 2h7v7h-3v3h-3V8h-1zm2 2v3h3V4z',
  languages: 'M1 2h16v11H7l-4 4v-4H1zm3 3v5h10V5zm15 2h4v12h-2v4l-5-4H9v-4h10z',
  dumbbell: 'M1 8h2V5h3v5h2V3h3v8h2V3h3v7h2V5h3v3h2v8h-2v3h-3v-5h-2v7h-3v-8h-2v8H8v-7H6v5H3v-3H1z',
  chip: 'M6 2h2v3h3V2h2v3h3V2h2v3h2v3h3v2h-3v3h3v2h-3v4h-2v3h-2v-3h-3v3h-2v-3H8v3H6v-3H4v-4H1v-2h3v-3H1V8h3V5h2zm1 6v8h10V8zm2 2h6v4H9z',
  math: 'M3 5h3V2h2v3h3v2H8v3H6V7H3zm11 0h8v2h-8zM3 14l2-2 3 3 3-3 2 2-3 3 3 3-2 2-3-3-3 3-2-2 3-3zm12 0h7v2h-7zm0 4h7v2h-7z',
  trophy: 'M5 2h14v2h4v5h-2v2h-4v2h-2v2h-2v4h4v3H7v-3h4v-4H9v-2H7v-2H3V9H1V4h4zm-2 4v2h2v1h1V6zm15 0v3h1V8h2V6z',
  user: 'M8 2h8v2h2v7h-2v2H8v-2H6V4h2zm1 3v5h6V5zM5 14h14v2h3v6h-3v-5H5v5H2v-6h3z',
  code: 'M6 5h3v3H6v2H4v3h2v2h3v3H6v-2H3v-2H1V9h2V7h3zm9 0h3v2h3v2h2v5h-2v2h-3v2h-3v-3h3v-2h2v-3h-2V8h-3zm-3-2h3l-4 18H8z',
  mail: 'M1 4h22v16H1zm3 3v1h2v2h3v2h6v-2h3V8h2V7h-3v2h-3v1h-4V9H7V7zm0 5v5h16v-5h-3v2H7v-2z',
  heart: 'M2 5h2V3h6v2h4V3h6v2h2v8h-2v2h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4v-2H2z',
  play: 'M5 2h3v2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H8v2H5z',
  flag: 'M4 2h3v2h13v8H7v10H4zm3 4v4h10V6z',
  map: 'M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zm3 2v11l2-1V6zm5-1v11l4 1V7zm7 1v11l2-1V6z',
  window: 'M4 2h18v17h-3v3H2V5h2zm3 3v11h12V5zm-2 3v11h11v-1H5z',
  gamepad:
    'M5 4h14v2h2v3h1v4h1v6h-2v2h-4v-2h-2v-2H9v2H7v2H3v-2H1v-6h1V9h1V6h2zm1 3v2H4v5H3v4h3v-2h2v-2h8v2h2v2h3v-4h-1V9h-2V7zm1 1h2v2h2v2H9v2H7v-2H5v-2h2zm7 2h2v2h-2zm3-2h2v2h-2z',
  volume:
    'M2 9h4l5-5h3v16h-3l-5-5H2zm14-2h2v2h2v6h-2v2h-2v-3h2v-4h-2zm4-4h2v3h2v12h-2v3h-2v-4h2V7h-2z',
  mute: 'M2 9h4l5-5h3v16h-3l-5-5H2zm14-2h2v2h2V7h2v3h-2v3h2v3h-2v-2h-2v2h-2v-3h2v-3h-2z',
  coin: 'M7 2h10v2h3v3h2v10h-2v3h-3v2H7v-2H4v-3H2V7h2V4h3zm1 3v2H6v10h2v2h8v-2h2V7h-2V5zm3 2h3v10h-3z',
  settings:
    'M9 1h6v3h3l2 1 2 4-2 2v2l2 2-2 4-2 1h-3v3H9v-3H6l-2-1-2-4 2-2v-2L2 9l2-4 2-1h3zm0 7v2H7v4h2v2h6v-2h2v-4h-2V8z',
  block: 'M12 1l10 5v12l-10 5-10-5V6zm0 3L6 7l6 3 6-3zM5 10v6l6 3v-6zm14 0-6 3v6l6-3z',
  github:
    'M8 2h8v1h3v2h2v3h1v7h-2v3h-3v4h-3v-5h2v-2h2V9l-1-2-3 1h-4L7 7 6 9v6h2v2h2v5H7v-2H4v-2H2v-3h2v2h3v-1H5v-2H3V8h1V5h2V3h2z',
  external: 'M12 3h9v9h-3V8l-8 8-2-2 8-8h-4zM3 5h7v3H6v10h10v-4h3v7H3z',
};
export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', paths[name]);
  path.setAttribute('fill', 'currentColor');
  path.setAttribute('fill-rule', 'evenodd');
  svg.append(path);
  return svg;
}
export function fillIcons(root) {
  for (const item of root.querySelectorAll('[data-icon]'))
    item.replaceWith(icon(item.dataset.icon));
}
