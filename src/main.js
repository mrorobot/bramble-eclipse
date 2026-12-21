'use strict';
const $ = (q) => document.querySelector(q);
const canvas = $('canvas'),
  stage = $('main'),
  overlay = $('#overlay'),
  useButton = $('[data-act=use]');
c = canvas.getContext('2d', { alpha: false, desynchronized: true });
let touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
stage.classList.toggle('touch', touch);
let audio,
  sound = true;
function audioReady() {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
  } catch {}
}
function tone(hz, end, len, vol = 0.035, delay = 0) {
  if (!audio || !sound) return;
  const t = audio.currentTime + delay,
    osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(hz, t);
  osc.frequency.exponentialRampToValueAtTime(end, t + len);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(t);
  osc.stop(t + len);
}
function cue(e) {
  const sounds = {
    gear: [137, 351, 0.65, 0.1],
    jump: [301, 580, 0.17],
    open: [392, 784, 0.54],
    hurt: [216, 47, 0.42, 0.13],
    death: [290, 34, 0.83, 0.16],
    boom: [100, 21, 0.61, 0.23],
    stone: [130, 39, 0.32, 0.13],
    warn: [620, 477, 0.37, 0.075],
    coin: [995, 1490, 0.38],
    shoot: [920, 115, 0.19],
    cut: [213, 843, 0.12],
    note: [521, 803, 0.55],
    stamp: [228, 68, 0.22, 0.11],
    rush: [98, 154, 0.5, 0.1],
    fuse: [587, 320, 0.1],
  };
  if (sounds[e]) tone(...sounds[e]);
  if (e === 'won' || e === 'key') {
    [294, 440, 587, 740, 880, 1174].forEach((n, i) => tone(n, n, 1.15, 0.052, i * 0.14));
    if (e === 'won' && game.first === 0)
      try {
        localStorage.setItem('bramble.eclipse.complete', '1');
      } catch {}
  }
}
function matchViewport() {
  const pixels = stage.clientWidth * (devicePixelRatio || 1);
  resizeScene(pixels > 1500 ? 1.5 : pixels > 1060 ? 1 : 0.875);
}
matchViewport();
addEventListener('resize', matchViewport);
const game = new Stage(
  cue,
  document.body.dataset.start === 'library' || location.hash === '#library' ? 5 : 0,
);
const pressed = new Map(),
  edges = new Set();
