'use strict';
// A small set of vector brushes. Paint the distant campus and masonry once per visit.
let c;
const ink = '#100e20',
  gold = '#ffd585',
  ivory = '#fff1cb',
  red = '#ff4952';
function fill(color) {
  c.fillStyle = color;
}
function rect(x, y, w, h, color) {
  fill(color);
  c.fillRect(x, y, w, h);
}
function round(x, y, w, h, r, color) {
  fill(color);
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function path(points, color, width = 0) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  if (width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  } else {
    fill(color);
    c.fill();
  }
}
function poly(color, ...p) {
  path(p, color);
}
function line(color, w, ...p) {
  path(p, color, w);
}
function disc(x, y, r, color, stroke = 0) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (stroke) {
    c.lineWidth = stroke;
    c.strokeStyle = color;
    c.stroke();
  } else {
    fill(color);
    c.fill();
  }
}
function oval(x, y, w, h, color, angle = 0) {
  fill(color);
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
  c.fill();
}
function gem(x, y, w, h, color) {
  poly(color, x - w, y, x, y - h, x + w, y, x, y + h);
}
function wash(y, h, ...colors) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
function glow(x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + '00');
  rect(x - r, y - r, 2 * r, 2 * r, g);
}
function local(x, y, scale, fn, flip = 1) {
  c.save();
  c.translate(x, y);
  c.scale(scale * flip, scale);
  fn();
  c.restore();
}
let seed = 9;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function pointed(x, y, w, h, color, outline = 0) {
  c.beginPath();
  c.moveTo(x - w / 2, y);
  c.lineTo(x - w / 2, y - h * 0.61);
  c.quadraticCurveTo(x - w / 2, y - h * 0.84, x, y - h);
  c.quadraticCurveTo(x + w / 2, y - h * 0.84, x + w / 2, y - h * 0.61);
  c.lineTo(x + w / 2, y);
  if (outline) {
    c.strokeStyle = color;
    c.lineWidth = outline;
    c.stroke();
  } else {
    fill(color);
    c.fill();
  }
}
function eclipse(x, y, s) {
  local(x, y, s, () => {
    glow(0, 0, 322, '#ffb27592');
    glow(0, 0, 159, '#ff9048fc');
    for (let i = 0; i < 1800; i++) {
      c.rotate(rand() * 6.28);
      const length = 12 + Math.pow(rand(), 4) * 111;
      poly(rand() > 0.4 ? '#ffe6b612' : '#ffb05419', 69, -rand() * 5, 69 + length, 0, 69, rand() * 7);
    }
    for (let i = 0; i < 175; i++) {
      c.rotate(0.237);
      const r = 74 + rand() * 6;
      c.beginPath();
      c.arc(0, 0, r, 0, 0.03 + rand() * 0.23);
      c.strokeStyle = '#ffeca56b';
      c.lineWidth = rand() * 2.8;
      c.stroke();
    }
    disc(0, 0, 73.5, '#fffac9', 5);
    disc(0, 0, 72, '#190f2a');
    disc(0, 0, 70, '#0e0b1c');
    disc(0, 0, 69, '#311431', 0.85);
    c.rotate(0.65);
    glow(0, -75, 38, '#ffcd68');
    glow(0, -75, 16, '#fff7cd');
    gem(0, -75, 39, 2, '#fffcd9');
    gem(0, -75, 2, 17, '#fffcd9');
  });
}
function spire(x, y, w, h, col, lit, windows = true) {
  rect(x - w * 0.5, y, w, 580, col);
  rect(x - w * 0.49, y, w * 0.18, 425, '#130e251f');
  poly(
    col,
    x - w * 0.62,
    y,
    x - w * 0.32,
    y - h * 0.32,
    x,
    y - h,
    x + w * 0.32,
    y - h * 0.32,
    x + w * 0.62,
    y,
  );
  poly('#ed9ab824', x, y - h, x + w * 0.32, y - h * 0.32, x + w * 0.62, y, x + w * 0.35, y);
  rect(x - 1, y - h - 15, 2, 20, col);
  gem(x, y - h - 6, 3, 7, col);
  for (let i of [-1, 1]) {
    const u = x + i * w * 0.48;
    poly(col, u - 4, y, u, y - h * 0.32, u + 4, y);
    rect(u - 3, y - 2, 6, 168, col);
  }
  for (let j = 0; j < 4; j++) {
    const t = y + 6 + j * w * 0.89;
    rect(x - w * 0.55, t - 7, w * 1.1, 4, col);
    rect(x - w * 0.52, t - 3, w * 1.04, 2, '#f9b9d21f');
    if (windows)
      for (let k = -1; k <= 1; k++) {
        const u = x + k * w * 0.24;
        pointed(u, t + w * 0.59, w * 0.115, w * 0.42, rand() > 0.42 ? lit : '#160e283d');
        rect(u - w * 0.08, t + w * 0.41, w * 0.16, 1.3, col);
      }
  }
}
function clockTower(x, y, s) {
  local(x, y, s, () => {
    const col = '#292042';
    spire(0, 0, 103, 156, col, '#faad69');
    for (let i of [-1, 1]) {
      spire(i * 55, -2, 19, 78, col, '#fa9660');
      line('#17172e', 3, i * 46, 7, i * 46, 340);
    }
    rect(-42, 1, 84, 86, col);
    glow(0, 45, 95, '#ff966457');
    disc(0, 45, 41, '#151326');
    disc(0, 45, 37, '#ba7660', 2);
    disc(0, 45, 32, wash(12, 65, '#d7845e', '#ffd48a'));
    disc(0, 45, 25, col, 1.2);
    local(0, 45, 1, () => {
      for (let i = 0; i < 12; i++) {
        c.rotate(Math.PI / 6);
        rect(-1.3, 25, 2.6, 6, col);
      }
      line(col, 3, -15, -9, 0, 0, 9, -21);
      disc(0, 0, 4, col);
    });
    for (let i = 0; i < 3; i++) rect(-56, 88 + i * 5, 112, 3, '#15132c');
  });
}
function tree(x, y, h, color) {
  poly(color, x - h * 0.022, y, x, y - h, x + h * 0.022, y);
  for (let i = 0; i < 11; i++) {
    const t = i / 11,
      w = h * (0.04 + t * 0.21),
      u = y - h + t * h * 0.86;
    for (let k of [-1, 1])
      poly(
        color,
        x,
        u - 6,
        x + w * k * (0.75 + rand() * 0.4),
        u + h * 0.17,
        x + w * k * 0.38,
        u + h * 0.14,
        x + w * k * 0.61,
        u + h * 0.2,
        x,
        u + h * 0.17,
      );
  }
}
function sky(id) {
  const exterior = [0, 6, 8].includes(id),
    x = id === 8 ? 800 : 602;
  rect(-32, 0, W + 64, H, wash(0, 557, '#17133c', '#503470', '#a45a90', '#fa9b87', '#725087'));
  for (let i = 0; i < 435; i++) {
    const a = rand() * W,
      b = rand() * 314;
    disc(a, b, rand() * 1.23, '#fff0c994');
    if (i % 26 === 0) gem(a, b, 1.1, 4, ivory);
  }
  eclipse(x, id === 0 ? 166 : 192, id === 0 ? 1 : 0.8);
  for (let i = 0; i < 83; i++) {
    const a = rand() * 1360 - 90,
      b = rand() * 267 + 50;
    if (Math.abs(a - x) < 178 && b < 249) continue;
    const w = rand() * 127 + 34;
    poly(
      i % 2 ? '#ffbfba2b' : '#29154040',
      a - w,
      b + 7,
      a - w * 0.48,
      b - 1,
      a - 30,
      b - 1,
      a,
      b - 5,
      a + 26,
      b - 3,
      a + w,
      b - 10,
      a + 60,
      b,
      a,
      b + 4,
    );
  }
  for (let layer = 0; layer < 3; layer++) {
    const col = ['#91527e', '#653f72', '#433162'][layer];
    for (let u = -28; u < 1220; u += 18 + rand() * 47) {
      const b = 306 + layer * 66 + rand() * 96 - Math.abs(580 - u) * 0.13;
      rect(u - 36, b, 80, 330, col);
      if (rand() > 0.27)
        spire(
          u,
          b - 27,
          14 + rand() * 35,
          20 + rand() * 110,
          col,
          layer === 2 ? '#eda071' : '#feaa927d',
          layer !== 0,
        );
    }
  }
  clockTower(205, 196, 0.92);
  spire(358, 321, 57, 139, '#36234f', '#ffbe75');
  spire(870, 258, 64, 156, '#322447', '#ffc079');
  spire(943, 319, 56, 128, '#302341', '#faab63');
  for (let i = 0; i < 48; i++) tree(rand() * 1244 - 50, 545, 82 + rand() * 132, '#231e39');
  if (exterior) {
    spire(41, 128, 112, 211, '#15162d', '#ffbf71');
    spire(1115, 160, 119, 205, '#15162d', '#ffc271');
    for (let i = 0; i < 14; i++)
      tree(rand() < 0.5 ? rand() * 141 : 1000 + rand() * 186, 531, 125 + rand() * 205, '#101828');
  } else interior(id);
  dressing(id);
  rect(-32, 0, 1220, 648, wash(0, 648, '#120b264d', '#2c133000', '#120c2382', '#070817'));
}
function interior(id) {
  const color = '#17142b',
    rib = '#3b3049',
    lib = id === 5 || id === 9;
  for (let i = 0; i < 6; i++) {
    const x = -39 + i * 246;
    if (lib && i !== 2 && i !== 3) {
      rect(x - 118, 0, 236, 520, '#281629');
      for (let h = 32; h < 525; h += 48) {
        for (let a = x - 108; a < x + 107; a += 10) {
          const n = rand() * 19 + 19;
          rect(a, h - n, 8, n, ['#5a3445', '#69413b', '#36304c', '#745135'][Math.floor(rand() * 4)]);
          rect(a, h - 7, 8, 2, '#b67c52');
        }
        rect(x - 116, h, 232, 6, '#160f20');
      }
    } else {
      rect(x - 123, 0, 246, 556, '#23143738');
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(x, 75);
        c.quadraticCurveTo(x + side * 123, 139, x + side * 123, 239);
        c.lineTo(x + side * 123, 0);
        c.lineTo(x, 0);
        fill(color);
        c.fill();
      }
      pointed(x, 545, 226, 468, color, 18);
      pointed(x, 545, 211, 454, rib, 3);
      for (let j of [-1, 1]) {
        pointed(x + j * 51, 545, 102, 359, color, 6);
        rect(x + j * 51 - 1, 211, 3, 326, color);
      }
      disc(x, 154, 31, color, 5);
      gem(x, 154, 8, 30, color);
      gem(x, 154, 30, 7, color);
    }
    const u = x + 123;
    rect(u - 17, 0, 34, 568, color);
    rect(u - 13, 205, 5, 280, rib);
    rect(u + 11, 205, 2, 280, rib);
    for (let y of [195, 204, 453, 466, 479]) rect(u - 25, y, 50, 6, rib);
    if (i % 2 === 0) banner(u, 112, id === 3 ? '#7a2436' : '#452453');
  }
  rect(-30, 0, 1250, 76, color);
}
function banner(x, y, color) {
  poly(color, x - 27, y, x + 27, y, x + 27, y + 117, x, y + 142, x - 27, y + 117);
  line('#c28e56', 2, x - 21, y, x - 21, y + 114, x, y + 133, x + 21, y + 114, x + 21, y);
  disc(x, y + 72, 15, '#c28e56', 2);
  gem(x, y + 72, 5, 26, '#c28e56');
  rect(x - 37, y, 74, 5, '#946349');
}
function ivy(x, y, len) {
  let u = x;
  for (let j = 0; j < len; j += 7) {
    const n = u + rand() * 7 - 3.5;
    line('#243f3d', 2, u, y + j, n, y + j + 9);
    u = n;
    const a = rand() > 0.5 ? 1 : -1;
    poly(
      ['#22413f', '#326350', '#44805b', '#162f36'][Math.floor(rand() * 4)],
      u,
      y + j,
      u + a * 9,
      y + j + 2,
      u + a * 12,
      y + j + 11,
      u + a * 2,
      y + j + 8,
    );
  }
}
function grass(x, y, w) {
  for (let j = 0; j < w * 1.6; j++) {
    const a = x + rand() * w,
      h = rand() * rand() * 17;
    poly(rand() > 0.52 ? '#295344' : '#497457', a - 2, y, a + rand() * 11 - 5, y - h, a + 2, y);
    if (rand() < 0.043) disc(a, y - h, rand() * 2 + 1, '#e4ad85');
  }
}
function masonry(o) {
  const x = o.x - o.w / 2,
    y = topOf(o),
    w = o.w,
    h = o.h;
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  rect(x, y, w, h, '#0a0c19');
  for (let j = 0; j < Math.min(25, h / 24); j++) {
    for (let u = x - (j % 2) * 26; u < x + w; u += 54) {
      const v = y + 9 + j * 24;
      rect(u, v, 52, 22, ['#232137', '#1b1b2f', '#26243b', '#1e1e32'][Math.floor(rand() * 4)]);
      rect(u + 2, v, 50, 2, '#37344b');
      for (let k = 0; k < 8; k++) rect(u + rand() * 45, v + rand() * 20, rand() * 6, 1, '#141529');
    }
  }
  rect(x, y + 8, w, h, wash(y + 8, 137, '#0709172e', '#0b0c1ae8'));
  for (let u = x; u < x + w; u += 43) {
    rect(u, y, 42, 10, '#706788');
    rect(u, y, 42, 3, '#ebc4aa');
    rect(u, y + 4, 42, 2, '#948199');
  }
  rect(x, y + 11, w, 4, '#0a0b1b');
  if (h > 60)
    for (const u of [x + 10, x + w - 10]) {
      rect(u - 7, y + 16, 14, h, '#0d1020');
      rect(u - 6, y + 18, 3, h, '#29283c');
      rect(u - 9, y + 19, 18, 8, '#39354a');
    }
  c.restore();
  if (h > 50) {
    for (let j = 0; j < w / 90; j++) ivy(x + rand() * w, y + 7, rand() * 74);
    grass(x, y, w * 0.19);
    grass(x + w * 0.78, y, w * 0.22);
  }
}
function lamp(x, y) {
  line(ink, 5, x, y, x, y - 86);
  rect(x - 9, y - 8, 18, 8, ink);
  rect(x - 6, y - 19, 12, 16, ink);
  glow(x, y - 86, 69, '#ff85388c');
  rect(x - 10, y - 99, 20, 28, ink);
  rect(x - 7, y - 96, 14, 21, '#ffd57d');
  rect(x - 1, y - 96, 2, 21, '#9b5434');
  poly(ink, x - 16, y - 98, x, y - 113, x + 16, y - 98);
  gem(x, y - 113, 3, 10, ink);
  glow(x, y - 84, 22, '#fff18aa3');
}
function foreground(r, id) {
  if (id === 0) {
    for (const [x, y, w] of [
      [0, 386, 244],
      [786, 414, 98],
      [916, 510, 236],
    ]) {
      for (let a = x; a < x + w; a += 16) {
        rect(a, y - 54, 3, 54, ink);
        gem(a + 1, y - 53, 4, 9, ink);
      }
      rect(x, y - 37, w, 4, ink);
      rect(x, y - 13, w, 3, ink);
    }
    lamp(49, 386);
    lamp(827, 414);
  }
  for (const s of r.walls) if (s.kind === 'stone') masonry(s);
  for (const s of r.spikes) {
    const x = s.x - s.w / 2,
      y = topOf(s);
    rect(x, y + 24, s.w, 120, '#210f25');
    glow(s.x, y + 24, 80, '#eb36387a');
    let n = Math.round(s.w / 16),
      w = s.w / n;
    for (let j = 0; j < n; j++) {
      const u = x + j * w;
      poly('#96334b', u, y + 35, u + w / 2, y, u + w, y + 35);
      poly('#ff8579', u, y + 32, u + w / 2, y, u + w / 2, y + 26);
      gem(u + w / 2, y + 5, 1.8, 6, '#ffdfae');
    }
  }
  if (id !== 0) {
    lamp(29, id === 1 ? 385 : 510);
    lamp(1123, id === 8 || id === 9 ? 316 : 510);
  }
  for (let j = 0; j < 25; j++) ivy(rand() > 0.5 ? rand() * 102 : W - rand() * 108, 0, 42 + rand() * 131);
  rect(0, 550, W, 98, wash(550, 98, '#090a1600', '#080916'));
}

