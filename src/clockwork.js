'use strict';
// Bounds in world coordinates. Ladders pierce ledges only while climbing.
function makeLibrary() {
  const r = hall('The Underground Library', 395, 342, 1057, 513);
  r.back = { x: 54, y: 172 };
  r.coins.push({ x: 35, y: 410 });
  const ledge = (x, y, w, h = 19, k = 'stone') => r.walls.push(block(x, y, w, h, k));
  ledge(0, 172, 392);
  ledge(402, 172, 111, 17, 'fragile');
  ledge(617, 172, 535);
  ledge(114, 285, 112, 16);
  ledge(235, 342, 312, 21);
  ledge(622, 316, 223, 20);
  ledge(677, 258, 70, 58, 'crack');
  ledge(978, 316, 174);
  ledge(0, 410, 168, 260);
  ledge(168, 451, 51, 220);
  ledge(219, 574, 98, 105);
  ledge(317, 486, 122, 200);
  ledge(439, 486, 97, 25, 'seal');
  ledge(439, 610, 97, 64);
  ledge(536, 486, 71, 200);
  ledge(607, 445, 169, 18);
  ledge(607, 556, 233, 130);
  ledge(840, 513, 312, 164);
  r.ladders = [
    [197, 172, 285],
    [283, 172, 342],
    [357, 342, 486],
    [695, 445, 556],
    [1081, 172, 316],
    [1014, 316, 513],
  ];
  r.items.push({ x: 1033, y: 172, action: 'Turn capstan' }, margin(487, 610, 2));
  r.pendulum = { x: 430, y: 26, length: 119, period: 4.15, arc: 1.47 };
  r.teeth = { x: 820, y: 172, w: 81, period: 3.7 };
  r.spikes.push(block(219, 545, 98, 29));
  r.fall = { x: 738, y: 351, top: 351, end: 445, vy: 0, delay: 0, reset: 0, mode: 'rest' };
  r.boulder = { ...body(799, 316, 55, 55), state: 'locked', angle: 0 };
  r.track = { start: 799, end: 875, slope: 0.265 };
  r.plates.push(pad(925, 513, 'orb'));
  trap(r, 419, 486, 310, 452, 1);
  r.gate = block(982, 335, 19, 178, 'gate');
  r.barrels = [{ ...body(114, 410, 36, 49), life: Infinity }];
  ledge(68, 345, 29, 65, 'wood');
  return r;
}
const vulnerable = new Set(['weak', 'wood', 'crack', 'seal', 'fragile']);
function pendulumPoint(a, t) {
  const angle = a.arc * Math.sin((t * 2 * Math.PI) / a.period);
  return { x: a.x + Math.sin(angle) * a.length, y: a.y + Math.cos(angle) * a.length };
}
function teethHeight(a, t) {
  const phase = t % a.period;
  return 31 * clamp(Math.min((phase - 1.82) * 6, (a.period - 0.24 - phase) * 5), 0, 1);
}
function boxDistance(x, y, b) {
  return Math.hypot(Math.max(0, Math.abs(b.x - x) - b.w / 2), Math.max(0, topOf(b) - y, y - b.y));
}
Object.assign(Stage.prototype, {
  climb(input, dt) {
    const { p, r } = this;
    if (!r.ladders) return false;
    const dir = Number(!!input.down) - Number(!!input.up);
    if (p.ladder && (input.jump || input.left || input.right)) {
      const [x, t, b] = p.ladder;
      p.ladder = null;
      p.y = p.y < t + p.h + 22 ? t : p.y;
      p.coyote = 0.09;
      return false;
    }
    if (!p.ladder && dir && !input.bomb && !input.jump && !input.left && !input.right)
      p.ladder = r.ladders.find(
        ([x, t, b]) => near(x, p.x, 26) && p.y >= t && p.y <= b && (dir < 0 ? p.y > t : p.y < b),
      );
    if (!p.ladder) return false;
    const [x, t, b] = p.ladder;
    p.x = x;
    p.y = clamp(p.y + dir * 168 * dt, t, b);
    p.vx = p.vy = 0;
    p.stride += dir * dt * 9;
    p.ground = false;
    if (p.y === b || p.y === t) {
      p.ground = true;
      p.ladder = null;
    }
    return true;
  },
  releaseOrb() {
    const { r } = this;
    if (!r.boulder || r.boulder.state !== 'locked') return;
    r.boulder.state = 'rolling';
    r.boulder.vx = 14;
    this.event('gear');
    this.spark(836, 304, goldSpark);
  },
  roll(dt) {
    const { r, p } = this,
      b = r.boulder,
      track = r.track;
    if (b.state === 'locked' || b.state === 'rest') return;
    if (b.state === 'rolling') {
      b.vx += ((970 * track.slope) / (1 + track.slope ** 2)) * dt;
      b.x += b.vx * dt;
      b.y = 316 + (b.x - track.start) * track.slope;
      b.vy = b.vx * track.slope;
      if (b.x >= track.end) b.state = 'fall';
    } else {
      b.vy += 1530 * dt;
      b.y += b.vy * dt;
      b.x += b.vx * dt;
      if (b.x >= 943) {
        b.x = 943;
        b.vx *= -0.23;
      }
      if (b.y >= 513) {
        b.y = 513;
        b.vy *= -0.21;
        b.vx *= 0.43;
        this.event('stone');
        this.spark(b.x, 510, goldSpark);
        if (Math.abs(b.vy) < 49) {
          b.state = 'rest';
          b.vx = b.vy = 0;
        }
      }
    }
    b.angle += (b.vx * dt) / (b.w / 2);
    if (b.state !== 'rest' && boxDistance(b.x, b.y - 27, p) < 25)
      this.hurt('Struck by the rolling weight.');
  },
  clockwork(dt) {
    const { p, r } = this;
    if (r.shutter && r.timer > 0) {
      r.timer = Math.max(0, r.timer - dt);
      if (!r.timer && [p, ...r.cargo].some((a) => overlap(a, r.shutter))) r.timer = 0.08;
    }
    if (r.open) r.lift = Math.min(1, (r.lift || 0) + dt * 1.8);
    if (r.boulder) this.roll(dt);
    if (r !== this.r) return;
    if (r.pendulum) {
      const q = pendulumPoint(r.pendulum, r.time);
      if (boxDistance(q.x, q.y, p) < 21) this.hurt('Caught in the pendulum swing.');
    }
    if (r !== this.r) return;
    if (r.teeth) {
      const a = r.teeth,
        h = teethHeight(a, r.time);
      if (h > 4 && overlap(p, body(a.x, a.y, a.w, h))) this.hurt('The bronze teeth rose.');
    }
    if (r !== this.r) return;
    const f = r.fall;
    if (f) {
      if (f.mode === 'rest' && near(p.x, f.x, 64) && p.y > 360 && p.y < 462) {
        f.delay = 0.62;
        f.mode = 'warn';
        this.event('warn');
      }
      if (f.mode === 'warn' && (f.delay -= dt) <= 0) f.mode = 'drop';
      if (f.mode === 'drop') {
        f.vy += 1530 * dt;
        f.y = Math.min(f.end, f.y + f.vy * dt);
        if (f.y > 390 && overlap(p, body(f.x, f.y, 51, 35))) this.hurt('Under a falling stone.');
        if (f.y === f.end) {
          f.mode = 'restoring';
          f.reset = 0.45;
          this.event('stone');
          this.spark(f.x, f.y, '#b19187');
        }
      }
      if (f.mode === 'restoring' && (f.reset -= dt) <= 0) {
        f.y = Math.max(f.top, f.y - 125 * dt);
        if (f.y === f.top) {
          f.mode = 'rest';
          f.vy = 0;
        }
      }
    }
    for (const s of r.walls) {
      if (s.kind !== 'fragile') continue;
      if (!s.crumble && onPad(p, { ...s, y: topOf(s) })) {
        s.crumble = 0.46;
        this.event('warn');
      }
      if (s.crumble && (s.crumble -= dt) <= 0) this.breakWall(s);
    }
  },
  throwBomb(input) {
    const { r, p } = this,
      place = input.down;
    const m = {
      ...body(p.x, p.y - (place ? 1 : p.h * 0.61), 16, 16),
      kind: 'bomb',
      life: 2.5,
      age: 0,
      spin: 0,
      vx: place ? 0 : p.face * (input.up ? 209 : 447) + p.vx * 0.48,
      vy: place ? 0 : input.up ? -558 : -393,
    };
    if (!place) {
      for (let j = 0; j < 24; j++) {
        m.x += p.face;
        if (
          this.solids()
            .concat(r.cargo)
            .some((s) => overlap(m, s))
        ) {
          m.x -= p.face;
          break;
        }
      }
    }
    p.place = place;
    p.cast = 0.42;
    this.bombs--;
    this.event('fuse');
    r.missiles.push(m);
  },
  fuse(m, dt) {
    const r = this.r;
    m.age += dt;
    m.life -= dt;
    m.spin += (m.vx * dt) / 9;
    const vx = m.vx,
      vy = m.vy;
    this.motion(m, this.solids().concat(r.cargo), dt);
    if (!m.vx || m.x <= 8 || m.x >= W - 8) m.vx = -vx * 0.39;
    if (m.ground) {
      if (vy > 75) {
        m.vy = -vy * 0.31;
        m.vx *= 0.64;
      } else m.vx = Math.sign(m.vx) * Math.max(0, Math.abs(m.vx) - 460 * dt);
    } else if (!m.vy && vy < 0) m.vy = -vy * 0.35;
    if (m.life > 0) return true;
    this.blast(m);
    return false;
  },
  blast(m) {
    const { p, r } = this,
      x = m.x,
      y = m.y - m.h / 2,
      radius = m.kind === 'barrel' ? 123 : 99;
    this.event('boom');
    this.spark(x, y, '#ffa33c', 29);
    this.fx.push({ x, y, t: 0.28, ring: true, radius });
    for (const s of r.walls)
      if (vulnerable.has(s.kind) && boxDistance(x, y, s) < radius * (s.kind === 'wood' ? 1.35 : 1))
        this.breakWall(s);
    for (const obj of [...r.missiles, ...(r.barrels || [])]) {
      if (obj !== m && obj.life > 0 && boxDistance(x, y, obj) < radius) obj.life = Math.min(obj.life, 0.15);
    }
    for (const b of r.cargo) if (b.tied && boxDistance(x, y, b) < radius) this.cut(b);
    for (const s of r.plates) if (Math.hypot(x - s.x, y - s.y) < radius) this.activate(s, 'bomb');
    for (const a of r.actors)
      if (boxDistance(x, y, a) < radius) {
        a.stun = 3.4;
        a.rush = false;
        a.wind = 0;
        a.x = clamp(a.x + Math.sign(a.x - x) * 53, a.lo, a.hi);
      }
    if (!p.inv && boxDistance(x, y, p) < radius) {
      this.hurt('Inside the blast radius.');
      if (this.r === r) {
        p.vx = (p.x < x ? -1 : 1) * 422;
        p.vy = -408;
        p.knock = 0.19;
      }
    }
  },
});
const goldSpark = '#ffce6c';
