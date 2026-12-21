'use strict';
let density = 1;
function resizeScene(scale) {
  density = scale;
  canvas.width = Math.round(W * density);
  canvas.height = Math.round(H * density);
  scene = null;
}
function cache(draw, pad = 0, height = H) {
  const layer = document.createElement('canvas');
  layer.width = (W + pad * 2) * density;
  layer.height = height * density;
  const old = c;
  c = layer.getContext('2d', { desynchronized: true });
  c.scale(density, density);
  c.translate(pad, 0);
  draw();
  c = old;
  return layer;
}
let scene;
function render(g, t, touch) {
  const { r, p, id } = g;
  c.setTransform(density, 0, 0, density, 0, 0);
  if (id === 5) drawLibrary(g, t);
  else {
    if (scene?.r !== r) {
      seed = 237 + id;
      scene = { r, sky: cache(() => sky(id), 24), floor: cache(() => foreground(r, id)) };
    }
    c.drawImage(scene.sky, Math.round(-24 + 16 * (1 - (2 * p.x) / W)), 0, W + 48, H);
    if ([0, 6, 8].includes(id))
      for (let i = 0; i < 8; i++) {
        const x = ((t * 19 + i * 21 + 317) % 1330) - 94,
          y = 186 - i * 6 + Math.sin(i + t) * 10;
        const h = 3 + Math.sin(t * 5 + i) * 4;
        line('#1f142c', 1.8, x - 8, y - h, x - 3, y - h * 0.85, x, y, x + 4, y - h, x + 8, y - h - 1);
      }
    c.drawImage(scene.floor, 0, 0, W, H);
    for (const a of r.actors) {
      if (a.kind === 'clerk') {
        rect(r.zone[0], 501, r.zone[1] - r.zone[0], 7, '#ff424a8a');
        if (a.wait <= 0 && !a.stun) {
          const [l, h] = vision(a, r),
            u = a.x + a.face * 7;
          poly('#ff343559', u, 464, l, 412, h, 412, h, 510, l, 510);
          rect(l, 412, h - l, 98, '#ff30352e');
          line('#ff675d', 2, l, 412, l, 509, h, 509, h, 412);
          line('#ff9777', 1, u, 464, a.face > 0 ? h : l, 412);
          if (a.target) rect(a.target.x - 21, 399, (42 * a.watch) / 0.58, 6, '#ff554b');
        }
      } else if (a.wind > 0) {
        rect(a.x, 462, a.face * 630, 48, '#ff352536');
        line('#ff7856', 2, a.x, 505, a.x + a.face * 600, 505);
      }
    }
    devices(g, t);
    for (const a of r.actors) person(a, t);
  }
  zed(p, t);
  for (let j = 0; j < 57; j++) {
    const x = (j * 279.47 + t * (5 + (j % 6))) % W,
      y = (778 + j * 173.6 - ((t * (7 + (j % 7))) % 611)) % 611;
    c.globalAlpha = 0.5 + 0.4 * Math.sin(j + t * 2);
    gem(x, y, 1 + (j % 2), 1.8 + (j % 3), '#ffdb8d');
  }
  c.globalAlpha = 1;
  for (const f of g.fx) {
    if (f.ring) {
      disc(f.x, f.y, (f.radius || 98) * (1 - f.t), '#ffb75a66', 6);
      glow(f.x, f.y, 114, '#ff9b37c9');
    } else rect(f.x, f.y, 5, 4, f.color);
  }
  const prompt = g.context();
  if (prompt) tag((touch ? '' : 'E   ') + prompt.action, p.x, p.y - p.h - 23, gold);
  if (g.hit) {
    c.globalAlpha = g.hit;
    rect(0, 0, W, H, '#ef123c');
    c.globalAlpha = 1;
  }
  if (g.fade) {
    c.globalAlpha = g.fade * 2;
    rect(0, 0, W, H, ink);
    c.globalAlpha = 1;
  }
  const status = g.hearts + ':' + g.shot + ':' + g.bombs + ':' + g.key;
  if (scene.status !== status) {
    scene.hud = cache(() => hud(g), 0, 100);
    scene.status = status;
  }
  if (id === 5) {
    const q = pendulumPoint(r.pendulum, r.time);
    const alpha = (q.x < 430 ? 1 : clamp((q.y - 53) / 41, 0, 1)) * clamp((p.y - p.h - 19) / 49, 0.04, 1);
    c.drawImage(scene.hud, 0, 0, 320 * density, 100 * density, 0, 0, 320, 100);
    c.globalAlpha = alpha;
    c.drawImage(scene.hud, 320 * density, 0, 832 * density, 100 * density, 320, 0, 832, 100);
    c.globalAlpha = 1;
  } else c.drawImage(scene.hud, 0, 0, W, 100);
  if (g.msg || (id === 0 && !touch)) footer(g, touch);
}
function hud(g) {
  rect(0, 0, W, 100, wash(0, 100, '#080818de', '#09081900'));
  for (let i = 0; i < 3; i++) {
    const x = 41 + i * 34,
      y = 39;
    c.beginPath();
    c.moveTo(x, y + 11);
    c.bezierCurveTo(x - 3, y + 7, x - 16, y - 2, x - 11, y - 9);
    c.bezierCurveTo(x - 8, y - 14, x - 2, y - 13, x, y - 8);
    c.bezierCurveTo(x + 2, y - 13, x + 8, y - 14, x + 11, y - 9);
    c.bezierCurveTo(x + 16, y - 2, x + 3, y + 7, x, y + 11);
    fill(i < g.hearts ? wash(y - 12, 23, '#f91c40', '#ff3555', '#be1030') : '#100c1e');
    c.fill();
    c.strokeStyle = i < g.hearts ? '#f32845' : brass;
    c.lineWidth = 0.85;
    c.stroke();
    if (i < g.hearts) oval(x - 6, y - 7, 2.4, 1.35, '#ffd9ca', -0.59);
  }
  rect(139, 24, 1, 29, '#c59877');
  bombIcon(164, 40);
  textAt(g.bombs, 190, 40, 23, ivory, 'Georgia', 'center', 'bold');
  c.globalAlpha = g.shot ? 1 : 0.4;
  bulletIcon(221, 39);
  textAt(g.shot, 244, 40, 23, ivory, 'Georgia', 'center', 'bold');
  c.globalAlpha = 1;
  if (g.key) keyIcon(289, 41);
  c.shadowColor = '#080819';
  c.shadowBlur = 6;
  const floor = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', '✦'][g.id];
  textAt('E C L I P S E     •     ' + floor, 576, 17, 13, gold, 'Georgia', 'center', 'bold');
  textAt(g.r.name, 576, 39, 22, '#fff2dc');
  const width = c.measureText(g.r.name).width / 2 + 21;
  for (let d of [-1, 1]) {
    gem(576 + d * width, 39, 4, 5, gold);
    line('#d6aa73', 1, 576 + d * (width + 6), 39, 576 + d * (width + 49), 39);
  }
  c.shadowBlur = 0;
}
function footer(g, touch) {
  if (g.msg) {
    const y = touch ? 118 : 589;
    round(193, y - 35, 766, 71, 7, '#0d0a1ce8');
    textAt(g.msg.who, 576, y - 13, 18, gold, 'Georgia', 'center', 'bold');
    textAt(g.msg.line, 576, y + 14, 21, ivory);
  } else if (g.id === 0 && !touch) {
    if (scene.keys) {
      c.drawImage(scene.keys, 0, 574, W, 74);
      return;
    }
    scene.keys = cache(
      () => {
        c.translate(0, -574);
        const labels = [
          ['A  D', 'Move'],
          ['Space', 'Jump'],
          ['B', 'Bomb'],
          ['F', 'Shoot'],
          ['E', 'Use'],
          ['Esc', 'Pause'],
        ];
        let x = 233;
        for (const [key, name] of labels) {
          const w = key.length > 1 ? key.length * 9 + 20 : 29;
          round(x, 588, w, 29, 5, '#514259');
          round(x + 1, 589, w - 2, 26, 4, '#201e32');
          textAt(key, x + w / 2, 602, 16, ivory, 'Trebuchet MS', 'center', 'bold');
          textAt(name, x + w + 9, 602, 17, '#e1cfbf', 'Trebuchet MS', 'left');
          x += w + name.length * 9 + 36;
        }
      },
      0,
      74,
    );
    c.drawImage(scene.keys, 0, 574, W, 74);
  }
}
