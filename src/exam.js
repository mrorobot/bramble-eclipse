'use strict';
// A seal sequence, then a short logic viva. Wrong answers do not consume supplies.
const seals = ['Crown', 'Fist', 'Stamp'];
const questions = [
  {
    q: 'Three students crossed a bridge. Z crossed before Bruno. Antinous crossed after Z. Exactly one person crossed between Bruno and Antinous. Who crossed second?',
    a: ['Z', 'Antinous', 'That account is impossible.'],
    correct: 2,
    why: 'Both other students must follow Z. Can they also have someone between them?',
  },
  {
    q: 'A door opens only if a weight is on the plate. A bell rests on it, yet the door is shut. Which conclusion is justified?',
    a: [
      'The bell must be too light.',
      'Another condition may be required.',
      'The door is certainly broken.',
    ],
    correct: 1,
    why: '“Only if” describes a necessary condition. Does it promise the door will open?',
  },
  {
    q: 'One of three desks holds a key. Exactly one inscription is true. A says “Here.” B says “Not in A.” C says “Not here.” Where is the key?',
    a: ['Desk C', 'Desk A', 'Desk B'],
    correct: 0,
    why: 'The first two inscriptions contradict each other. Consider what that forces the third to be.',
  },
];
Object.assign(Stage.prototype, {
  beginExam() {
    if (this.r.phase === 2) {
      this.say('Professor', 'Even a correct answer must survive contact with the world.', 4);
      return;
    }
    this.mode = 'exam';
    this.feedback = '';
    this.sequence ??= [];
    this.question ??= 0;
  },
  answer(k) {
    if (this.mode !== 'exam') return;
    const r = this.r;
    if (r.phase === 0) {
      this.sequence.push(k);
      if (this.sequence.length < 3) return;
      if (this.sequence.join() !== '0,2,1') {
        this.feedback = 'The first two met again in the courtyard. Look closely at who was detained.';
        this.sequence = [];
        this.event('warn');
        return;
      }
      this.sequence = [];
      this.feedback = '';
      r.phase = 1;
      this.event('coin');
      return;
    }
    const q = questions[this.question];
    if (k !== q.correct) {
      this.feedback = q.why;
      this.event('warn');
      return;
    }
    this.feedback = '';
    this.event('coin');
    if (++this.question < questions.length) return;
    r.phase = 2;
    r.walls = r.walls.filter((w) => w !== r.wall);
    this.mode = 'play';
    this.question = 0;
    this.say('Professor', 'Theory passed. Now show me.', 3);
    this.event('open');
  },
});
function examMarkup(g, button) {
  const first = g.r.phase === 0,
    q = questions[g.question];
  const options = first ? seals : q.a;
  return (
    '<h2>Examination &nbsp; • &nbsp; ' +
    (first ? 'I &nbsp; Observation' : 'II &nbsp; Logic &nbsp; ' + (g.question + 1) + ' / 3') +
    '</h2>' +
    '<p>' +
    (first
      ? 'Recall the courtyard. Choose the seal of the student detained, then the official who detained him, then the student who broke the gym wall.'
      : q.q) +
    '</p>' +
    (first
      ? '<p><b>' +
        [0, 1, 2].map((_, i) => seals[g.sequence[i]] || '◇').join(' &nbsp; · &nbsp; ') +
        '</b></p>'
      : '') +
    '<div class="answers">' +
    options.map((a, i) => button('answer' + i, i + 1 + ' &nbsp; ' + a)).join('') +
    '</div>' +
    '<small>' +
    (g.feedback || 'Choose an answer or press 1, 2 or 3.') +
    '</small>' +
    button('leave', 'Step away')
  );
}
