'use strict';
for (const alt of [false, true]) {
  const game = new Stage();
  playRoute(game, alt);
  console.log('Clear', alt ? 'crate' : 'bell', game.elapsed.toFixed(2), game.hearts + ' hearts');
}
let g;
function room(id = 0) {
  g = new Stage();
  if (id) g.enter(id);
}
function run(n, i = {}) {
  for (let k = 0; k < n; k++) g.tick(i);
}
function go(x, jump = false) {
  const dir = g.p.x < x ? 'right' : 'left',
    input = { [dir]: true, held: jump };
  if (jump) run(1, { ...input, jump: true });
  for (let i = 0; i < 580; i++) {
    if (dir === 'right' ? g.p.x >= x : g.p.x <= x) return;
    run(1, input);
  }
  throw Error('Stuck in ' + g.id + ' @ ' + g.p.x + ', ' + g.p.y + ' toward ' + x);
}
function use() {
  run(20);
  run(1, { use: true });
}
room();
go(305);
assert(!g.p.ground);
run(1, { jump: true, held: true });
assert(g.p.vy < -640);
room();
run(1, { jump: true, held: true });
run(46, { held: true });
assert(g.p.y < 250);
run(40);
run(1, { jump: true, held: true });
run(13, { held: true });
assert(g.p.vy < -500);
room();
run(1, { jump: true });
run(21);
assert(g.p.y > 350);
go(190);
run(12, { left: true });
assert(g.p.vx < 0);
console.log('Coyote, buffer, jump heights and reversal passed');

room();
go(253);
go(515, true);
run(20);
run(1, { bomb: true, down: true });
go(410);
run(220);
assert(g.r.walls.some((w) => w.kind === 'crack'));
run(100);
go(503);
run(100);
use();
assert.equal(g.id, 9);
go(271);
go(555, true);
go(863, true);
use();
assert.equal(g.mode, 'note');
assert.deepEqual(g.notes, [0]);
const frozen = g.elapsed;
run(240, { left: true });
assert.equal(g.elapsed, frozen);
g.mode = 'play';
go(742);
go(453, true);
go(104, true);
use();
assert.equal(g.id, 0);
go(611, true);
assert(g.p.y <= 332);
console.log('Bomb fuse, secret round trip and note freeze passed');

room(5);
go(563);
run(80);
go(486);
run(20);
run(1, { bomb: true, down: true });
go(556);
go(671, true);
run(260);
go(478);
run(100);
use();
assert.deepEqual(g.notes, [2]);
g.mode = 'play';
go(567, true);
run(20);
assert.equal(g.p.y, 486);
assert.equal(g.hearts, 3);
g.resetPuzzle();
assert.equal(g.bombs, 2);
assert.equal(g.r.boulder.state, 'locked');
assert(g.r.walls.some((w) => w.kind === 'seal'));
console.log('Envelope vault, escape and reset passed');
room(5);
run(1, { bomb: true });
run(298);
assert(!g.r.open && g.r.boulder.state === 'locked');
run(20);
assert.equal(g.r.boulder.state, 'rolling');
run(90);
assert.equal(g.r.boulder.state, 'fall');
run(115);
assert(g.r.open && g.r.plates[0].down && g.r.boulder.state === 'rest');
go(510);
go(810, true);
go(966);
run(65);
go(1053);
use();
assert.equal(g.id, 6);
assert.equal(g.hearts, 3);
console.log('Main route, 2.5 s fuse, weight and gate passed');
room(5);
run(1, { bomb: true, up: true });
assert(g.r.missiles[0].vy < -500);
room(5);
run(1, { bomb: true, down: true });
run(88);
run(1, { bomb: true, down: true });
run(241);
assert.equal(g.r.missiles.length, 0);
assert.equal(g.hearts, 2);
room(5);
g.p.x = 159;
g.p.y = 410;
g.p.face = -1;
run(1, { fire: true });
run(65);
assert(!g.r.barrels.length && !g.r.walls.some((w) => w.kind === 'wood'));
console.log('High throw, chain blasts, barrel and wood passed');
room(1);
go(361);
run(240);
assert.equal(g.hearts, 2);
room(4);
go(454);
run(200);
assert.equal(g.hearts, 2);
assert.equal(g.p.x, 81);
room(3);
run(510);
assert.equal(g.hearts, 2);
room(2);
go(796);
run(1, { fire: true });
run(30);
assert(g.r.open);
assert.equal(g.shot, 0);
room(7);
go(162);
use();
g.answer(1);
g.answer(1);
g.answer(1);
assert.equal(g.r.phase, 0);
for (const a of [0, 2, 1, 1, 2, 1, 0]) g.answer(a);
assert.equal(g.r.phase, 2);
go(115);
run(20);
go(130);
go(478, true);
run(15);
run(1, { fire: true });
run(144);
assert(!g.r.cargo[1].tied);
assert(g.r.open);
console.log('Trap, charges, detention, golden switch and rope passed');

