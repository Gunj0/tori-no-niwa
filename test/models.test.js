const test = require('node:test'), assert = require('node:assert');
const M = require('../species.js'), C = require('../core.js');

test('3Dの鳥が正しい形で作れる', () => {
  assert.deepEqual(Object.keys(M.build).sort(), C.SPECIES.map((s) => s.id).sort());
  for (const [id, build] of Object.entries(M.build)) {
    assert.ok(C.BY_ID[id], id); const m = build(), s = M.skin(m.sdf, ...m.box, m.cell);
    assert.ok(s.pts.length > 1000 && s.pts.length < 65536 && m.solid.v.length / 13 < 65536, '頂点の数 ' + s.pts.length);
    assert.ok(s.tri.every((i) => i >= 0), '箱から体がはみ出していない');
    assert.ok(![...m.solid.v, ...s.pts.flat()].some(Number.isNaN));
    for (const p of s.pts) assert.ok(m.length(p) >= 0 && Math.abs(m.sdf(p)) < 0.01);
  }
});
