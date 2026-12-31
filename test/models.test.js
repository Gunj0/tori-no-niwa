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

test('尾は体から生えて外に見え、頭ではなく尾として動く', () => {
  const SHORT = ['kaitsuburi', 'yanbarukuina', 'hikuidori', 'kiwi']; // 尾が短く、羽毛にかくれる鳥（ヒクイドリとキーウィは尾がない）
  for (const [id, build] of Object.entries(M.build)) {
    const m = build(), v = m.solid.v; let out = false, root = false, back = 0;
    for (let i = 0; i < v.length; i += 13) {
      if (v[i + 12] === 1) back = Math.min(back, v[i]);
      if (v[i + 12] !== -1 || (out && root)) continue;
      const d = m.sdf([v[i], v[i + 1], v[i + 2]]); out = out || d > 0.1; root = root || d < 0;
    }
    if (!SHORT.includes(id)) assert.ok(out && root, `${id} 外に見える ${out}・体から生えている ${root}`);
    assert.ok(back > -0.7, `${id} 頭といっしょに動く部品が、体の後ろにある x=${back.toFixed(2)}`);
  }
});
