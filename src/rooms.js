'use strict';
function hall(name, x, y, endX, endY, dir = 1) {
  return {
    name,
    start: { x, y },
    exit: { x: endX, y: endY },
    dir,
    time: 0,
    walls: [],
    cargo: [],
    spikes: [],
    plates: [],
    traps: [],
    actors: [],
    items: [],
    missiles: [],
    coins: [],
  };
}
function makeCampus() {
  const roof = hall('The Rooftop', 124, 386, 1053, 510);
  roof.walls.push(
    block(0, 386, 285),
    block(395, 332, 87),
    block(482, 332, 90, 32, 'crack'),
    block(572, 332, 90),
    block(482, 524, 90),
    block(770, 414, 130),
    block(900, 510, 252),
  );
  roof.spikes.push(block(285, 545, 110, 110), block(662, 545, 108, 110));
  roof.items.push({ x: 527, y: 524, action: 'Secret stair', to: 9 });

  const corridor = hall('The Forbidden Corridor', 94, 385, 1060, 510);
  corridor.walls.push(
    block(0, 385, 210),
    block(210, 510, 390),
    block(716, 510, 436),
    block(793, 390, 147, 25),
  );
  corridor.spikes.push(block(600, 524, 116, 124));
  trap(corridor, 374, 510, 962, 484, -1);
  corridor.intro = ['A chalk warning', 'The west wall is full of arrowheads.', 4];

  const hall3 = flat('Scholarship Hall');
  gate(hall3, 920);
  trap(hall3, 532, 510, 881, 484, -1);
  hall3.plates.push(pad(440, 510, 'crest'));
  hall3.actors.push(student('heir', 765, 636, 840));
  hall3.coins.push({ x: 597, y: 510 });
  lure(hall3, 246, 440);
  hall3.switch = { x: 836, y: 486 };
  hall3.intro = ['Antinous', 'That crest has been in my family for centuries.', 5];

  const gym = hall('The Abandoned Gymnasium', 1055, 510, 87, 510, -1);
  gym.walls.push(block(0, 510, W), block(348, 216, 40, 294, 'weak'));
  gym.actors.push(student('bruno', 594, 466, 810));
  gate(gym, 213);
  gym.plates.push(pad(497, 510, 'trap', 0));
  gym.traps.push({ x: 422, y: 483, dir: 1, cool: 0, warn: 0 });
  gym.intro = ['Bruno', 'You look like someone who carries lunch money.', 3];

  const office = flat('The Registrar’s Office');
  office.walls.push(block(177, 391, 193, 27), block(462, 295, 181, 28), block(753, 392, 141, 25));
  office.items.push(margin(551, 295, 1));
  registrar(office, 654, 350, 819);
  office.intro = ['Registrar', 'No students in the red light. Even the clever ones.', 5];

  const library = makeLibrary();

  const court = flat('The Courtyard of Consequences');
  gate(court, 944);
  court.items.push({ x: 775, y: 510, action: 'Sign out' });
  court.actors.push(student('heir', 324, 243, 373));
  lure(court, 171, 619);
  registrar(court, 789, 422, 867);
  court.intro = ['Registrar', 'The ledger is for disciplinary business only.', 5.5];

  const exam = flat('The Examination Chamber');
  exam.professor = 172;
  exam.items.push({ x: 172, y: 510, action: 'Sit examination' });
  exam.phase = 0;
  exam.wall = block(230, 0, 14, 510, 'proctor');
  exam.walls.push(exam.wall);
  exam.shutter = block(616, 0, 20, 510, 'clock');
  exam.timer = 0;
  exam.plates.push(pad(420, 510, 'timer'));
  exam.teeth = { x: 690, y: 510, w: 60, period: 3.2 };
  exam.walls.push(block(239, 389, 243, 18));
  exam.cargo.push(box(425, 389), { ...body(773, 425, 57, 51), kind: 'bell', tied: true, anchor: 126 });
  trap(exam, 317, 510, 51, 363, 1);
  exam.plates[1].w = 27;
  exam.plates.push(pad(773, 510, 'load'));
  gate(exam, 902);
  exam.key = { x: 991, y: 510 };
  exam.intro = [
    'Z     “I’m here for the examination.”',
    'Professor     “You’ve been taking it since you entered this building.”',
    7,
  ];

  const end = hall('The Graduation Door', 80, 510, 1007, 316);
  end.walls.push(block(0, 510, 371), block(371, 417, 343), block(714, 316, 438));
  const secret = hall('The Night School', 88, 510, 88, 510);
  secret.walls.push(block(0, 510, 314), block(415, 413, 183), block(710, 316, 442));
  secret.spikes.push(block(314, 550, 101, 110), block(598, 550, 112, 110));
  secret.items.push(margin(883, 316, 0));

  return [roof, corridor, hall3, gym, office, library, court, exam, end, secret];
}
function flat(name) {
  const r = hall(name, 81, 510, 1061, 510);
  r.walls.push(block(0, 510, W));
  return r;
}
function gate(r, x) {
  r.gate = block(x - 15, 0, 30, 510, 'gate');
}
function margin(x, y, note) {
  return { x, y, note, action: 'Read note' };
}
function pad(x, y, type, n) {
  return { x, y, type, n, w: 64 };
}
function box(x, y) {
  return { ...body(x, y, 54, 54), kind: 'crate' };
}
function trap(r, x, y, tx, ty, dir) {
  r.plates.push(pad(x, y, 'trap', r.traps.length));
  r.traps.push({ x: tx, y: ty, dir, cool: 0, warn: 0 });
}
function lure(r, x, target) {
  r.items.push({ x, y: 510, action: 'Rattle purse' });
  r.bait = { x: target, y: 510 };
}
function registrar(r, x, l, h) {
  r.zone = [l, h];
  r.actors.push(student('clerk', x, l + 61, h - 47));
}
