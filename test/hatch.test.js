const test = require('node:test'), assert = require('node:assert');
const H = require('../js/hatch.js'), C = require('../js/core.js');

test('うまれる場面は、レア度が高いほど長く、光の色も多い', () => {
  assert.equal(H.LIGHT.length, C.RARITY.length); assert.equal(new Set(H.LIGHT).size, C.RARITY.length);
  const p = C.RARITY.map((_, r) => H.plan(r));
  p.forEach((x, r) => { assert.equal(x.beats.length, r + 1); assert.ok(x.beats[r] < x.open && x.open <= x.show); if (r) assert.ok(x.show > p[r - 1].show); });
  assert.ok(p[0].show <= 1000, 'なじみは待たせない'); assert.ok(p[4].show < 7000);
});
