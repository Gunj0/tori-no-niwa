const test = require('node:test'), assert = require('node:assert');
const C = require('../core.js');

test('最初のたまごがかえり、木の実が集まる', () => {
  const s = C.newState(0); assert.equal(C.hatch(s, 0), null);
  C.advance(s, 5000); const r = C.hatch(s, 0); assert.ok(r.isNew && r.joined);
  C.advance(s, 15000); assert.ok(s.nuts >= 10);
});
test('留守の上限と、時計が戻ったとき', () => {
  const s = C.newState(0); s.birds.suzume = { lv: 1 }; s.dex.suzume = 1;
  assert.equal(C.advance(s, 100 * 3600e3).gained, 4 * 3600);
  assert.equal(C.advance(s, 0).gained, 0);
});
test('あるだけごはんは持っている木の実を超えない', () => {
  for (const nuts of [10, 21.7, 22, 999, 1e6, 1e15]) {
    const s = C.newState(0); s.birds.suzume = { lv: 1 }; s.nuts = nuts;
    assert.ok(C.feed(s, 'suzume', 'max')); assert.ok(s.nuts >= 0);
    assert.ok(!C.feed(s, 'suzume', 1), 'まだ買えた ' + nuts);
  }
});
test('確率の合計は1。でんせつは16種そろってから', () => {
  const s = C.newState(0); assert.equal(C.oddsOf(s, 'niji')[4], 0);
  C.SPECIES.forEach((x) => { if (x.r < 4) s.dex[x.id] = 1; });
  assert.ok(C.oddsOf(s, 'niji')[4] > 0);
  C.EGGS.forEach((e) => assert.ok(Math.abs(C.oddsOf(s, e.id).reduce((a, b) => a + b) - 1) < 1e-9));
  s.nests = [{ egg: 'niji', left: 0, total: 1 }]; assert.equal(C.hatch(s, 0, () => 0.999999).id, 'houou');
});
test('わたりで残るもの・戻るもの', () => {
  const s = C.newState(0); s.runEarned = 27e6; s.dex.toki = 3; s.birds.toki = { lv: 9 }; s.fac.feeder = 4;
  assert.equal(C.migrate(s, 1), 3); assert.equal(s.feathers, 3); assert.equal(s.dex.toki, 3);
  assert.deepEqual(s.birds, {}); assert.equal(C.facLv(s, 'feeder'), 0); assert.equal(C.migrate(s, 2), 0);
});
test('壊れた保存データを受けつけない・直す', () => {
  assert.equal(C.sanitize(null, 0), null); assert.equal(C.sanitize({ v: 9 }, 0), null);
  const s = C.sanitize({ v: 1, nuts: 'x', birds: { '<b>': { lv: 3 }, toki: { lv: -5 } }, nests: [{ egg: 'constructor' }, null], fac: { nest: 99 } }, 0);
  assert.equal(s.nuts, 0); assert.deepEqual(Object.keys(s.birds), ['toki']); assert.equal(s.birds.toki.lv, 1); assert.equal(s.nests.length, 0); assert.equal(s.fac.nest, 2);
  const t = C.newState(5); assert.deepEqual(C.sanitize(JSON.parse(JSON.stringify(t)), 9).nests, t.nests);
});
test('数の表示', () => {
  assert.equal(C.fmt(9999), '9999'); assert.equal(C.fmt(10000), '1.00万'); assert.equal(C.fmt(123456789), '1.23億');
  assert.equal(C.fmt(1e8), '1.00億'); assert.equal(C.fmtTime(3700), '1時間1分');
});
