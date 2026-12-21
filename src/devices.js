'use strict';
const onPad = (a, s) => near(a.y, s.y, 0.5) && near(a.x, s.x, (a.w + s.w) / 2);
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
Object.assign(Stage.prototype, {
  context() {
    const { p, r, id } = this;
    if (!p.ground) return;
    const list = r.items.filter((i) => i.note === undefined || !this.notes.includes(i.note));
    if (id === 5 && !r.open)
      return list
        .concat({ ...r.back, action: 'Go back', to: 4, back: true })
        .find((i) => distance(i, p) < 48);
    if (id && id !== 9) list.push({ ...(r.back || r.start), action: 'Go back', to: id - 1, back: true });
    list.push({
      ...r.exit,
      action: id === 8 ? 'Graduate' : id === 9 ? 'Return' : 'Descend',
      to: id + 1,
    });
    return list.sort((a, b) => distance(a, p) - distance(b, p)).find((i) => distance(i, p) < 54);
  },
  interact() {
    const i = this.context();
    if (!i) return;
    if (i.action === 'Turn capstan') {
      this.releaseOrb();
      return;
    }
    if (i.action === 'Sit examination') {
      this.beginExam();
      return;
    }
    if (i.action === 'Sign out') {
      if (this.r.actors[0].detained > 0) {
        this.unlock();
        this.r.items = this.r.items.filter((item) => item !== i);
        this.say('Z', 'I signed for both of us.', 2);
      } else this.say('Registrar', 'This page is reserved for disciplinary records.', 3);
    } else if (i.note !== undefined) {
      this.notes.push(i.note);
      this.page = i.note;
      this.mode = 'note';
      this.event('note');
    } else if (i.action === 'Rattle purse') {
      const a = this.r.actors.find((a) => a.kind === 'heir');
      if (a.detained > 0) return;
      this.stats.lures++;
      this.r.coins = [{ ...this.r.bait, bait: true }];
      a.wait = 0;
      this.say('Antinous', 'That sounds like my inheritance!', 2);
      this.event('coin');
    } else if (i.action === 'Graduate') {
      if (!this.key) return this.say('Locked', 'Find the golden key.', 2);
      this.mode = 'won';
      this.event('won');
    } else if (i.action === 'Return') {
      this.enter(0);
      this.p.x = 430;
      this.p.y = 332;
    } else if (this.id === 7 && !i.back && !this.key)
      this.say('Professor', 'You forgot your qualification.', 2);
    else this.enter(i.to, i.back);
  },
  resetPuzzle() {
    if (![2, 3, 4, 5, 6, 7].includes(this.id)) return;
    this.stats.rests++;
    this.sequence = [];
    this.question = 0;
    this.rooms[this.id] = makeCampus()[this.id];
    if (this.id === 7 && this.r.phase === 2) {
      const exam = this.rooms[7];
      exam.phase = 2;
      exam.walls = exam.walls.filter((w) => w !== exam.wall);
    }
    this.enter(this.id);
    this.intro(this.r);
  },
  spark(x, y, color, n = 12) {
    for (let i = 0; i < n; i++)
      this.fx.push({
        x,
        y,
        vx: Math.cos(i * 2.4) * (60 + i * 6),
        vy: -110 + Math.sin(i * 2.4) * 128,
        t: 0.52,
        color,
      });
  },
  unlock() {
    const r = this.r;
    if (!r.gate || r.open || (this.id === 7 && r.phase !== 2)) return;
    r.open = true;
    this.event('open');
    this.spark(r.gate.x, 455, '#ffe5a0');
  },
  breakWall(w) {
    if (this.r.boulder && w.kind === 'crack') this.releaseOrb();
    this.r.walls = this.r.walls.filter((s) => s !== w);
    this.spark(w.x, topOf(w) + 12, '#f3c58a', 20);
    this.event('stone');
    if (w.kind === 'weak') this.unlock();
  },
  cut(b) {
    if (!b.tied) return;
    b.tied = false;
    b.ground = false;
    this.event('cut');
    this.spark(b.x, topOf(b), '#ffe493');
  },
  activate(s, kind) {
    const r = this.r;
    if (s.type === 'orb' && kind === 'orb') {
      this.unlock();
      return;
    }
    if (s.type === 'timer' && r.phase === 2) {
      r.timer = 2.3;
      return;
    }
    if (s.type === 'trap') {
      const a = r.traps[s.n];
      if (a.cool <= 0) {
        a.cool = 1.65;
        a.warn = 0.57;
        this.event('warn');
      }
    } else if (
      s.type === 'load' &&
      (['crate', 'bell'].includes(kind) || (kind === 'bomb' && this.id !== 7))
    )
      this.unlock();
    else if (s.type === 'crest' && ['heir', 'bomb'].includes(kind)) this.unlock();
  },
  projectile(m, dt) {
    const r = this.r;
    m.x += m.dir * m.speed * dt;
    if (m.x < 0 || m.x > W) return false;
    for (const c of r.cargo) {
      if (
        (this.id !== 7 || r.phase === 2) &&
        c.tied &&
        near(c.x, m.x, 7) &&
        m.y >= c.anchor &&
        m.y <= topOf(c)
      )
        this.cut(c);
      if (overlap(c, m)) return false;
    }
    if (r.switch && !r.open && distance(m, r.switch) < 19) {
      this.unlock();
      return false;
    }
    const target = this.solids().find((s) => overlap(s, m) && !(s.kind === 'clock' && near(m.y, 363, 19)));
    if (target) {
      if (r.barrels?.includes(target)) target.life = Math.min(target.life, 0.36);
      if (target.kind === 'wood' && m.kind === 'gold') this.breakWall(target);
      return false;
    }
    if (r.boulder && overlap(m, r.boulder)) return false;
    for (const b of r.missiles)
      if (b.kind === 'bomb' && overlap(b, m)) {
        b.life = Math.min(0.09, b.life);
        return false;
      }
    for (const a of r.actors)
      if (overlap(m, a)) {
        a.stun = 2.3;
        this.spark(m.x, m.y, '#ffc980');
        return false;
      }
    if (m.kind === 'arrow' && overlap(m, this.p)) {
      this.hurt('An arrow from the red plate.');
      return false;
    }
    return true;
  },
  mechanisms(input, dt) {
    const { p, r } = this;
    this.fx = this.fx.filter((f) => {
      if (!f.ring) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vy += 480 * dt;
      }
      return (f.t -= dt) > 0;
    });
    if (input.bomb && this.bombs && !p.ladder) this.throwBomb(input);
    if (r.barrels)
      r.barrels = r.barrels.filter((b) => {
        if ((b.life -= dt) > 0) return true;
        this.blast({ ...b, kind: 'barrel' });
        return false;
      });
    if (r !== this.r) return;
    if (input.fire && this.shot) {
      this.shot = 0;
      p.shoot = 0.18;
      this.event('shoot');
      r.missiles.push({ ...body(p.x, p.y - p.h * 0.55, 10, 5), kind: 'gold', speed: 750, dir: p.face });
    }
    const solids = this.solids();
    for (const c of r.cargo) if (!c.tied) this.motion(c, solids.concat(r.cargo.filter((b) => b !== c)), dt);
    for (const s of r.plates) {
      const load = r.cargo.concat(r.actors, p, r.boulder ? [r.boulder] : []).find((a) => onPad(a, s));
      s.down = !!load;
      if (load) this.activate(s, load === r.boulder ? 'orb' : load.kind || 'z');
    }
    for (const a of r.traps) {
      a.cool -= dt;
      if (a.warn > 0 && (a.warn -= dt) <= 0) {
        this.event('shoot');
        r.missiles.push({ ...body(a.x, a.y + 2, 18, 5), kind: 'arrow', speed: 525, dir: a.dir });
      }
    }
    r.missiles = r.missiles.filter((m) => {
      if (m.kind !== 'bomb') return this.projectile(m, dt);
      return this.fuse(m, dt);
    });
    if (r !== this.r) return;
    r.coins = r.coins.filter((c) => {
      if (distance(p, c) > 29) return true;
      this.stats.coins++;
      this.event('coin');
      this.spark(c.x, c.y - 24, '#ffe388');
      return false;
    });
    if (r.key && !this.key && r.open && distance(r.key, p) < 39) {
      this.key = true;
      this.event('key');
      this.say('Professor', 'Keep the key. We have quite enough locks.', 3);
    }
  },
});
