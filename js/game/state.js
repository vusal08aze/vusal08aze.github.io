export class GameState {
  constructor() {
    this.screen = 'home';
    this.collected = new Set();
    this.discovered = new Set();
  }
  coinCount(stage) {
    return stage.coins.reduce((count, coin) => count + Number(this.collected.has(coin.id)), 0);
  }
  reset(spawn) {
    this.finished = false;
    this.collected.clear();
    this.discovered.clear();
    this.checkpoint = { ...spawn, id: 'spawn' };
  }
}
