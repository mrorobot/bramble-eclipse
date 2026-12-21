// Drive the same tick inputs as a keyboard, without teleporting or giving items.
function playRoute(g, alternate = false, record = () => {}) {
  function ok(test, why) {
    if (!test)
      throw Error(
        g.id + ' @ ' + Math.round(g.p.x) + ',' + Math.round(g.p.y) + ' hearts ' + g.hearts + ' — ' + why,
      );
  }
  function run(n, i = {}) {
    for (let k = 0; k < n; k++) {
      record(i);
      g.tick(i);
    }
  }
  function until(fn, i, max = 670) {
    for (let n = 0; n < max; n++) {
      if (fn()) return;
      run(1, i);
    }
    ok(false, 'timeout ' + JSON.stringify(i));
  }
  function go(x, jump = false) {
    const dir = g.p.x < x ? 'right' : 'left',
      i = { [dir]: true, held: jump };
    if (jump) run(1, { ...i, jump: true });
    until(() => (dir === 'right' ? g.p.x >= x : g.p.x <= x), i);
  }
  function stop() {
    run(20);
  }
  function use(id) {
    stop();
    run(1, { use: true });
    ok(g.id === id, 'expected room ' + id);
  }
  function exit(x, id) {
    go(x);
    use(id);
  }
  // Spend all three throws safely. Test the no-ammunition path across campus.
  run(1, { bomb: true });
  run(1, { bomb: true });
  run(1, { bomb: true });
  run(380);
  run(1, { fire: true });
  go(252);
  go(600, true);
  go(843, true);
  exit(1044, 1);
  go(300);
  go(543, true);
  go(818, true);
  exit(1047, 2);
  exit(237, 2);
  until(() => g.r.open);
  until(() => g.r.actors[0].stun);
  go(417);
  go(656, true);
  exit(1045, 3);
  until(() => g.r.actors[0].rush);
  until(() => g.r.actors[0].x > 905);
  go(756, true);
  stop();
  until(() => g.r.actors[0].rush);
  until(() => g.r.actors[0].x < 938);
  go(970, true);
  stop();
  until(() => g.r.open);
  go(913);
  go(668, true);
  exit(103, 4);
  go(135);
  go(327, true);
  go(554, true);
  stop();
  run(1, { use: true });
  ok(g.mode === 'note', 'note');
  g.mode = 'play';
  go(799, true);
  exit(1040, 5);
  go(294);
  stop();
  run(278, { up: true });
  go(493);
  go(665, true);
  exit(1021, 5);
  go(1071);
  stop();
  run(265, { down: true });
  go(1045);
  stop();
  run(155, { down: true });
  exit(1062, 6);
  exit(164, 6);
  until(() => g.r.actors[0].detained > 0, {}, 1400);
  exit(765, 6);
  ok(g.r.open, 'ledger');
  exit(1043, 7);
  exit(162, 7);
  ok(g.mode === 'exam', 'observation');
  for (const k of [0, 2, 1, 2, 1, 0]) g.answer(k);
  ok(g.r.phase === 2, 'practical');
  go(115);
  stop();
  go(130);
  go(478, true);
  stop();
  go(171);
  stop();
  if (alternate) {
    go(287);
    go(398, true);
  } else {
    go(318);
    stop();
  }
  if (!alternate) {
    until(() => g.r.open, {}, 600);
    ok(g.r.cargo[1].ground, 'bell landed');
  } else {
    go(692);
  }
  ok(g.r.open, 'exam');
  ok(!alternate || g.r.cargo[1].tied, 'crate alone');
  if (!alternate) {
    go(602);
    go(842, true);
  } else go(847);
  exit(1050, 8);
  go(314);
  go(653, true);
  exitJump();
  function exitJump() {
    go(994, true);
    use(8);
  }
  ok(g.mode === 'won' && g.key && g.bombs === 0 && g.shot === 0 && !g.deaths && g.hearts === 3, 'finish');
}
