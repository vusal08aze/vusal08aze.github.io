import { portfolio } from '../../data/portfolio.js';
import { level } from '../game/level.js';
import { fillIcons, icon } from './icons.js';
import { drawPreview } from './scenery.js';
export function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}
export function setupHome() {
  fillIcons(document);
  const parts = portfolio.fullName.trim().split(/\s+/);
  const last = parts.pop();
  document
    .querySelector('#name')
    .replaceChildren(parts.join(' ') + (parts.length ? ' ' : ''), element('span', last));
  document.querySelector('#footer-name').textContent = portfolio.fullName;
  document.title = portfolio.fullName + ' | VoxelFolio';
  if (portfolio.introduction) document.querySelector('#intro').textContent = portfolio.introduction;
  if (portfolio.profilePhoto) {
    const img = element('img');
    img.src = portfolio.profilePhoto;
    img.alt = portfolio.fullName;
    const portrait = document.querySelector('#portrait');
    portrait.replaceChildren(img);
    portrait.title = '';
  }
  if (portfolio.githubRepositoryUrl) {
    const repo = document.querySelector('#repo');
    repo.href = portfolio.githubRepositoryUrl;
    repo.removeAttribute('aria-disabled');
    repo.removeAttribute('title');
  }
  level.platforms.forEach((platform, i) => {
    const li = element('li', '', 'map-card'),
      tile = element('span', '', 'tile-icon');
    li.style.setProperty('--accent', platform.color);
    tile.append(icon(platform.icon));
    li.append(
      tile,
      element('span', 'CP / ' + String(i + 1).padStart(2, '0'), 'checkpoint-number'),
      element('strong', platform.title)
    );
    document.querySelector('#map-list').append(li);
  });
  drawPreview(document.querySelector('#preview'));
}
export class Interface {
  constructor() {
    this.coins = document.querySelector('#coins');
    this.sections = document.querySelector('#sections');
    this.progress = document.querySelector('#progress');
    this.prompt = document.querySelector('#prompt');
    this.total = level.platforms.length;
  }
  screen(name) {
    for (const id of ['home', 'game', 'menu']) document.getElementById(id).hidden = id !== name;
    window.scrollTo(0, 0);
  }
  update(state, floor) {
    const coins = String(state.collected.size),
      sections = state.discovered.size + ' / ' + this.total;
    if (this.coins.textContent !== coins) this.coins.textContent = coins;
    if (this.sections.textContent !== sections) this.sections.textContent = sections;
    if (this.progress.value !== state.discovered.size) this.progress.value = state.discovered.size;
    const hidePrompt = !floor || floor.id === 'spawn';
    if (this.prompt.hidden !== hidePrompt) this.prompt.hidden = hidePrompt;
  }
  sound(enabled) {
    for (const b of document.querySelectorAll('.sound')) {
      b.replaceChildren(icon(enabled ? 'volume' : 'mute'));
      b.setAttribute('aria-pressed', String(enabled));
      b.title = enabled ? 'Mute sound' : 'Enable sound';
    }
  }
}