function press(id, k) {
  audioReady();
  pressed.set(id, k);
  edges.add(k);
}
function release(id) {
  pressed.delete(id);
}
function clearControls() {
  pressed.clear();
  edges.clear();
  document.querySelectorAll('.pressed').forEach((el) => el.classList.remove('pressed'));
}
function input() {
  const down = Array.from(pressed.values());
  const i = {
    up: down.includes('up'),
    down: down.includes('down'),
    left: down.includes('left'),
    right: down.includes('right'),
    held: down.includes('jump'),
  };
  for (const k of edges) i[k] = true;
  edges.clear();
  return i;
}
const keys = {
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  Space: 'jump',
  KeyE: 'use',
  KeyB: 'bomb',
  KeyF: 'fire',
};
let fromMenu = false;
function mode(m) {
  game.mode = m;
  clearControls();
  menu();
  last = performance.now();
  acc = 0;
}
function toggle() {
  if (game.mode === 'won') return;
  mode(game.mode === 'play' ? 'pause' : game.mode === 'note' && fromMenu ? 'pause' : 'play');
}
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.code in keys || e.code === 'Escape') e.preventDefault();
  if (e.repeat) return;
  if (game.mode === 'exam' && ['1', '2', '3'].includes(e.key)) {
    game.answer(Number(e.key) - 1);
    mode(game.mode);
    return;
  }
  if (e.code === 'Escape' || (game.mode === 'note' && ['KeyE', 'Space', 'Enter'].includes(e.code)))
    return toggle();
  if (game.mode !== 'play') return;
  if (keys[e.code]) press(e.code, keys[e.code]);
  if (e.code === 'KeyR') game.resetPuzzle();
});
addEventListener('keyup', (e) => release(e.code));
addEventListener('blur', () => {
  clearControls();
  if (game.mode === 'play' && game.elapsed > 1) mode('pause');
});
addEventListener('visibilitychange', () => {
  if (document.hidden && game.mode === 'play') mode('pause');
});
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') {
    touch = true;
    stage.classList.add('touch');
  }
});
for (const el of document.querySelectorAll('[data-act]')) {
  el.onpointerdown = (e) => {
    if (game.mode !== 'play') return;
    el.setPointerCapture(e.pointerId);
    press(e.pointerId, el.dataset.act);
    el.classList.add('pressed');
  };
  el.onlostpointercapture =
    el.onpointercancel =
    el.onpointerup =
      (e) => {
        release(e.pointerId);
        el.classList.remove('pressed');
      };
}
$('#pause').onclick = () => {
  audioReady();
  toggle();
};
function classification(g) {
  if (g.notes.length === 3) return 'The Independent Thinker';
  if (g.stats.coins || g.stats.lures > 2) return 'The Opportunist';
  if (g.shot && g.bombs === 3) return 'The Silent Strategist';
  if (g.hearts === 3) return 'The Calculated Rebel';
  return g.stats.rests ? 'The Persistent Scholar' : 'The Resourceful Rebel';
}
function timeOf(seconds) {
  return Math.floor(seconds / 60) + 'm ' + String(Math.floor(seconds % 60)).padStart(2, '0') + 's';
}
function menu() {
  const g = game;
  const button = (k, label, cls = '') =>
    '<button data-menu="' + k + '" class="' + cls + '">' + label + '</button>';
  overlay.hidden = g.mode === 'play';
  $('#pause').hidden = $('#pad').hidden = !overlay.hidden;
  if (overlay.hidden) {
    overlay.innerHTML = '';
    return;
  }
  if (g.mode === 'exam') {
    overlay.innerHTML = examMarkup(g, button);
    return;
  }
  if (g.mode === 'pause') {
    const list = g.notes.map((i) => button('n' + i, 'Note ' + (i + 1))).join('');
    overlay.innerHTML =
      '<h2>Bramble • Age 17</h2><h1>Eclipse</h1><p>' +
      g.r.name +
      ' &nbsp; ✦ &nbsp; ' +
      timeOf(g.elapsed) +
      '</p>' +
      '<small>W / S or ↑ / ↓ &nbsp; Climb &nbsp; · &nbsp; ↑ + B &nbsp; High throw &nbsp; · &nbsp; ↓ + B &nbsp; Place<br>A / D or arrows &nbsp; Move &nbsp; · &nbsp; Space &nbsp; Jump higher by holding &nbsp; · &nbsp; E &nbsp; Interact<br>B &nbsp; Throw bomb &nbsp; · &nbsp; F &nbsp; Fire once &nbsp; · &nbsp; Esc &nbsp; Pause &nbsp; · &nbsp; R &nbsp; Reset puzzle</small>' +
      '<p>Descend to the examination. Take the key to graduation.<br>Three lost hearts restart the run.</p>' +
      '<div>Margin Notes &nbsp; ' +
      g.notes.length +
      ' / 3 &nbsp; ' +
      list +
      '</div><div>' +
      button('resume', 'Resume', 'primary') +
      ([2, 3, 4, 5, 6, 7].includes(g.id) ? button('reset', 'Reset puzzle') : '') +
      button('sound', sound ? 'Sound on' : 'Sound off') +
      button('restart', 'Start over') +
      button('switch', g.first === 5 ? 'Full stage' : 'Library demo') +
      '</div>';
  } else if (g.mode === 'note') {
    overlay.innerHTML =
      '<h2>Margin Note &nbsp; ' +
      (g.page + 1) +
      ' / 3</h2><blockquote>“' +
      notes[g.page] +
      '”</blockquote>' +
      button('resume', fromMenu ? 'Back' : 'Continue', 'primary');
  } else if (g.mode === 'restart') {
    overlay.innerHTML =
      '<h1>Restart this run?</h1><p>This will clear your current run.</p><div>' +
      button('cancel', 'Cancel') +
      button('yes', 'Start over', 'primary') +
      '</div>';
  } else if (g.mode === 'won') {
    overlay.innerHTML =
      '<h2>✦ &nbsp; ' +
      (g.first === 5 ? 'Library run' : 'Eclipse') +
      ' completed &nbsp; ✦</h2><h1>AI PROMPT ARCHITECT</h1><small>Graduation reward preview</small>' +
      '<p><b>' +
      classification(g) +
      '</b></p><p>' +
      timeOf(g.elapsed) +
      ' &nbsp; · &nbsp; ' +
      g.deaths +
      ' deaths &nbsp; · &nbsp; ' +
      g.notes.length +
      ' / 3 notes<br>' +
      (3 - g.bombs) +
      ' bombs used &nbsp; · &nbsp; Golden bullet ' +
      (g.shot ? 'kept' : 'spent') +
      '</p>' +
      button('again', 'Play again', 'primary');
  }
}
overlay.onclick = (e) => {
  const k = e.target.dataset.menu;
  if (!k) return;
  if (k.startsWith('answer')) {
    game.answer(+k.slice(-1));
    mode(game.mode);
  } else if (k === 'leave') mode('play');
  else if (k === 'resume') toggle();
  else if (k === 'sound') {
    sound = !sound;
    menu();
  } else if (k === 'reset') {
    game.resetPuzzle();
    mode('play');
  } else if (k === 'switch') {
    game.first = game.first === 5 ? 0 : 5;
    game.deaths = 0;
    game.start();
    mode('play');
  } else if (k === 'restart') mode('restart');
  else if (k === 'cancel') mode('pause');
  else if (k === 'yes' || k === 'again') {
    game.deaths = 0;
    game.start();
    mode('play');
  } else if (k[0] === 'n') {
    game.page = Number(k[1]);
    fromMenu = true;
    mode('note');
  }
};
let last = performance.now(),
  acc = 0;
function frame(now) {
  acc += Math.max(0, Math.min(0.1, (now - last) / 1000));
  last = now;
  if (game.mode === 'play') {
    while (acc >= DT && game.mode === 'play') {
      game.tick(input());
      acc -= DT;
    }
    render(game, game.elapsed, touch);
    useButton.hidden = !game.context();
    if (game.mode !== 'play') {
      fromMenu = false;
      clearControls();
      menu();
    }
  } else acc = 0;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
