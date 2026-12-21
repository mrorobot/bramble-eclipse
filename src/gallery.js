'use strict';
const gallery = new Image();
gallery.src = 'assets/gallery.png';
const brass = '#e3a650',
  light = '#fff1ab',
  shade = '#301924';
function shine(x, y, r, colors) {
  const g = c.createRadialGradient(x - r * 0.39, y - r * 0.56, 0.2, x, y, r);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
function rivet(x, y, s = 2) {
  disc(x, y, s + 1, shade);
  disc(x, y, s, brass);
  disc(x - 0.4 * s, y - 0.4 * s, s * 0.46, light);
}
function tile(x, y, w, h, top = false) {
  const v = rand();
  round(
    x + 0.5,
    y + 0.5,
    w - 1,
    h - 1,
    2.4,
    wash(
      y,
      h,
      ...(top
        ? ['#e1ac79', '#876067', '#5a4458', '#392c46']
        : v > 0.53
          ? ['#43354c', '#30253e', '#211c31']
          : ['#362b45', '#241e36', '#1a182d']),
    ),
  );
  line(
    top ? '#ffcd87' : '#66516a',
    top ? 1.8 : 0.61,
    x + 1,
    y + h * 0.54,
    x + 2,
    y + 2,
    x + w * 0.42,
    y + 1,
    x + w - 2,
    y + 1.5,
    x + w - 1,
    y + h * 0.31,
  );
  if (top) {
    line('#ffebbb', 1.45, x + 2, y + 0.2, x + w * 0.75, y + 0.5, x + w - 2, y + 0.15);
    line('#d79a66', 0.8, x + w - 2, y + 2, x + w - 1, y + h - 2);
  }
  for (let j = 0; j < w * 0.55; j++) {
    const u = x + rand() * (w - 4) + 1,
      k = y + rand() * (h - 5) + 3;
    rect(u, k, rand() * 3, rand() * 2, j % 3 ? '#100d233a' : '#cd988532');
  }
  if (v > 0.44)
    line(
      '#120e2577',
      1.1,
      x + w * v * 0.6,
      y + 1,
      x + w * 0.57,
      y + 4,
      x + w * 0.55,
      y + 7,
      x + w * 0.68,
      y + h * 0.59,
    );
}
function cornice(w) {
  const x = w.x - w.w / 2,
    y = topOf(w),
    n = Math.ceil(w.w / 30),
    unit = w.w / n;
  rect(x, y + 1, w.w, w.h - 1, '#0e0e21');
  if (w.h > 60) {
    c.save();
    c.beginPath();
    c.rect(x, y, w.w, w.h);
    c.clip();
    for (let j = 0; j < 12; j++)
      for (let u = x - (j % 2) * 18; u < x + w.w; u += 39) tile(u, y + 13 + 24 * j, 39, 24);
    rect(x, y + 13, w.w, 247, wash(y, 206, '#0a0a1a55', '#0c0c2191', '#08081ad1'));
    c.restore();
  } else {
    rect(x + 2, y + 9, w.w - 4, 9, wash(y + 9, 9, '#806276', '#261b36', '#191629'));
    rect(x + 5, y + 16, w.w - 10, 3, '#151326');
  }
  for (let j = 0; j < n; j++) tile(x + j * unit, y, unit, 13, true);
}
function arcade(x, y, w, h) {
  c.save();
  c.translate(x, y);
  const radius = (w - 27) / 2;
  for (let s of [0, w - 26]) {
    for (let j = 0; j < h - 10; j += 19) tile(s, j, 26, 19);
    for (let j of [3, 13, h - 11]) {
      rect(s - 4, j, 34, 7, wash(j, 7, '#987069', '#3a2b46', '#191629'));
      rect(s - 3, j, 32, 1, '#b68469');
    }
  }
  c.translate(w / 2, radius + 4);
  for (let i = 0; i < 15; i++) {
    const a = -Math.PI + (Math.PI * i) / 15,
      b = a + Math.PI / 15 - 0.01;
    c.beginPath();
    c.arc(0, 0, radius, a, b);
    c.arc(0, 0, radius - 13, b, a, true);
    c.closePath();
    fill(i % 2 ? '#392c44' : '#30263c');
    c.fill();
    c.beginPath();
    c.arc(0, 0, radius - 13, a, b);
    c.strokeStyle = '#936058';
    c.lineWidth = 1;
    c.stroke();
  }
  c.restore();
}
function creeper(x, y, l) {
  let u = x;
  for (let i = 0; i < l; i += 6) {
    const n = u + rand() * 6 - 3;
    line('#323d24', 1.45, u, y + i, n, y + i + 9);
    u = n;
    const s = i % 12 === 0 ? 1 : -1,
      z = rand() * 4 + 6;
    local(
      u,
      y + i,
      0.76 + rand() * 0.45,
      () => {
        c.rotate(rand() * 0.7 - 0.35);
        poly('#14212b', 0, 0, z, 2, z + 2, 13, 5, 9, 1, 6);
        poly(i < 15 ? '#899143' : '#415129', 0, -1, z, 1, z + 2, 12, 6, 8, 2, 7);
        poly(i < 15 ? '#bcb04e' : '#647931', 0, -1, z, 1, z + 2, 12, 7, 5);
        line(i < 12 ? '#ffd36a' : '#a9a640', 0.65, 0, -1, 6, 2, z, 7);
      },
      s,
    );
  }
}
function vines(x, y, n, max) {
  for (let i = 0; i < n; i++) creeper(x + rand() * n * 5, y + rand() * 5, 10 + rand() * max);
}
function books(x, y, n) {
  for (let j = 0; j < n; j++) {
    const w = 17 + rand() * 18,
      a = x + rand() * 8,
      b = y - j * 6 - 6;
    round(a, b, w, 6, 1.3, ['#82463c', '#5a3335', '#9a593b', '#2d2736'][j % 4]);
    rect(a + 2, b + 1, w - 5, 3, '#dca66c');
    rect(a + 5, b + 3, w - 7, 1, '#985449');
    rect(a, b, w, 1, '#ffb972');
  }
}
function rail(x, y, b) {
  line('#170f21', 5, x, y, x, b);
  line('#a2643a', 3, x, y, x, b);
  line('#ffd389', 1, x - 1, y, x - 1, b);
  for (let j = y; j <= b; j += 28) rivet(x, j, 1.5);
}
function ladder([x, y, b]) {
  for (let v = y + 5; v < b - 3; v += 13) {
    rect(x - 12, v, 24, 5, '#221525');
    rect(x - 12, v, 24, 3, wash(v, 3, light, brass, '#875638'));
  }
  for (let i of [-12, 12]) {
    rail(x + i, y - 5, b);
    rivet(x + i, y - 5, 2.7);
  }
}
function masonryLayer(r) {
  seed = 207;
  arcade(-32, 176, 179, 224);
  arcade(314, 347, 219, 127);
  arcade(612, 450, 157, 94);
  arcade(977, 176, 202, 130);
  for (const w of r.walls) if (w.kind === 'stone') cornice(w);
  for (const a of [
    [5, 172, 10, 75],
    [315, 172, 8, 48],
    [652, 172, 9, 67],
    [911, 172, 6, 35],
    [1111, 172, 8, 74],
    [134, 285, 5, 36],
    [254, 342, 9, 47],
    [459, 342, 6, 34],
    [652, 316, 5, 42],
    [13, 410, 9, 51],
    [356, 486, 8, 66],
    [552, 486, 5, 50],
    [617, 445, 5, 29],
    [725, 556, 8, 41],
    [992, 513, 6, 36],
    [853, 513, 4, 36],
  ])
    vines(...a);
  // Bronze reading desk, lamp and an armillary sphere.
  for (const x of [133, 925]) {
    rect(x - 32, 138, 63, 6, '#321c27');
    rect(x - 34, 137, 68, 2, '#d58c43');
    for (const a of [-25, 23]) {
      rect(x + a, 144, 5, 28, '#261626');
      rect(x + a, 147, 1, 25, '#83523b');
    }
    books(x - 28, 137, 2);
    if (x === 133) {
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.ellipse(x + 16, 118, 15, 7, i * 1.04, 0, Math.PI * 2);
        c.strokeStyle = '#edb451';
        c.lineWidth = 1.2;
        c.stroke();
      }
      rivet(x + 16, 118, 3);
      rect(x + 15, 131, 3, 7, brass);
    } else {
      rect(x + 18, 113, 2, 24, brass);
      disc(x + 19, 116, 3, light);
      glow(x + 19, 116, 33, '#ffb541cc');
      poly('#df7d39', x + 5, 114, x + 19, 105, x + 33, 114);
      line(ivory, 1.5, x + 6, 114, x + 31, 114);
    }
  }
  for (const a of [
    [97, 172, 4],
    [131, 172, 2],
    [348, 172, 2],
    [693, 172, 3],
    [734, 172, 1],
    [917, 172, 4],
    [155, 285, 2],
    [21, 410, 5],
    [47, 410, 2],
    [638, 445, 3],
    [665, 445, 1],
    [577, 486, 2],
    [794, 556, 3],
    [1117, 316, 2],
  ])
    books(...a);
  for (const a of r.ladders.slice(0, -1)) ladder(a);
  // Hanging ironwork and star pennants frame the moving parts.
  for (const x of [40, 1119]) {
    const y = x === 40 ? 207 : 37;
    poly('#4f1b35', x - 24, y, x + 24, y, x + 24, y + 98, x, y + 123, x - 24, y + 98);
    line('#c78143', 1.5, x - 19, y, x - 19, y + 94, x, y + 114, x + 19, y + 94, x + 19, y);
    rect(x - 30, y, 60, 4, wash(y, 4, brass, '#481c25'));
    disc(x, y + 60, 14, brass, 1);
    local(x, y + 60, 1, () => {
      for (let k = 0; k < 8; k++) {
        c.rotate(Math.PI / 4);
        poly('#da9143', -3, 0, 0, -(k % 2 ? 19 : 25), 3, 0);
      }
      disc(0, 0, 5, '#621c2c');
      rivet(0, 0);
    });
  }
  for (const a of [
    [-5, -8, 17, 166],
    [135, -6, 9, 50],
    [259, -8, 7, 77],
    [835, -5, 9, 85],
    [984, -5, 10, 95],
    [1110, -4, 9, 144],
  ])
    vines(...a);
}
function lantern(x, y, t, k = 1) {
  local(x, y, k, () => {
    const pulse = 0.95 + 0.05 * Math.sin(t * 7 + x) + 0.03 * Math.sin(t * 14);
    glow(0, -35, 81 * pulse, '#ff821f80');
    rect(-6, -19, 12, 19, ink);
    rect(-9, -5, 18, 5, shade);
    poly('#160f23', -17, -49, 0, -64, 17, -49, 10, -16, -10, -16);
    poly('#ffaf38', -12, -46, 12, -46, 7, -21, -7, -21);
    poly('#fff7ab', -9, -44, 8, -44, 4, -22, -5, -22);
    for (let i of [-1, 1]) line('#492022', 2, i * 5, -47, i * 3, -20);
    line('#ca7740', 2, -16, -48, 0, -62, 14, -48);
    rect(-17, -49, 34, 3, shade);
    rect(-11, -20, 22, 3, brass);
    rivet(0, -64, 2);
    gem(0, -69, 2, 6, shade);
    glow(0, -34, 27 * pulse, '#ffbf4391');
  });
}
function clockFace(x, y, angle, n = 12, r = 22) {
  local(x, y, r / 22, () => {
    c.rotate(angle);
    disc(0, 0, 20, '#251824');
    disc(0, 0, 18, brass, 3);
    disc(0, 0, 14, '#88502a', 1);
    for (let i = 0; i < n; i++) {
      c.rotate((Math.PI * 2) / n);
      rect(-2, -24, 4, 6, brass);
      if (i % 2 === 0) line('#dc9854', 2, 0, 0, 0, -17);
    }
    rivet(0, 0, 5);
  });
}
function cracked(s) {
  const x = s.x - s.w / 2,
    y = topOf(s);
  local(x, y, 1, () => {
    c.save();
    c.beginPath();
    c.rect(0, 0, s.w, s.h);
    c.clip();
    if (s.kind === 'wood' || s.kind === 'fragile') {
      const n = Math.ceil(s.w / 20);
      for (let j = 0; j < n; j++) {
        const u = (s.w * j) / n;
        rect(u, 0, s.w / n - 1, s.h, wash(0, s.h, '#ffc471', '#89452d', '#502537'));
        line('#532d28', 1, u + 4, 4, u + 11, 8, u + 7, 15);
        rivet(u + 5, 4, 1.2);
      }
      if (s.kind === 'wood') {
        line('#cc7344', 5, 0, 7, s.w, s.h - 7);
        line(brass, 2, 0, 7, s.w, s.h - 7);
      }
    } else {
      rect(0, 0, s.w, s.h, wash(0, s.h, '#ffdc90', '#c88b55', '#8d5741'));
      for (let i = 0; i < 142; i++)
        rect((i * 93.24) % s.w, (i * 39.12) % s.h, 2, 1.2, i % 2 ? '#fcebb842' : '#632e362f');
      for (let i = 0; i < (s.kind === 'seal' ? 3 : 1); i++) {
        const w = s.kind === 'seal' ? s.w / 3 : s.w;
        local((i + 0.5) * w, s.h * 0.47, 1, () => {
          for (let j = 0; j < 7; j++) {
            c.rotate(0.898);
            const a = [0, 0, 8, 1, 12, -3, 19, -3, 24, 2, 36, -1, 53, 4];
            line('#ffcf89', 3.3, ...a);
            line('#3a1c24', 2.2, ...a);
            poly('#281827', 0, -3, 12, 0, 0, 3);
          }
          disc(0, 0, s.h * 0.1, shade);
        });
      }
      rect(0, 0, s.w, 2, '#fff6b8');
      rect(0, s.h - 3, s.w, 3, '#754035');
    }
    c.restore();
  });
}
function spikeRow(x, y, w, h) {
  const n = Math.round(w / 14);
  for (let j = 0; j < n; j++) {
    const u = x + ((j + 0.5) * w) / n;
    poly('#652839', u - 6, y, u, y - h, u + 6, y);
    poly('#de7b49', u - 5, y, u, y - h, u, y - 3);
    line('#ffe690', 1, u - 5, y, u, y - h, u + 3, y - h * 0.4);
  }
}
function teeth(a, t) {
  const h = teethHeight(a, t),
    flash = t % a.period > 1.17 && t % a.period < 1.88;
  rect(a.x - a.w / 2, a.y, a.w, 6, '#391426');
  if (flash) glow(a.x, a.y, 64, '#ff42146e');
  for (let i = -1; i <= 1; i++) disc(a.x + i * a.w * 0.36, a.y + 3, 2, flash ? '#fff5b0' : '#ff5135');
  spikeRow(a.x - a.w / 2, a.y, a.w, h || 3);
}
function burningBomb(m, t) {
  const x = m.x,
    y = m.y - 8;
  if (m.life < 0.78) {
    disc(x, y, 99, '#ff743a15');
    disc(x, y, 99, '#ffb56291', 1);
  }
  local(x, y, 1, () => {
    c.rotate(m.spin * 0.2);
    disc(0, 0, 8.5, shine(0, 0, 9, ['#d8c6b8', '#343041', '#110d19', '#090813']));
    disc(0, 0, 8.4, '#e5a060', 1);
    rect(-3, -10, 6, 3, brass);
    line('#fece75', 1.5, 0, -10, 3, -15, 8, -16);
    glow(8, -16, 23, '#ff7627c4');
    gem(8, -16, 3, 6, ivory);
    for (let j = 0; j < 8; j++) {
      const v = t * 19 + j * 3;
      disc(8 + Math.cos(v) * (j + 3), -16 + Math.sin(v) * (j + 3), 0.9, gold);
    }
  });
  c.beginPath();
  c.arc(x, y, 11, -Math.PI / 2, (Math.PI * 2 * m.life) / 2.5 - Math.PI / 2);
  c.strokeStyle = '#fff5a4';
  c.lineWidth = 1.6;
  c.stroke();
}