room();
go(250);
go(520, true);
run(20);
run(1, { bomb: true, down: true });
go(410);
run(320);
run(1, { fire: true });
assert(!g.r.walls.some((w) => w.kind === 'crack'));
g.enter(0);
g.notes.push(0);
g.rooms[2].open = true;
for (let i = 0; i < 3; i++) {
  go(336);
  run(260);
}
assert.equal(g.id, 0);
assert.equal(g.deaths, 1);
assert.equal(g.hearts, 3);
assert.equal(g.shot, 1);
assert.equal(g.bombs, 3);
assert(!g.notes.length && !g.rooms[2].open && g.r.walls.some((s) => s.kind === 'crack'));
console.log('Three spike hits, death and fresh state passed');

// Table-top hazards use isolated positions after the input-only route tests.
room(5);
g.p.x = 430;
g.p.y = 172;
run(1);
assert.equal(g.hearts, 2);
room(5);
g.p.x = 505;
g.p.y = 172;
g.r.time = 2.96;
run(65);
assert(!g.r.walls.some((w) => w.kind === 'fragile'));
g.resetPuzzle();
assert(g.r.walls.some((w) => w.kind === 'fragile'));
room(5);
g.p.x = 820;
g.p.y = 172;
run(260);
assert.equal(g.hearts, 2);
room(5);
g.p.x = 735;
g.p.y = 445;
run(35);
assert.equal(g.r.fall.mode, 'warn');
assert.equal(g.hearts, 3);
run(74);
assert.equal(g.hearts, 2);
room(7);
g.r.phase = 2;
g.p.x = 420;
run(2);
assert(g.r.timer > 2);
g.p.x = 155;
run(290);
assert.equal(g.r.timer, 0);
room(5);
g.p.x = 489;
run(1, { bomb: true, up: true });
run(317);
room(5);
g.p.x = 395;
run(1, { bomb: true });
const startV = g.r.missiles[0].vx;
let bounced = false;
for (let i = 0; i < 164; i++) {
  g.tick();
  if (g.r.missiles[0].vx < 0) bounced = true;
}
assert(bounced && startV > 0);
console.log('Pendulum, collapse, rising teeth, stone, timer and rebound passed');
room(5);
for (const ledge of g.r.walls) {
  const h = topOf(ledge);
  let tested = 0;
  for (let x = ledge.x - ledge.w / 2 + 12; x <= ledge.x + ledge.w / 2 - 12; x += 6) {
    const b = body(x, h - 0.75, 24, ledge.kind === 'crack' ? 16 : 87);
    // Probe only exposed landing space, never spawn inside a barrier.
    if (g.solids().some((s) => overlap(s, b))) continue;
    b.vy = 216;
    g.motion(b, g.solids(), DT);
    assert.equal(b.y, h);
    assert(b.ground);
    tested++;
  }
  assert(tested > 0, 'unreachable surface ' + ledge.x);
}
console.log('Library ledge surfaces matched collision heights');
