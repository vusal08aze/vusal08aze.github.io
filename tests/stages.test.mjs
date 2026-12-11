import assert from 'node:assert/strict';
import test from 'node:test';
import { level, tuning } from '../js/game/level.js';
import { Player } from '../js/game/player.js';

// Rehearse the collection route with the real acceleration, head collisions and braking.
// The island route drops off two upper ledges to explore the shelves beneath them.
const routes = [
  ['about-apron', 'about-first', 'about-second', 'about-third', 'about-fourth', 'about'],
  ['projects-foot', 'projects-east', 'projects-west', 'projects-balcony', 'projects-gallery', 'projects'],
  ['contact-shore', 'contact-hub', 'contact-lookout', 'contact-lagoon', 'contact-saddle',
    'contact-islet', 'contact-far-shore', 'contact'],
  ['interests-runway', 'interests-perch', 'interests-turn', 'interests-crown', 'interests-arch',
    'interests-balcony', 'interests-basin', 'interests', 'reward'],
];

function reaches(from, to, solids, inset) {
  const center = p => p.x + p.w / 2;
  const drop = to.y > from.y && to.x < from.x + from.w && to.x + to.w > from.x;
  const right = drop || center(to) > center(from);
  const launchX = right ? from.x + from.w - inset : from.x + inset;
  const aim = drop ? Math.min(to.x + to.w - 9, from.x + from.w + 20) : center(to);
  const player = new Player({ x: launchX - tuning.playerWidth / 2, y: from.y - tuning.playerHeight });
  player.floor = from;
  let jump = !drop;
  for (let elapsed = 0; elapsed < 2; elapsed += tuning.step) {
    const moving = right ? center(player) < aim - 4 : center(player) > aim + 4;
    player.update({ axis: moving ? Math.sign(aim - center(player)) : 0, takeJump: () => jump }, solids, tuning.step);
    jump = false;
    if (player.floor === to) return true;
  }
  return false;
}

for (const [i, stage] of level.stages.entries()) {
  test(stage.name + ' has six coins and forgiving transitions', () => {
    const solids = [level.floor, ...level.stages.slice(0, i + 1).flatMap(s => s.surfaces)];
    if (i === level.stages.length - 1) solids.push(level.reward);
    let from = i ? level.stages[i - 1].checkpoint : level.floor;
    assert.equal(new Set(stage.coins.map(c => c.id)).size, 6);
    for (const id of routes[i]) {
      const to = solids.find(p => p.id === id);
      for (const inset of [6, 12, 24]) {
        assert.ok(reaches(from, to, solids, inset), from.id + ' to ' + id + ', inset ' + inset);
      }
      from = to;
    }
  });
}