function archiveDoor(r, t) {
  const x = 1070,
    y = 513;
  glow(x, 466, 123, '#ff912a88');
  pointed(x, y, 142, 174, '#151326');
  pointed(x, y, 135, 166, '#593349', 5);
  pointed(x, y, 126, 160, wash(353, 160, '#292139', '#914638', '#f4953b', '#fff48a'));
  pointed(x, y, 130, 162, '#cd8958', 1.8);
  for (let j = 0; j < 7; j++) {
    const w = 104 - j * 10,
      v = y - j * 7;
    rect(x - w * 0.5, v - 6, w, 6, wash(v - 6, 6, '#ffe398', '#904334'));
  }
  const lift = r.lift || 0;
  if (lift < 1) {
    c.save();
    pointed(x, y, 126, 160, '#190e214f');
    c.clip();
    c.translate(x, y - lift * 183);
    for (let j = -54; j < 60; j += 13.5) {
      rect(j - 3, -170, 6, 155, '#180f22');
      rect(j + 2, -170, 1, 153, '#a95942');
      gem(j, -18, 5, 16, ink);
    }
    for (let v of [-105, -66, -58]) {
      rect(-64, v, 128, 6, ink);
      rect(-64, v, 128, 1, '#a76444');
    }
    for (let j = -55; j < 60; j += 19) rivet(j, -61, 2);
    gem(0, -60, 22, 25, '#281125');
    gem(0, -60, 20, 23, brass);
    gem(0, -60, 16, 19, '#9b5025');
    disc(0, -64, 5, ink);
    rect(-2, -62, 4, 10, ink);
    c.restore();
  } else {
    glow(x, y - 57, 96, '#ffdc6b99');
    line(ivory, 3, x - 10, y - 59, x, y - 50, x + 10, y - 59);
  }
  lantern(993, 502, t, 0.84);
  lantern(1136, 502, t, 0.84);
}
function staticMechanism() {
  line('#492637', 7, 1033, 156, 1033, 212, 838, 212, 838, 303);
  line('#b47b40', 2, 1033, 156, 1033, 212, 838, 212, 838, 303);
  clockFace(1033, 212, 0, 10, 9);
  clockFace(838, 212, 0, 10, 9);
  line('#341824', 6, 1033, 145, 1055, 121);
  line(brass, 2, 1033, 145, 1055, 121);
  rivet(1055, 121, 5);
  spikeRow(219, 574, 98, 29);
  local(54, 172, 0.75, () => portal({ x: 0, y: 0 }, true));
  for (const [x, y, k] of lamps) lantern(x, y, 0, k);
}
function machinery(r, t) {
  const b = r.boulder;
  clockFace(1033, 146, b.angle, 12, 24);
  line('#341824', 6, 1033, 145, 1055, 121);
  line(brass, 2, 1033, 145, 1055, 121);
  rivet(1055, 121, 5);
  line('#221120', 11, 751, 311, 800, 312, 876, 333);
  line('#efb764', 3, 751, 309, 800, 310, 876, 331);
  line('#b46732', 2, 751, 315, 800, 316, 876, 337);
  for (let j = 0; j < 4; j++) rivet(760 + 34 * j, 314 + j * j * 2, 2);
  const v = b.state === 'locked' ? 280 : 319;
  line('#21132a', 12, 844, 314, 838, v);
  line(brass, 6, 844, 314, 838, v);
  clockFace(844, 314, b.angle, 10, 12);
  const q = pendulumPoint(r.pendulum, t),
    a = r.pendulum;
  line('#180e26', 5, a.x, a.y, q.x, q.y);
  for (let j = 0; j < 14; j++) {
    const x = a.x + ((q.x - a.x) * j) / 14,
      y = a.y + ((q.y - a.y) * j) / 14;
    disc(x, y, 3.8, '#743e24', 2);
    disc(x - 1, y - 0.6, 3.2, '#efb358', 1.2);
  }
  rivet(a.x, a.y, 6);
  local(q.x, q.y, 1, () => {
    c.rotate((q.x - a.x) * 0.012);
    for (let i = 0; i < 11; i++) {
      c.rotate((Math.PI * 2) / 11);
      poly('#81422c', -4, -15, 0, -29, 4, -15);
      poly('#ffca70', -3, -15, 0, -29, 0, -14);
    }
    disc(0, 0, 19, shine(0, 0, 19, ['#e7a55c', '#7e462e', '#372232', '#110e1c']));
    disc(0, 0, 19, '#bb7544', 1.5);
    for (let j = 0; j < 7; j++) {
      c.rotate(0.898);
      rivet(0, -13, 1.8);
    }
    rivet(0, 0, 4);
  });
  local(b.x, b.y - 27.5, 1, () => {
    glow(0, -8, 55, '#ffae3345');
    disc(0, 0, 27.5, shine(0, 0, 28, ['#fff3a8', '#ffc14a', '#be681e', '#793b18', '#412235']));
    disc(0, 0, 27.3, '#fec468', 1.5);
    c.rotate(b.angle);
    disc(0, 0, 20, '#ffc96288', 1);
    disc(0, 0, 18, '#3f192764', 1);
    for (let j = 0; j < 8; j++) {
      c.rotate(0.7854);
      poly('#f7b3489a', -3, -5, 0, -24, 3, -5);
      disc(0, -24, 1.15, '#ffdf89');
    }
    disc(0, 0, 7, '#ebac55', 1.2);
    gem(0, 0, 4, 6, '#ffce597a');
  });
  glow(b.x - 11, b.y - 43, 12, '#ffef9da1');
  teeth(r.teeth, t);
  const f = r.fall;
  local(f.x + (f.mode === 'warn' ? Math.sin(t * 82) * 3 : 0), f.y, 1, () => {
    round(-25, -36, 50, 36, 3, wash(-36, 36, '#654c55', '#413447', '#1b192a'));
    for (const s of [-1, 1]) {
      rect(s * 19 - 3, -36, 6, 36, '#27192b');
      rivet(19 * s, -7);
    }
    const hot = f.mode === 'warn';
    if (hot) glow(0, 0, 47, '#ff502f88');
    line(hot ? '#ff602b' : brass, 2, -8, -22, 0, -14, 8, -22);
    line(hot ? ivory : brass, 2, -8, -16, 0, -8, 8, -16);
  });
  for (const s of r.walls) if (s.kind !== 'stone') cracked(s);
  for (const k of r.barrels)
    local(k.x, k.y, 1, () => {
      round(-18, -49, 36, 49, 7, wash(-49, 49, '#6a2332', '#b1312c', '#57162d'));
      for (let i of [-44, -10]) {
        rect(-19, i, 38, 6, '#211624');
        rect(-19, i, 38, 1, brass);
      }
      gem(0, -24, 9, 10, '#ffc55d');
      textAt('!', 0, -24, 14, ink, 'Georgia', 'center', 'bold');
      if (isFinite(k.life)) glow(0, -35, 55, '#ff612bdb');
    });
  for (const s of r.plates) {
    const color = s.type === 'orb' ? gold : '#ff7049',
      y = s.y - (s.down ? 3 : 8);
    glow(s.x, y, 44, color + '67');
    poly(shade, s.x - 34, s.y, s.x - 27, y - 1, s.x + 27, y - 1, s.x + 34, s.y);
    rect(s.x - 26, y, 52, 4, color);
    rect(s.x - 22, y + 1, 44, 2, ivory);
    if (s.type === 'orb') {
      for (let i = 0; i < 5; i++) disc(s.x + i * 13, 522, 2, r.open ? ivory : brass);
    }
  }
  const trap = r.traps[0];
  local(trap.x, trap.y, 1, () => {
    rect(-5, -19, 8, 39, '#221329');
    line(brass, 2, 2, -19, 18, 0, 2, 19);
    rect(0, -4, 30, 8, '#7c3d23');
    rect(0, -4, 31, 2, light);
    if (trap.warn > 0) {
      glow(21, 0, 51, '#ff3e1fe0');
      c.setLineDash([6, 9]);
      line('#ff865ec7', 1.5, 25, 0, 294, 0);
    }
  });
  for (const m of r.missiles) {
    if (m.kind === 'bomb') burningBomb(m, t);
    else
      local(
        m.x,
        m.y,
        1,
        () => {
          line('#ffa25a', 2, -33, 0, 8, 0);
          poly(gold, 10, 0, -4, -5, 0, 0, -4, 5);
          glow(0, 0, 17, '#ff703888');
        },
        m.dir,
      );
  }
}
const lamps = [
  [317, 342, 0.94],
  [372, 172, 0.71],
  [652, 316, 0.62],
  [1111, 316, 0.84],
  [557, 486, 0.64],
  [865, 513, 0.67],
  [818, 556, 0.55],
];
function drawLibrary(g, t) {
  const r = g.r;
  if (scene?.r !== r) {
    scene = { r };
    scene.stone = cache(() => {
      masonryLayer(r);
      staticMechanism();
    });
    scene.base = cache(() => {});
    scene.bloom = cache(() => glow(50, 50, 50, '#ffb64575'), 0, 100);
    scene.depth = cache(() => {
      for (const x of [61, 399, 785, 1100]) {
        rect(x, 326, 16, 306, '#19152c64');
        rect(x + 13, 328, 3, 300, '#b7675233');
        for (let i = 0; i < 9; i++) rect(x, 346 + 32 * i, 17, 2, '#0f102664');
      }
      for (let i = 0; i < 2; i++) {
        const x = 374 + i * 396;
        poly('#e397b70e', x, 122, x + 92, 115, x + 253, 580, x - 44, 580);
      }
    }, 20);
  }
  const shift = Math.round((g.p.x - 576) / 36);
  if (scene.shift !== shift || scene.loaded !== gallery.naturalWidth || scene.open !== r.open) {
    const old = c;
    c = scene.base.getContext('2d');
    scene.shift = shift;
    scene.loaded = gallery.naturalWidth;
    scene.open = r.open;
    if (gallery.naturalWidth) c.drawImage(gallery, -7 - shift * 0.35, 0, W + 80, H + 26);
    else rect(0, 0, W, H, '#302342');
    rect(0, 0, W, H, wash(0, H, '#110e2a36', '#27194938', '#140f298c'));
    c.drawImage(scene.depth, -20 - 1.18 * shift, 0, W + 40, H);
    c.drawImage(scene.stone, 0, 0, W, H);
    if (!r.open) archiveDoor(r, 0);
    c = old;
  }
  c.drawImage(scene.base, 0, 0, W, H);
  if (r.open) archiveDoor(r, t);
  ladder(r.ladders[5]);
  machinery(r, r.time);
  for (const [x, y, k] of lamps) {
    const d = 42 * k;
    c.globalAlpha = 0.4 + 0.2 * Math.sin(t * 7 + x) + 0.15 * Math.sin(t * 14);
    c.drawImage(scene.bloom, 0, 0, 100 * density, 100 * density, x - d, y - 34 * k - d, d * 2, d * 2);
  }
  c.globalAlpha = 1;
  for (const coin of r.coins) {
    glow(coin.x, coin.y - 47, 32, '#ffb7479c');
    disc(coin.x, coin.y - 47, 8, gold);
    disc(coin.x, coin.y - 47, 6, '#a25a31', 2);
    gem(coin.x, coin.y - 47, 2, 4, ivory);
  }
  if (!g.notes.includes(2)) {
    const y = 578 + Math.sin(t * 2) * 2;
    glow(487, y, 68, '#ff922f83');
    rect(465, y - 11, 44, 24, wash(y - 11, 24, '#fff6b8', '#d88945'));
    poly('#ffedac', 465, y - 10, 487, y + 3, 509, y - 10);
    line('#95512f', 1, 465, y - 10, 487, y + 3, 509, y - 10);
    disc(487, y + 2, 4.8, '#af1c27');
    disc(486, y + 1, 2.4, '#f0472d');
  }
}
function examMachinery(r) {
  teeth(r.teeth, r.time);
  const a = r.phase !== 2 ? 237 : 616;
  if (!r.open) {
    const bottom = r.phase !== 2 ? 510 : r.timer ? 380 : 510;
    const start = r.phase !== 2 ? 0 : 382;
    if (r.phase === 2 && !r.timer)
      for (let k of [-8, 0, 8]) {
        rect(a + k - 3, 0, 6, 344, '#221527');
        rect(a + k - 2, 0, 2, 344, brass);
      }
    if (bottom > start)
      for (let k of [-8, 0, 8]) {
        rect(a + k - 3, start, 6, bottom - start, '#21162a');
        rect(a + k - 2, start, 2, bottom - start, brass);
      }
    clockFace(a, r.phase !== 2 ? 420 : 352, r.time * 0.4, 12, 19);
    if (r.timer) rect(a - 32, 322, (64 * r.timer) / 2.3, 4, gold);
  }
}