// Room landmarks sit on the parallax layer, behind all interactive objects.
function dressing(id) {
  if (id === 1) {
    for (const x of [342, 725, 996]) {
      line(ink, 3, x, 0, x, 169);
      for (let j = 0; j < 20; j++) disc(x, 5 + 8 * j, 4, '#78536b', 1.8);
      glow(x, 186, 101, '#ffa653a8');
      poly(ink, x - 27, 166, x, 147, x + 27, 166);
      rect(x - 18, 166, 36, 46, ink);
      rect(x - 13, 166, 26, 41, '#ffc471');
      rect(x - 2, 166, 4, 43, ink);
      gem(x, 218, 6, 12, ink);
    }
  }
  if (id === 2) {
    for (const x of [263, 500, 745]) {
      local(x, 73, 1.52, () => banner(0, 0, '#812f50'));
      const y = 188;
      glow(x, y, 60, '#ffb53765');
      poly(
        '#f7b962',
        x - 24,
        y - 18,
        x - 10,
        y - 7,
        x,
        y - 25,
        x + 10,
        y - 7,
        x + 24,
        y - 18,
        x + 16,
        y + 11,
        x - 16,
        y + 11,
      );
    }
  }
  if (id === 3) {
    rect(0, 0, W, 510, '#38142940');
    for (const x of [174, 980]) {
      line(ink, 5, x - 33, 0, x - 33, 199, x + 33, 199, x + 33, 0);
      rect(x - 54, 154, 108, 76, '#573144');
      rect(x - 49, 159, 98, 66, '#c69992');
      rect(x - 25, 178, 50, 45, '#67303c');
      rect(x - 20, 183, 40, 40, '#b68680');
      for (let j = -3; j <= 3; j++) {
        line('#efdccd', 1.5, x + j * 9, 217, x + j * 6, 258);
        if (j < 3) line('#dbbcad', 1, x + j * 9, 217, x + (j + 1) * 6, 258);
      }
      rect(x - 31, 214, 62, 7, '#ad3a32');
    }
    for (const x of [610, 745]) {
      line('#171329', 6, x, 0, x, 245);
      disc(x, 266, 25, ink, 8);
      disc(x, 266, 24, '#c2946c', 4);
    }
  }
  if (id === 4) {
    rect(0, 0, W, 510, '#1116344a');
    for (const x of [50, 856]) {
      rect(x, 385, 230, 123, '#311d31');
      rect(x - 5, 381, 240, 10, '#674450');
      for (let j = 0; j < 3; j++) {
        const u = x + 6 + 74 * j;
        for (let i = 0; i < 5; i++) {
          rect(u, 398 + i * 22, 70, 19, '#583849');
          rect(u + 21, 403 + i * 22, 29, 6, '#bf9e83');
        }
        const height = 5 + rand() * 22;
        for (let n = 0; n < height; n++) {
          const v = u + rand() * 10;
          rect(v, 378 - 3 * n, 57, 2, n % 2 ? '#a88172' : '#f1c79b');
        }
      }
    }
  }
  if (id === 5 || id === 9) {
    rect(-22, 0, W + 44, 510, id === 5 ? '#150d22aa' : '#09252d9c');
    for (const x of [220, 930]) {
      glow(x, 345, 240, '#e0844044');
      lamp(x, 415);
    }
  }
  if (id === 6) {
    for (let i = 0; i < 18; i++) tree(rand() * 1190, 522, 90 + rand() * 122, '#10252d');
    for (let i = 0; i < 4; i++) {
      const x = 75 + i * 325;
      line(ink, 3, x, 87, x + 70, 115, x + 163, 126, x + 243, 115, x + 325, 87);
      for (let j = 1; j <= 7; j++) {
        const a = x + j * 40,
          b = 89 + 38 * Math.sin((j * Math.PI) / 8);
        disc(a, b, 4, '#ffcc7b');
        glow(a, b, 22, '#ffbd624f');
      }
    }
  }
  if (id === 7) {
    rect(-22, 0, W + 44, 510, '#0e122d70');
    local(485, 209, 1, () => {
      disc(0, 0, 114, '#1d122770');
      disc(0, 0, 105, '#cf9559', 2);
      disc(0, 0, 88, '#cf9559', 1);
      for (let i = 0; i < 48; i++) {
        c.rotate(Math.PI / 24);
        rect(-1, 89, 2, i % 4 ? 5 : 12, '#ffcc74');
      }
      for (let i = 0; i < 7; i++) {
        c.rotate((Math.PI * 2) / 7);
        gem(0, 57, 8, 24, '#e7a969');
      }
      disc(0, 0, 23, '#c99559', 4);
    });
  }
  if (id === 8) {
    for (let i = 0; i < 7; i++) {
      const x = 190 + i * 118;
      line('#201528', 3, x, 94, x, 160 + (i % 2) * 34);
      gem(x, 169 + (i % 2) * 34, 8, 17, gold);
      glow(x, 169 + (i % 2) * 34, 56, '#ffa9569c');
    }
    glow(1007, 226, 256, '#ffa54e88');
  }
}
