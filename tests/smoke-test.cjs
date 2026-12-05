'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

assert.match(html, /<!doctype html>/i, 'HTML5 doctype is missing');
assert.match(html, /<html\\b[^>]*lang=["']fa["'][^>]*dir=["']rtl["']/i, 'Persian RTL document metadata is missing');
assert.match(html, /<canvas\\b[^>]*id=["']game["']/i, 'Main game canvas is missing');

const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
assert.deepEqual(duplicateIds, [], 'Duplicate HTML ids found: ' + duplicateIds.join(', '));

const requiredIds = [
  'game',
  'timeStat',
  'bestStat',
  'meterfill',
  'distanceLabel',
  'startOverlay',
  'endOverlay',
  'startBtn',
  'pauseBtn',
  'soundBtn',
  'leftBtn',
  'rightBtn',
  'jumpBtn',
  'againBtn',
  'backBtn'
];
for (const id of requiredIds) {
  assert.ok(ids.includes(id), 'Required game element is missing: #' + id);
}

const modeValues = [...html.matchAll(/\\bdata-mode=["']([^"']+)["']/g)].map((match) => match[1]);
assert.ok(modeValues.includes('buttons'), 'Button control mode is missing');
assert.ok(modeValues.includes('swipe'), 'Touch/swipe control mode is missing');

const inlineScripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)]
  .filter((match) => !/\\bsrc\\s*=/.test(match[1]))
  .map((match) => match[2])
  .filter((code) => code.trim().length > 0);

assert.ok(inlineScripts.length > 0, 'No inline application script found');
inlineScripts.forEach((code, index) => {
  new vm.Script(code, { filename: 'index.html:inline-script-' + (index + 1) });
});

const behaviorContracts = [
  ['startGame', /function\\s+startGame\\s*\\(/],
  ['pauseGame', /function\\s+pauseGame\\s*\\(/],
  ['finishGame', /function\\s+finishGame\\s*\\(/],
  ['update loop', /function\\s+update\\s*\\(/],
  ['scene renderer', /function\\s+drawScene\\s*\\(/],
  ['obstacle collision', /function\\s+obstacleHitsPlayer\\s*\\(/],
  ['jump action', /function\\s+startJump\\s*\\(/]
];
for (const [label, pattern] of behaviorContracts) {
  assert.match(html, pattern, 'Core gameplay contract is missing: ' + label);
}

for (const [label, pattern] of [
  ['animation frame loop', /requestAnimationFrame\\(frame\\)/],
  ['pointer/touch input', /addEventListener\\(['"]pointerdown['"]/],
  ['keyboard input', /addEventListener\\(['"]keydown['"]/],
  ['keyboard release', /addEventListener\\(['"]keyup['"]/],
  ['visibility pause handling', /visibilitychange/]
]) {
  assert.match(html, pattern, 'Input/render contract is missing: ' + label);
}

console.log('PASS: HTML5 Persian RTL shell and unique element IDs');
console.log('PASS: required canvas, menu, score, pause and movement controls');
console.log('PASS: button and touch/swipe control modes');
console.log('PASS: ' + inlineScripts.length + ' inline JavaScript block(s) parse successfully');
console.log('PASS: gameplay, collision, jump, animation and input contracts');
