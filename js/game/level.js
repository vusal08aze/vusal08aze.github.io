export const tuning = {
  step: 1 / 120,
  maxFrame: 0.1,
  speed: 155,
  acceleration: 1150,
  braking: 1450,
  gravity: 1050,
  jumpSpeed: 430,
  maxFall: 720,
  coyoteTime: 0.13,
  jumpBuffer: 0.16,
  playerWidth: 22,
  playerHeight: 42,
  cameraRate: 7,
  fallDistance: 290,
};
// Stage coordinates are local to the entry ledge. Negative y climbs upward.
// Ledge tuples are [name, x, y, width, thickness]. Coins are [x, y].
function buildStage({ id, title, name, color, icon, origin, ledges, flag, pickups }, index) {
  const number = index + 1;
  const surface = (key, x, y, w, h) => ({
    id: key, stageId: id, number, color, x: origin[0] + x, y: origin[1] + y, w, h,
  });
  const checkpoint = { ...surface(id, ...flag), title, icon, checkpoint: true };
  const surfaces = ledges.map(([key, ...rect]) => surface(id + '-' + key, ...rect));
  surfaces.push(checkpoint);
  const coins = pickups.map(([x, y], i) => ({
    id: id + '-' + i, x: origin[0] + x, y: origin[1] + y,
  }));
  return { id, name, checkpoint, surfaces, coins, lowestY: Math.max(...surfaces.map(p => p.y)) };
}

const stages = [
  {
    id: 'about', title: 'About Me', name: 'Staircase Adventure',
    color: '#419df4', icon: 'user', origin: [190, 238],
    ledges: [
      ['apron', 0, 0, 138, 34],
      ['first', 162, -25, 113, 32],
      ['second', 308, -54, 100, 36],
      ['third', 442, -86, 105, 38],
      ['fourth', 580, -116, 114, 42],
    ],
    flag: [724, -147, 208, 44],
    pickups: [[74, -25], [206, -54], [361, -87], [486, -113], [623, -150], [768, -172]],
  },

  {
    id: 'projects', title: 'Projects', name: 'Zigzag Tower',
    color: '#a478ed', icon: 'code', origin: [1155, 85],
    ledges: [
      ['foot', 0, 0, 177, 32],
      ['east', 201, -72, 118, 13],
      ['west', 57, -146, 113, 14],
      ['balcony', 199, -217, 134, 13],
      ['gallery', 40, -290, 131, 14],
    ],
    flag: [210, -363, 200, 31],
    pickups: [[124, -24], [277, -103], [83, -175], [291, -250], [72, -316], [246, -391]],
  },

  {
    id: 'contact', title: 'Contact', name: 'Floating Islands',
    color: '#ff9d43', icon: 'mail', origin: [1596, -285],
    ledges: [
      ['shore', 0, 4, 150, 27],
      ['hub', 193, -22, 148, 22],
      ['lookout', 374, -76, 105, 20],
      ['lagoon', 385, 49, 151, 24],
      ['saddle', 556, -5, 78, 19],
      ['islet', 678, -64, 89, 22],
      ['far-shore', 673, 55, 123, 26],
    ],
    flag: [845, 13, 212, 40],
    pickups: [[66, -24], [428, -108], [469, 24], [732, -97], [702, 29], [888, -14]],
  },

  {
    id: 'interests', title: 'Personal Interests', name: 'The Final Challenge',
    color: '#f47aa6', icon: 'heart', origin: [2688, -267],
    ledges: [
      ['runway', 0, 16, 134, 29],
      ['perch', 183, -35, 97, 24],
      ['turn', 302, -81, 120, 22],
      ['crown', 139, -140, 116, 17],
      ['arch', 322, -199, 88, 15],
      ['balcony', 480, -147, 102, 18],
      ['basin', 629, -80, 94, 31],
    ],
    flag: [763, -133, 232, 44],
    pickups: [[236, -66], [392, -105], [195, -166], [364, -234], [448, -295], [654, -111]],
  },
].map(buildStage);

export const level = {
  spawn: { x: 46, y: 218 },
  floor: { id: 'spawn', x: 0, y: 260, w: 158, h: 38 },
  stages,
  platforms: stages.map(s => s.checkpoint),
  reward: {
    id: 'reward', title: 'Finish', color: '#ffce41',
    x: 3724, y: -390, w: 210, h: 40, interactionRange: 62,
  },
};
