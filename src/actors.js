'use strict';
function student(kind, x, lo, hi) {
  return {
    ...body(x, 510, kind === 'bruno' ? 54 : 32, kind === 'bruno' ? 71 : 55),
    kind,
    lo,
    hi,
    face: -1,
    stun: 0,
    wait: 0,
    detained: 0,
    wind: 0,
    rush: false,
    watch: 0,
  };
}
function patrol(a, speed, dt) {
  a.x += a.face * speed * dt;
  if (a.x <= a.lo || a.x >= a.hi) {
    a.face = a.x <= a.lo ? 1 : -1;
    a.x = clamp(a.x, a.lo, a.hi);
  }
}
function vision(a, r) {
  const x = a.x + a.face * 316;
  return [Math.max(r.zone[0], Math.min(a.x, x) - 17), Math.min(r.zone[1], Math.max(a.x, x) + 17)];
}
Object.assign(Stage.prototype, {
  actors(dt) {
    for (const a of this.r.actors) {
      if (a.kind === 'bruno' && this.r.time < 1.6) continue;
      if ((a.stun = Math.max(0, a.stun - dt)) > 0) {
        a.wind = 0;
        a.rush = false;
        continue;
      }
      if ((a.detained = Math.max(0, a.detained - dt)) > 0) continue;
      if (a.kind === 'heir') this.heir(a, dt);
      if (a.kind === 'bruno') this.bruno(a, dt);
      if (a.kind === 'clerk') this.clerk(a, dt);
    }
  },
  heir(a, dt) {
    if ((a.wait -= dt) > 0) return;
    const r = this.r;
    const c = r.coins.find((c) => c.bait || distance(c, a) < 290);
    if (!c) {
      patrol(a, 63, dt);
      return;
    }
    a.face = Math.sign(c.x - a.x) || 1;
    a.x += a.face * 168 * dt;
    if (near(a.x, c.x, 5)) {
      r.coins.splice(r.coins.indexOf(c), 1);
      a.wait = c.bait ? 5 : 1.5;
      this.say(
        'Antinous',
        c.bait ? 'Tuition well spent. Yours, I mean.' : 'You worked for this? How unfortunate.',
        2.6,
      );
      this.event('coin');
    }
  },
  bruno(a, dt) {
    const p = this.p,
      r = this.r;
    if (a.wind > 0) {
      if ((a.wind -= dt) <= 0) {
        a.rush = true;
        this.event('rush');
      }
    } else if (a.rush) {
      a.x += a.face * 450 * dt;
      if (overlap(a, p)) this.hurt('Bruno charged. Jump as he closes in.');
      if (this.r !== r) return;
      for (const w of r.walls) if (w.kind === 'weak' && overlap(a, w)) this.breakWall(w);
      if (a.x <= 42 || a.x >= W - 42 || this.solids().some((s) => overlap(a, s))) {
        a.rush = false;
        a.stun = 3;
        a.face *= -1;
        this.say('Bruno', 'I meant to do that.', 2);
        this.event('stone');
        this.spark(a.x, 468, '#fee59e');
      }
    } else {
      const blocked = this.solids().some(
        (w) => topOf(w) < 480 && w.x > Math.min(p.x, a.x) && w.x < Math.max(p.x, a.x),
      );
      if (!blocked && near(p.y, a.y, 49) && near(p.x, a.x, 505)) {
        a.face = p.x < a.x ? -1 : 1;
        a.wind = 0.92;
        this.event('warn');
      } else patrol(a, 51, dt);
    }
  },
  clerk(a, dt) {
    const r = this.r;
    if (a.wait > 0) {
      a.wait -= dt;
      a.target = null;
      return;
    }
    patrol(a, 57, dt);
    const [l, h] = vision(a, r);
    const target = r.actors
      .concat(this.p)
      .find((b) => b !== a && !b.detained && b.x > l && b.x < h && b.y > 411 && !b.inv);
    if (a.target !== target) {
      a.watch = 0;
      a.target = target;
    }
    if (!target) return;
    if ((a.watch += dt) < 0.58) return;
    a.watch = 0;
    a.wait = 5.8;
    a.target = null;
    this.event('stamp');
    if (target === this.p) this.hurt('Detained in the red light.', true);
    else {
      target.detained = 6;
      this.stats.detained++;
      this.say('Registrar', 'Detained! Another signature for my collection.', 4);
    }
  },
});
