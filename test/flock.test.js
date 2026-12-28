const test = require('node:test'), assert = require('node:assert');
const F = require('../js/flock.js'), C = require('../js/core.js');

test('すべての鳥に行き先がある', () => {
  for (const s of C.SPECIES) { const p = F.pick(s.id, 13, []); assert.ok(p && F.HABITAT[s.id].includes(p.zone), s.id); }
});
test('ほかの鳥でいっぱいの場所は選ばない', () => {
  const others = [80, 180, 280, 380, 480, 580].map((x) => ({ x, y: 360, w: 13 }));
  assert.equal(F.pick('kawasemi', 13, others), null);
  for (let i = 0; i < 200; i++) assert.equal(F.pick('mejiro', 12, others).zone, 'up');
});
test('移動のしかた', () => {
  assert.equal(F.moveKind({ zone: 'back', x: 100, y: 490 }, { zone: 'back', x: 200, y: 490 }), 'walk');
  assert.equal(F.moveKind({ zone: 'up', x: 100, y: 196 }, { zone: 'low', x: 100, y: 345 }), 'fly');
  assert.equal(F.moveKind({ zone: 'pond', x: 100, y: 550 }, { zone: 'pond', x: 200, y: 550 }), 'swim');
});
test('行き先は、その鳥の場所の景色の中だけ', () => {
  const owner = {}; for (const s of C.SPECIES) for (const z of F.HABITAT[s.id]) { owner[z] ??= C.areaOf(s); assert.equal(owner[z], C.areaOf(s), `${s.id} ${z}`); }
});
