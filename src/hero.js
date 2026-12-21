'use strict';
// A pose is specified in local space at a standing height of 94 units.
// Two-link leg chains keep feet on the floor through compression and stride.
function limb(x, y, u, v, a, b, color, edge) {
  local(x, y, 1, () => {
    c.rotate(Math.atan2(v - y, u - x));
    const l = Math.hypot(u - x, v - y);
    poly(color, 0, -a, l, -b, l, b, 0, a);
    disc(0, 0, a, color);
    disc(l, 0, b, color);
    line(edge, 1, 0, -a + 0.8, l * 0.62, -b + 0.25, l, -b + 0.8);
    poly('#03041663', 0, a * 0.6, l, b * 0.48, l, b, 0, a);
  });
}
function zed(p, t) {
  const run = p.ground && (Math.abs(p.vx) > 8 || p.push),
    jump = !p.ground && !p.ladder;
  const step = p.stride * 0.77,
    pace = Math.sin(step),
    power = p.cast && !p.place ? Math.sin((p.cast * Math.PI) / 0.42) : 0,
    lean = run ? 9 : jump ? 6 : 1 + power * 10;
  const crouch =
    (p.land ? 8 * Math.sin((p.land / 0.13) * Math.PI) : 0) + (p.cast && p.place ? 14 : 0) + power * 5;
  const hip = -47 + crouch + (run ? Math.abs(pace) * 3 : 0),
    sway = run ? 0 : Math.sin(3 * t) * 0.7;
  const scale = p.h / 87;
  if (p.ground) oval(p.x, p.y, 21, 3, '#0805148a');
  local(
    p.x,
    p.y,
    scale,
    () => {
      if (p.inv > 0) c.globalAlpha = 0.66 + Math.cos(p.inv * 21) * 0.25;
      c.lineCap = c.lineJoin = 'round';
      for (let side of [-1, 1]) {
        const k = side * pace,
          lift = Math.max(0, Math.cos(step) * side);
        let ax = side * (9 + 14 * power),
          ay = -5;
        if (run) {
          ax = 26 * k - 3;
          ay = -7 - lift * 17 + 2 * Math.max(k, 0);
        }
        if (jump) {
          ax = side > 0 ? 14 : -22;
          ay = side > 0 ? (p.vy > 0 ? -11 : -22) : -13;
        }
        if (p.ladder) {
          ax = side * 8;
          ay = -12 + side * pace * 10;
        }
        const x = side * 3,
          y = hip,
          d = Math.min(44, Math.hypot(ax - x, ay - y)),
          h = Math.sqrt(22 * 22 - d * d * 0.25);
        const kx = (x + ax) * 0.5 + ((ay - y) * h) / d,
          ky = (y + ay) * 0.5 - ((ax - x) * h) / d;
        const shade = side > 0 ? '#202034' : '#0b0e1e',
          ed = side > 0 ? '#59506a' : '#3e3951';
        limb(x, y, kx, ky, 6.3, 4.6, shade, ed);
        limb(kx, ky, ax, ay, 4.6, 3.2, shade, ed);
        line('#080815', 1, kx - 4, ky - 2, kx + 1, ky + 1, kx - 4, ky + 2);
        local(ax, ay, 1, () => {
          c.rotate(run ? lift * 0.94 : jump && side < 0 ? 0.66 : 0);
          poly('#c4b8cb', -4, -2, 2, -3, 6, 0, 10, 1, 11, 4, -4, 4);
          poly('#fff7e6', -3, -3, 2, -3, 5, 0, 10, 1, 10, 2, -3, 2);
          line('#fffefa', 1.6, -4, 4, 10, 4);
          line('#957e94', 1, 2, -1, 5, 1);
        });
      }
      c.translate(0, hip + sway);
      c.rotate(p.inv > 1.37 ? -0.38 : p.ladder ? 0 : lean * 0.032);
      const extended = p.shoot || p.reach || p.push,
        cast = p.cast && !p.place;
      function sleeve(side) {
        const f = side * pace;
        let u = side * 9,
          v = -11,
          hand = side * 10,
          wy = 1;
        if (run || jump) {
          u = side * 2 + f * 16 - 4;
          v = -13;
          hand = 7 + f * 22;
          wy = -10 - Math.abs(f) * 7;
        }
        if (p.ladder) {
          u = side * 15;
          v = -26;
          hand = side * 10;
          wy = -35 + side * pace * 11;
        }
        if (extended || cast || (p.place && p.cast)) {
          if (side > 0) {
            u = 15;
            v = -24;
            hand = 32;
            wy = -26;
            if (cast) {
              wy = -34 + 5 * (1 - p.cast / 0.42) - power * 7;
              v = (wy - 23) / 2;
            }
            if (p.place && p.cast) {
              u = 9;
              v = -7;
              hand = 10;
              wy = 8;
            }
          } else {
            u = -17;
            v = -12;
            hand = -25;
            wy = -3;
          }
        }
        const col = side > 0 ? '#17192a' : '#0a0b19';
        limb(side * 4, -25, u, v, 5, 4, col, '#7c7188');
        limb(u, v, hand, wy, 4.3, 3, col, '#505572');
        line('#776478', 0.75, u - 2, v - 2, u + 1, v, u - 2, v + 2);
        oval(hand, wy, 3.3, 2.7, '#f1a173');
        line('#ffc38a', 1.35, hand, wy - 1, hand + (extended || cast ? 6 : 3), wy - 2);
        if (p.shoot && side > 0) {
          rect(hand, wy - 5, 13, 4, '#c99646');
          gem(hand + 15, wy - 4, 8, 4, ivory);
        }
      }
      sleeve(-1);
      // Shirt, leather tails, lapels and zip.
      poly('#0c0c19', -9, -29, 6, -29, 12, -5, 9, 3, -10, 3, -22, run || jump ? -4 : 4, -15, -12);
      poly('#858398', -4, -27, 6, -27, 10, -16, 8, -2, -4, -1);
      poly('#fff2dc', -2, -26, 6, -26, 9, -15, 7, -4, -1, -3, 4, -8, -2, -7, 4, -12);
      poly('#171932', -8, -29, 1, -29, -3, -5, -11, 0, -8, -18);
      line('#6b6b85', 1, -10, -27, -3, -30, -7, -22, -3, -17, -8, -5, -17, 0);
      line('#d0a599', 0.75, -1, -25, -4, -5);
      line('#413753', 1, -10, -18, -13, -9, -18, -6);
      sleeve(1);
      // Neck, ear, angular cheek and curls.
      local(3, -34, 1, () => {
        c.rotate(-lean * 0.031);
        poly('#b35c43', -5, -3, 2, -4, 3, 7, -4, 7);
        poly('#f5a570', -5, -7, 4, -8, 7, -5, 7, -2, 8.5, 0.4, 7, 0.8, 6, 4, 3, 4.6, -3, 1);
        poly('#ffca94', 1, -5, 6, -5, 7, -2, 5, 1, 2, 1);
        poly('#b96950', -2, 0, 6, 3, 4, 5, 0, 4);
        oval(-3, -1, 1.9, 2.5, '#dd885d');
        disc(-3, -1, 1, '#fcbd88');
        line('#241323', 1.15, 3, -3.3, 6, -3);
        disc(5, -1.7, 0.74, ink);
        line('#914537', 0.7, 5, 1.7, 6.9, 1.7);
        poly(
          '#080818',
          -6,
          1,
          -9,
          -6,
          -5,
          -12,
          4,
          -12,
          8,
          -8,
          6,
          -6,
          3,
          -8,
          1,
          -5,
          -2,
          -4,
          -2,
          -1,
          -4,
          -3,
          -5,
          1,
        );
        for (let j = 0; j < 7; j++) {
          const x = -7 + j * 2.15,
            y = -6 - 4 * Math.sin(j * 0.47);
          disc(x, y, 3, '#0b0a15');
          line(j > 3 ? '#87514c' : '#424158', 0.8, x - 2, y - 1, x, y - 2.6, x + 1, y - 2);
        }
        line('#100c19', 1.5, 4, -10, 8, -7, 6, -5);
        line('#db985d', 0.7, 7, -9, 8, -7);
      });
      // Two tapered ribbons. A delayed wave and filtered vertical velocity simulate drag.
      const wind = p.wind ?? 0;
      for (let tail = 0; tail < 2; tail++) {
        const pts = [],
          low = [];
        for (let i = 0; i <= 22; i++) {
          const u = i / 22,
            d = tail ? 45 : 61;
          const px = -3 - u * (d + (run ? 13 : 0));
          const py =
            -28 +
            u * (wind * 0.039 + (run ? 1 : 13) + tail * 8) +
            u * 5 * Math.sin(8 * u - 6 * t + tail * 2) +
            u * u * 3 * Math.cos(t * 3);
          pts.push(px, py);
          low.unshift(px, py + (tail ? 4 : 6) * (1 - u * 0.77));
        }
        path(pts.concat(low), tail ? '#99102c' : '#d51032');
        path(pts, tail ? '#de2341' : '#ff4a49', 1);
      }
      line('#87051c', 6, -6, -30, 3, -27, 10, -29);
      line('#ff2339', 3, -6, -31, 3, -29, 10, -30);
    },
    p.face,
  );
}
