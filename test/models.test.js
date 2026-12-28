const test = require('node:test'), assert = require('node:assert');
const M = require('../js/species.js'), C = require('../js/core.js');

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

test('尾のとても短い鳥のほかは、尾羽が体の外に見えている', () => {
  for (const [id, build] of Object.entries(M.build)) {
    if (['kaitsuburi', 'yanbarukuina'].includes(id)) continue; // 尾が短く、羽毛にかくれる鳥
    const m = build(), v = m.solid.v; let out = 0;
    for (let i = 0; i < v.length; i += 13) if (v[i + 12] === -1 && m.sdf([v[i], v[i + 1], v[i + 2]]) > 0.1) out++;
    assert.ok(out > 0, id);
  }
});
