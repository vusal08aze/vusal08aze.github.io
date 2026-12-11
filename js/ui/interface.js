import { portfolio } from '../../data/portfolio.js';
import { level } from '../game/level.js';
import { fillIcons, icon } from './icons.js';
import { drawPreview } from './scenery.js';
import { mapBrick } from './voxel-art.js';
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
  const intro = document.querySelector('#intro');
  intro.hidden = !portfolio.introduction.trim();
  intro.textContent = portfolio.introduction;
  if (portfolio.home.photo.trim()) {
    const img = element('img');
    img.src = portfolio.home.photo;
    img.alt = 'Portrait of ' + portfolio.fullName;
    const portrait = document.querySelector('#portrait');
    portrait.replaceChildren(img);
    portrait.title = '';
    portrait.removeAttribute('aria-label');
  }
  if (portfolio.home.repositoryUrl.trim()) {
    const repo = document.querySelector('#repo');
    repo.href = portfolio.home.repositoryUrl;
    repo.hidden = false;
    repo.removeAttribute('title');
  }
  level.platforms.forEach((platform, i) => {
    const li = element('li', '', 'map-card'),
      tile = element('span', '', 'tile-icon');
    li.style.setProperty('--accent', platform.color);
    const art = element('canvas');
    art.setAttribute('aria-hidden', 'true');
    mapBrick(art, platform.color);
    tile.append(art);
    li.append(
      tile,
      element('span', 'Checkpoint ' + String(i + 1).padStart(2, '0'), 'checkpoint-number'),
      element('strong', platform.title)
    );
    document.querySelector('#map-list').append(li);
  });
  drawPreview(document.querySelector('#preview'));
}
export class Interface {
  constructor() {
    this.coins = document.querySelector('#coins');
    this.coins.addEventListener('animationend', () => this.coins.classList.remove('coin-pop'));
    this.sections = document.querySelector('#sections');
    this.progress = document.querySelector('#progress');
    this.prompt = document.querySelector('#prompt');
    this.promptAction = document.querySelector('#prompt-action');
    this.promptSection = document.querySelector('#prompt-section');
    this.checkpointToast = document.querySelector('#checkpoint-toast');
    this.total = level.platforms.length;
    this.coinTotal = level.stages.reduce((total, stage) => total + stage.coins.length, 0);
    this.stageName = document.querySelector('#stage-name');
    this.stageGoal = document.querySelector('#stage-goal');
  }
  screen(name) {
    for (const id of ['home', 'game', 'menu']) document.getElementById(id).hidden = id !== name;
    window.scrollTo(0, 0);
  }
  update(state, target, stage, showCheckpoint = false) {
    const coins = state.collected.size + ' / ' + this.coinTotal,
      sections = state.discovered.size + ' / ' + this.total;
    if (this.coins.textContent !== coins) {
      this.coins.textContent = coins;
      this.coins.classList.toggle('coin-pop', state.collected.size > 0);
    }
    if (this.sections.textContent !== sections) this.sections.textContent = sections;
    const cleared = stage ? stage.checkpoint.number - 1 : this.total;
    if (this.progress.value !== cleared) this.progress.value = cleared;
    const name = stage ? stage.checkpoint.number + ' · ' + stage.name : 'Golden Finish';
    if (this.stageName.textContent !== name) {
      this.stageName.textContent = name;
      this.stageName.parentElement.style.setProperty('--accent', stage?.checkpoint.color ?? level.reward.color);
    }
    const goal = stage
      ? state.coinCount(stage) + '/' + stage.coins.length + ' coins · ' +
        (state.discovered.has(stage.id) ? 'Page visited' : 'Visit ' + stage.checkpoint.title)
      : 'Unlocked · Reach the golden flag';
    if (this.stageGoal.textContent !== goal) this.stageGoal.textContent = goal;
    if (this.prompt.hidden !== !target) this.prompt.hidden = !target;
    if (target) {
      const finish = target.id === 'reward';
      const action = finish ? 'Finish' : 'interact';
      if (this.promptAction.textContent !== action) this.promptAction.textContent = action;
      if (this.promptSection.hidden !== finish) this.promptSection.hidden = finish;
      if (!finish && this.promptSection.textContent !== target.title)
        this.promptSection.textContent = target.title;
    }
    if (this.checkpointToast.hidden === showCheckpoint)
      this.checkpointToast.hidden = !showCheckpoint;
  }
  sound(enabled) {
    for (const b of document.querySelectorAll('.sound')) {
      b.replaceChildren(icon(enabled ? 'volume' : 'mute'));
      b.setAttribute('aria-pressed', String(enabled));
      b.title = enabled ? 'Mute sound' : 'Enable sound';
    }
  }
}
