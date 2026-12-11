import { level } from './game/level.js';
import { Engine } from './game/engine.js';
import { GameState } from './game/state.js';
import { Input } from './game/input.js';
import { Interface, setupHome } from './ui/interface.js';
import { Menus } from './ui/menus.js';
import { Sound } from './ui/sound.js';

setupHome();
const state = new GameState(),
  ui = new Interface(),
  sound = new Sound();
const input = new Input(() => state.screen === 'game', interact, pause);
const reward = document.querySelector('#reward-status');
const engine = new Engine(document.querySelector('#world'), state, input, (event, source) => {
  if (event === 'frame') {
    const unlocked = state.discovered.size === level.platforms.length;
    if (reward.hidden === unlocked) reward.hidden = !unlocked;
    const message = 'Finish platform unlocked';
    if (unlocked && reward.textContent !== message) reward.textContent = message;
    const checkpoint = engine.renderer.lastCheckpoint;
    ui.update(
      state,
      engine.interactionTarget,
      Boolean(checkpoint && engine.time - checkpoint.time < 1.6)
    );
  } else {
    if (source) engine.renderer.effect(event, source, engine.time);
    if (event !== 'land') sound.play(event);
  }
});
const menus = new Menus({
  resume,
  start,
  home,
  toggleSound,
  sound,
  project,
  projects: () => section('projects'),
});
function showMenu(name) {
  engine.stop();
  state.screen = name;
  ui.screen('menu');
}
function home() {
  engine.stop();
  state.screen = 'home';
  ui.screen('home');
  document.querySelector('#start').focus({ preventScroll: true });
}
function start() {
  sound.unlock();
  reward.hidden = true;
  engine.reset();
  resume();
}
function resume() {
  state.screen = 'game';
  ui.screen('game');
  ui.update(state, engine.interactionTarget);
  engine.start();
  document.querySelector('#world').tabIndex = -1;
  document.querySelector('#world').focus({ preventScroll: true });
}
function pause() {
  if (state.screen !== 'game') return;
  showMenu('settings');
  menus.settings();
}
function section(id) {
  const i = level.platforms.findIndex((p) => p.id === id);
  if (i < 0) return;
  showMenu('section');
  state.discovered.add(id);
  menus.section(level.platforms[i]);
}
function interact() {
  if (state.screen !== 'game') return;
  const target = engine.interactionTarget;
  if (!target) return;
  if (target === level.reward) {
    state.finished = true;
    showMenu('victory');
    menus.victory(state, engine.coins.length, level.platforms.length);
    sound.play('finish');
  } else {
    sound.play('open');
    section(target.id);
  }
}
function project(i) {
  showMenu('project');
  menus.project(i);
}
function toggleSound() {
  sound.enabled = !sound.enabled;
  sound.unlock();
  ui.sound(sound.enabled);
  if (sound.enabled) sound.play('open');
}
document.querySelector('#start').addEventListener('click', start);
document.querySelector('#settings').addEventListener('click', pause);
document.querySelector('.sound').addEventListener('click', toggleSound);
document.querySelector('[data-action=help]').addEventListener('click', () => {
  showMenu('help');
  menus.help();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
window.addEventListener('blur', pause);
window.addEventListener('keydown', (e) => {
  if (e.code !== 'Escape' || e.defaultPrevented || e.repeat) return;
  if (state.screen === 'project') section('projects');
  else if (state.screen === 'help') home();
  else if (state.screen === 'settings' || state.screen === 'section') resume();
});
ui.sound(sound.enabled);
