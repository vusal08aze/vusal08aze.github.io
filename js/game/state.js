export class GameState {
  constructor() {
    this.screen = 'home';
    this.collected = new Set();
    this.discovered = new Set();
  }
  reset(spawn) {
    this.finished = false;
    this.collected.clear();
    this.discovered.clear();
    this.checkpoint = { ...spawn, id: 'spawn' };
  }
}
