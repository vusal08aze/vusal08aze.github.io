import { clamp } from './physics.js';
export function updatePickups(player, coins, state, notify) {
  const floor = player.floor;
  if (floor && floor.id !== 'spawn' && floor.id !== 'reward' && state.checkpoint.id !== floor.id) {
    state.checkpoint = {
      id: floor.id,
      x: clamp(player.x, floor.x + 8, floor.x + floor.w - player.w - 8),
      y: floor.y - player.h,
    };
    notify('checkpoint', floor);
  }
  for (const coin of coins) {
    if (state.collected.has(coin.id)) continue;
    const dx = coin.x - clamp(coin.x, player.x, player.x + player.w);
    const dy = coin.y - clamp(coin.y, player.y, player.y + player.h);
    if (dx * dx + dy * dy <= 11 * 11) {
      state.collected.add(coin.id);
      notify('coin', coin);
    }
  }
}
