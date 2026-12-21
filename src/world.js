// The simulation uses world pixels, seconds, and bottom-centre actor positions.
'use strict';
const W = 1152,
  H = 648,
  DT = 1 / 120;
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const near = (a, b, d) => Math.abs(a - b) < d;
const overlap = (a, b) =>
  a.x + a.w / 2 > b.x - b.w / 2 && a.x - a.w / 2 < b.x + b.w / 2 && a.y > b.y - b.h && a.y - a.h < b.y;
const body = (x, y, w, h) => ({ x, y, w, h, vx: 0, vy: 0, ground: true });
const block = (left, top, width, height = 700 - top, kind = 'stone') => ({
  ...body(left + width / 2, top + height, width, height),
  kind,
});
const topOf = (o) => o.y - o.h;
const notes = [
  'The night shift paid for the books. The walk home was mine.',
  'I passed. Then I stayed up all night learning what they never asked.',
  'If the map had every answer, why did they leave the margins blank?',
];
class Stage {
  constructor(event = () => {}, first = 0) {
    this.event = event;
    this.first = first;
    this.deaths = 0;
    this.start();
  }
  start() {
    this.rooms = makeCampus();
    this.sequence = [];
    this.question = 0;
    this.elapsed = 0;
    this.hearts = 3;
    this.bombs = 3;
    this.shot = 1;
    this.key = false;
    this.notes = [];
    this.mode = 'play';
    this.stats = { lures: 0, detained: 0, coins: 0, rests: 0 };
    this.visited = new Set();
    this.enter(this.first);
  }
  enter(id, back = false) {
    const r = (this.r = this.rooms[id]);
    this.id = id;
    const at = back ? r.exit : r.start;
    this.p = {
      ...body(at.x, at.y, 24, id === 5 ? 87 : 74),
      face: r.dir * (back ? -1 : 1),
      coyote: 0.1,
      buffer: 0,
      inv: 0,
      cast: 0,
      shoot: 0,
      stride: 0,
      land: 0,
      knock: 0,
      reach: 0,
    };
    this.fx = [];
    this.msg = null;
    this.fade = 0.28;
    this.hit = 0;
    if (!this.visited.has(id)) {
      this.visited.add(id);
      this.intro(r);
    }
    this.event('room');
  }
  intro(r) {
    if (r.intro) this.say(...r.intro);
  }
  say(who, line, duration = 4) {
    this.msg = { who, line, t: duration };
  }
  die(reason) {
    this.deaths++;
    this.start();
    this.say(
      'Attempt ' + (this.deaths + 1),
      reason + (this.first === 5 ? '   •   Library restarted.' : '   •   Back on the rooftop.'),
      3,
    );
    this.event('death');
  }
  hurt(reason, reset = false) {
    const p = this.p;
    if (p.inv > 0 && !reset) return;
    p.ladder = null;
    if (p.inv <= 0) {
      if (--this.hearts === 0) {
        this.die(reason);
        return;
      }
      this.say('−1 heart', reason, 1.9);
      this.event('hurt');
      this.hit = 0.34;
      p.inv = 1.65;
    }
    if (reset) {
      Object.assign(p, this.r.start, { vx: 0, vy: 0, ground: true, face: this.r.dir });
    } else {
      p.vy = -280;
      p.vx = -p.face * 140;
      p.ground = false;
    }
  }
  solids() {
    const r = this.r;
    return r.walls.concat(
      r.gate && !r.open ? [r.gate] : [],
      r.shutter && !r.timer && !r.open ? [r.shutter] : [],
      r.barrels || [],
    );
  }
  // Resolve axes separately. The step size bounds displacement below the smallest collider.
  motion(a, solids, dt, player = false) {
    const oldX = a.x;
    a.x = clamp(a.x + a.vx * dt, a.w / 2, W - a.w / 2);
    for (const s of solids) {
      if (s === a || !overlap(a, s)) continue;
      if (player && s.kind === 'crate' && a.ground && s.ground && a.vx) {
        const was = s.x;
        s.x = clamp(s.x + Math.sign(a.vx) * 154 * dt, s.w / 2, W - s.w / 2);
        if (solids.some((b) => b !== s && overlap(s, b))) s.x = was;
        if (s.x !== was) {
          a.push = true;
          a.stride += 0.117;
        }
      }
      a.x = s.x + (Math.sign(oldX - s.x) * (s.w + a.w)) / 2;
      a.vx = 0;
    }
    a.ground = false;
    a.vy = Math.min(930, a.vy + 1780 * dt);
    a.y += a.vy * dt;
    for (const s of solids) {
      if (a === s || !overlap(a, s)) continue;
      if (a.vy >= 0) {
        a.y = topOf(s);
        a.ground = true;
      } else a.y = s.y + a.h;
      a.vy = 0;
    }
  }
  move(input, dt) {
    const p = this.p;
    for (const k of ['cast', 'shoot', 'inv', 'buffer', 'coyote', 'knock', 'land', 'reach'])
      p[k] = Math.max(0, p[k] - dt);
    if (this.climb(input, dt)) return;
    if (p.ground) p.coyote = 0.095;
    if (input.jump) p.buffer = 0.125;
    if (p.buffer && p.coyote) {
      p.buffer = p.coyote = 0;
      p.ground = false;
      p.vy = -712;
      this.event('jump');
    }
    if (!input.held && p.vy < -305) p.vy = -305;
    const dir = Number(!!input.right) - Number(!!input.left);
    if (dir) p.face = dir;
    const accel = dir ? (p.vx * dir < 0 ? 3900 : 2350) : p.ground ? 3250 : 1480;
    if (!p.knock) p.vx += clamp(dir * 282 - p.vx, -accel * dt, accel * dt);
    if (p.ground) p.stride += (Math.abs(p.vx) * dt) / 12;
    p.push = false;
    p.wind = (p.wind || 0) * 0.94 + p.vy * 0.06;
    const falling = p.vy > 202;
    this.motion(p, this.solids().concat(this.r.cargo), dt, true);
    if (falling && p.ground) p.land = 0.13;
    if (p.y < p.h) {
      p.y = p.h;
      p.vy = Math.max(0, p.vy);
    }
  }
  tick(input = {}, dt = DT) {
    if (this.mode !== 'play') return;
    this.elapsed += dt;
    this.fade = Math.max(0, this.fade - dt);
    this.hit = Math.max(0, this.hit - dt);
    if (this.msg && (this.msg.t -= dt) < 0) this.msg = null;
    const r = this.r;
    r.time += dt;
    this.move(input, dt);
    if (this.p.y > H + 30 || r.spikes.some((s) => overlap(this.p, s)))
      return this.hurt('Caught on the spikes.', true);
    this.clockwork(dt);
    if (r !== this.r) return;
    this.mechanisms(input, dt);
    if (r !== this.r) return;
    this.actors(dt);
    if (r !== this.r) return;
    if (input.use) {
      this.p.reach = 0.31;
      this.interact();
    }
  }
}
