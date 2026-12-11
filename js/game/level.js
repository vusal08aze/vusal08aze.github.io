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
// x increases to the right; smaller y values place a platform higher.
// Every platform and coin uses world coordinates on both axes.
export const level = {
  spawn: { x: 46, y: 218 },
  floor: { id: 'spawn', x: 0, y: 260, w: 320, h: 38 },
  reward: {
    id: 'reward', title: 'Finish', color: '#ffce41',
    x: 4108, y: 194, w: 210, h: 40,
    interactionRange: 62,
  },
  platforms: [
    {
      id: 'about',
      title: 'About Me',
      icon: 'user',
      color: '#419df4',
      x: 368,
      y: 244,
      w: 880,
      h: 40,
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: 'code',
      color: '#a478ed',
      x: 1302,
      y: 218,
      w: 940,
      h: 40,
    },
    {
      id: 'contact',
      title: 'Contact',
      icon: 'mail',
      color: '#ff9d43',
      x: 2294,
      y: 232,
      w: 935,
      h: 40,
    },
    {
      id: 'interests',
      title: 'Personal Interests',
      icon: 'heart',
      color: '#f47aa6',
      x: 3280,
      y: 208,
      w: 780,
      h: 40,
    },
  ],
};
export function coinsFor(layout) {
  return layout.platforms.flatMap((p) =>
    [0.11, 0.46, 0.81].map((fraction, i) => ({
      id: p.id + '-' + i,
      x: p.x + p.w * fraction,
      y: p.y - (i === 1 ? 68 : 25),
    }))
  );
}
