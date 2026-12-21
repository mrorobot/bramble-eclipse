'use strict';
function textAt(s, x, y, size, color = ivory, font = 'Georgia', align = 'center', style = '') {
  fill(color);
  c.font = style + ' ' + size + 'px ' + font;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
function keyIcon(x, y) {
  disc(x - 8, y, 7, gold, 4);
  line(gold, 5, x, y, x + 19, y, x + 19, y + 6);
  rect(x + 9, y, 4, 7, gold);
}
function bombIcon(x, y, k = 1) {
  local(x, y, k, () => {
    line(gold, 2, 2, -9, 4, -15, 9, -14, 11, -18);
    gem(11, -18, 3, 5, '#ff9348');
    rect(-3, -13, 8, 7, '#ad8e75');
    disc(0, 0, 10, '#252440');
    disc(0, 0, 10, '#e6ccb1', 1.8);
    disc(-3, -4, 2.4, '#fbebd9');
  });
}
function bulletIcon(x, y) {
  poly(
    gold,
    x - 5,
    y + 10,
    x - 5,
    y - 6,
    x - 3,
    y - 11,
    x,
    y - 14,
    x + 3,
    y - 11,
    x + 5,
    y - 6,
    x + 5,
    y + 10,
  );
  rect(x - 6, y + 11, 12, 3, gold);
  rect(x - 5, y - 3, 10, 2, '#96603f');
  rect(x - 3, y, 2, 8, ivory);
}
function person(a, t) {
  const b = a.kind === 'bruno',
    h = a.kind === 'heir',
    prof = a.kind === 'prof',
    walking = !a.stun && !a.wait && !a.wind && !a.detained && !prof;
  oval(a.x, a.y, b ? 33 : 21, 4, '#08071699');
  local(
    a.x,
    a.y,
    b ? 1.26 : 1,
    () => {
      const gait = walking ? Math.sin(t * (a.rush ? 24 : 7)) * 5 : 0;
      for (const s of [-1, 1]) {
        rect(s * 7 + gait * s - 5, -17, 9, 16, ink);
        rect(s * 7 + gait * s - 5, -4, 13, 4, '#4e3241');
      }
      c.translate(0, (a.wind ? 7 : 0) - Math.abs(gait) * 0.37);
      if (a.stun) c.rotate(-0.16);
      if (b) {
        round(-21, -43, 42, 32, 8, '#88223a');
        rect(-4, -42, 8, 30, '#f1bc8d');
        for (let i of [-1, 1]) {
          round(i * 20 - 7, -41, 14, 24, 7, '#e1bea6');
          disc(i * 21, -17, 7, '#b36b52');
          rect(i * 20 - 7, -25, 14, 4, '#9b2534');
        }
        textAt('B', 12, -28, 14, ivory, 'Georgia', 'center', 'bold');
        round(-12, -58, 26, 21, 6, '#cf825d');
        rect(-13, -61, 27, 9, '#301b28');
        rect(-12, -53, 4, 8, '#301b28');
        line(ink, 3, -2, -50, 5, -47, 13, -50);
        rect(5, -43, 8, 3, ivory);
      } else if (h) {
        poly('#4b2379', -13, -37, 10, -38, 17, -8, 0, -13, -18, -6);
        poly(ivory, -7, -38, 8, -38, 3, -20);
        line(gold, 2, -12, -37, -16, -10, 5, -15, 16, -10, 11, -36);
        gem(2, -32, 4, 6, '#ae1f5c');
        line('#92643a', 3, 17, -26, 19, 0);
        disc(17, -26, 4, gold);
        disc(1, -46, 11, '#fac79b');
        for (let j = 0; j < 6; j++) disc(j * 4 - 10, -51 - Math.sin(j * 0.6) * 4, 5, '#e7a544');
        disc(-9, -47, 6, '#ffdb7c');
        disc(7, -46, 4, gold, 1.6);
        rect(5, -47, 4, 2, ink);
        line(ink, 1, 6, -41, 10, -42);
      } else {
        poly(prof ? '#162531' : '#28162a', -12, -42, 12, -42, 21, -4, -22, -4);
        poly(prof ? '#5c9d97' : '#ae3342', -13, -41, -8, -38, 2, -20, 11, -40, 15, -42, 3, -12);
        line(gold, 1.6, -18, -7, 17, -7);
        disc(2, -46, 11, '#ffc395');
        for (const i of [-1, 1]) {
          disc(i * 10, -48, 5, '#eee0d5');
          disc(4 + i * 5, -47, 4, '#e6fbff');
          disc(4 + i * 5, -47, 4, ink, 1.3);
        }
        poly('#e7dcd4', -6, -41, 4, -43, 13, -41, 4, prof ? -23 : -35);
        if (prof) {
          poly('#74607b', -23, -58, 0, -66, 23, -58, 0, -52);
          line(gold, 1, -23, -58, 0, -52, 23, -58);
          rect(-20, -58, 2, 15, gold);
        } else {
          rect(16, -29, 5, 14, '#dbc867');
          disc(18, -31, 6, '#eb3b3c');
          rect(8, -18, 21, 7, '#f3423a');
        }
      }
    },
    a.face,
  );
  if (a.wind > 0) {
    glow(a.x, a.y - 102, 38, '#ff443199');
    textAt('!', a.x, a.y - 103, 35, '#ffdb79', 'Georgia', 'center', 'bold');
  }
  if (a.stun)
    for (let i = 0; i < 3; i++) gem(a.x + Math.sin(t * 6 + i * 2) * 19, a.y - a.h - 16, 3, 6, gold);
  if (a.detained) tag('Detained', a.x, a.y - 81, red);
}
function portal(o, back = false, final = false) {
  const x = o.x,
    y = o.y,
    w = final ? 122 : 71,
    h = final ? 178 : 100;
  pointed(x, y, w + 21, h + 17, ink);
  pointed(x, y, w + 13, h + 11, back ? '#72678b' : '#d99b58', 3);
  pointed(x, y, w, h, back ? '#171629' : wash(y - h, h, '#68404b', '#171120', '#0a0915'));
  pointed(x, y, w, h, back ? '#51465f' : '#e5ac66', 2);
  for (let i = 0; i < 5; i++)
    rect(x - w * 0.45 + i * 3, y - 6 - i * 5, w * 0.9 - i * 6, 3, back ? '#35324c' : '#93584d');
  glow(x, y - h * 0.53, final ? 107 : 59, back ? '#9a88dd35' : '#ffb84f62');
  if (final) keyIcon(x - 4, y - 87);
  else
    for (let j = 0; j < 2; j++) {
      const t = y - h * 0.52 + j * 9;
      line(back ? '#bfb0dc' : gold, 3, x - 9, t, x, t + (back ? -7 : 7), x + 9, t);
    }
}
function tag(label, x, y, color = ivory) {
  c.font = 'bold 16px Trebuchet MS';
  const w = c.measureText(label).width + 26;
  x = clamp(x, w / 2 + 6, W - w / 2 - 6);
  round(x - w / 2, y - 15, w, 30, 6, '#100d20f5');
  textAt(label, x, y + 1, 16, color, 'Trebuchet MS', 'center', 'bold');
}
function devices(g, t) {
  const r = g.r;
  if (g.id && g.id !== 9) portal(r.start, true);
  portal(r.exit, g.id === 9, g.id === 8);
  for (const w of r.walls)
    if (w.kind !== 'stone' && w.kind !== 'proctor') {
      const x = w.x,
        y = topOf(w);
      rect(x - w.w / 2, y, w.w, w.h, '#65464f');
      c.save();
      c.beginPath();
      c.rect(x - w.w / 2, y, w.w, w.h);
      c.clip();
      for (let j = 0; j < w.h; j += 32) {
        const b = y + j;
        rect(x - w.w / 2, b, w.w, 3, '#f7b578');
        line('#281422', 5, x - 8, b, x + 4, b + 10, x - 5, b + 17, x + 5, b + 32);
        line('#fdac6f', 2, x - 6, b, x + 6, b + 10, x - 3, b + 17, x + 7, b + 32);
        line('#ed8764', 2, x + 3, b + 12, x + 16, b + 15);
      }
      c.restore();
    }
  if (g.id === 7) examMachinery(r);
  if (r.gate && !r.open) {
    const x = r.gate.x;
    rect(x - 18, 0, 36, 510, '#100f1f');
    for (let i of [-12, 0, 12]) {
      rect(x + i - 3, 0, 6, 510, '#765060');
      rect(x + i - 3, 0, 2, 510, '#eaaf6f');
    }
    for (let y = 98; y < 510; y += 74) {
      rect(x - 20, y, 40, 9, '#674451');
      rect(x - 20, y, 40, 2, gold);
    }
    disc(x, 439, 22, ink);
    disc(x, 439, 20, gold, 2);
    disc(x, 435, 5, gold);
    rect(x - 3, 437, 6, 11, gold);
  }
  if (r.switch && !r.open) {
    const { x, y } = r.switch;
    disc(x, y, 16, ink);
    disc(x, y, 14, gold, 2);
    disc(x, y, 8, gold, 2);
    disc(x, y, 3, red);
  }
  for (const s of r.plates) {
    const color = s.type === 'trap' ? red : gold;
    glow(s.x, s.y, 47, color + '5c');
    rect(s.x - s.w / 2 - 3, s.y - 4, s.w + 6, 6, ink);
    rect(s.x - s.w / 2, s.y - (s.down ? 3 : 8), s.w, s.down ? 3 : 7, color);
    if (s.type === 'crest')
      poly(
        gold,
        s.x - 13,
        s.y - 32,
        s.x - 6,
        s.y - 24,
        s.x,
        s.y - 37,
        s.x + 6,
        s.y - 24,
        s.x + 13,
        s.y - 32,
        s.x + 9,
        s.y - 16,
        s.x - 9,
        s.y - 16,
      );
    if (s.type === 'load') {
      line(
        gold,
        2,
        s.x - 10,
        s.y - 16,
        s.x - 7,
        s.y - 29,
        s.x + 7,
        s.y - 29,
        s.x + 10,
        s.y - 16,
        s.x - 10,
        s.y - 16,
      );
      disc(s.x, s.y - 32, 3, gold, 2);
    }
  }
  for (const a of r.traps) {
    const { x, y, dir: d } = a;
    if (a.warn > 0) {
      glow(x, y, 62, '#ff432cac');
      c.setLineDash([10, 8]);
      line('#ff6565de', 2, x, y, x + 1200 * d, y);
      c.setLineDash([]);
    }
    rect(x - 16, y - 17, 32, 34, '#381d33');
    rect(x - 13, y - 12, 26, 24, ink);
    for (let i of [-5, 5])
      line(a.warn > 0 ? ivory : red, 3, x + i - d * 4, y - 7, x + i + d * 3, y, x + i - d * 4, y + 7);
  }
  for (const b of r.cargo) {
    const { x, y } = b;
    if (b.kind === 'crate') {
      rect(x - 27, y - 54, 54, 54, '#492638');
      for (let i = 0; i < 5; i++) rect(x - 25 + i * 10, y - 51, 9, 48, '#995039');
      line(
        '#dda464',
        5,
        x - 23,
        y - 5,
        x + 23,
        y - 49,
        x - 23,
        y - 49,
        x - 23,
        y - 4,
        x + 23,
        y - 4,
        x + 23,
        y - 49,
      );
      line('#d79554', 5, x - 23, y - 49, x + 23, y - 4);
      for (let i of [-22, 22]) for (let j of [-5, -49]) disc(x + i, y + j, 2, ink);
    } else {
      if (b.tied) {
        line('#4b2832', 7, x, b.anchor, x, y - 47);
        line('#ffe197', 2, x, b.anchor, x, y - 47);
        rect(x - 17, b.anchor, 34, 8, gold);
      }
      disc(x, y - 7, 7, gold);
      disc(x, y - 31, 18, '#c78133');
      poly('#d69942', x - 17, y - 35, x + 17, y - 35, x + 24, y - 10, x - 24, y - 10);
      rect(x - 27, y - 13, 54, 6, gold);
      rect(x - 12, y - 37, 5, 21, '#ffeaaa');
      disc(x, y - 49, 5, gold, 2);
    }
  }
  for (const m of r.missiles) {
    if (m.kind === 'bomb') {
      burningBomb(m, t);
    } else
      local(
        m.x,
        m.y,
        1,
        () => {
          const color = m.kind === 'gold' ? gold : '#ff6266';
          glow(0, 0, 26, color + 'a1');
          line(color, 3, -23, 0, 4, 0);
          poly(ivory, 10, 0, -1, -5, -1, 5);
        },
        m.dir,
      );
  }
  for (const i of r.items) {
    const x = i.x,
      y = i.y;
    if (i.note !== undefined && !g.notes.includes(i.note)) {
      const v = y - 27 + Math.sin(t * 3) * 4;
      glow(x, v, 45, '#ffd76491');
      rect(x - 10, v - 13, 20, 26, ivory);
      for (let j = 0; j < 4; j++) rect(x - 7, v - 8 + j * 4, 13, 1, '#77433c');
      disc(x + 5, v + 9, 4, red);
    }
    if (i.action === 'Sign out') {
      const live = r.actors[0].detained;
      rect(x - 7, y - 45, 14, 45, '#572737');
      rect(x - 25, y - 48, 50, 6, '#995039');
      poly(ivory, x - 22, y - 62, x, y - 58, x + 22, y - 62, x + 22, y - 48, x - 22, y - 48);
      line('#865646', 1, x, y - 59, x, y - 48);
      glow(x, y - 48, 45, live ? '#ffd55caa' : '#ffa55f55');
      if (live) {
        if (!near(g.p.x, x, 85)) tag('Sign out', x, y - 105, gold);
        rect(x - 30, y - 128, (60 * live) / 6, 4, gold);
      }
    }
    if (i.action === 'Rattle purse') {
      glow(x, y - 25, 48, '#ffc24566');
      oval(x, y - 16, 15, 14, '#e19a43');
      poly(gold, x - 7, y - 23, x - 11, y - 37, x + 11, y - 37, x + 7, y - 23);
      rect(x - 9, y - 29, 18, 4, '#66304a');
      gem(x, y - 15, 4, 8, ivory);
    }
  }
  if (g.id === 0 && !r.walls.some((w) => w.kind === 'crack')) portal(r.items[0]);
  if (r.professor) person({ x: r.professor, y: 510, kind: 'prof', face: 1 }, t);
  if (r.key && !g.key) {
    glow(r.key.x, 478, 49, '#ffbc46c9');
    keyIcon(r.key.x, 478 + Math.sin(t * 3) * 6);
  }
  for (const i of r.coins) {
    glow(i.x, i.y - 25, 48, '#ffe06099');
    disc(i.x, i.y - 25, 10, gold);
    disc(i.x, i.y - 25, 7, '#bf7237', 2);
  }
}
