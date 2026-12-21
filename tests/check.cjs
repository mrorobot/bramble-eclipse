// Run from the project directory with node tests/check.cjs. No packages required.
const fs = require('node:fs'),
  vm = require('node:vm');
const assert = require('node:assert/strict');
const context = vm.createContext({ assert, console });
for (const f of [
  'src/world.js',
  'src/rooms.js',
  'src/devices.js',
  'src/actors.js',
  'src/clockwork.js',
  'src/exam.js',
  'tests/route.js',
  'tests/checks.js',
]) {
  vm.runInContext(fs.readFileSync(f, 'utf8'), context, { filename: f });
}
