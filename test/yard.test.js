const test = require('node:test'), assert = require('node:assert');
const C = require('../js/core.js'), LIST = require('../js/areas/index.js');

test('できごとは、置けるものとその場所の鳥だけで起こせる', () => {
  const used = new Set();
  for (const s of C.SCENES) {
    assert.ok(s.name && s.hint && s.text && s.time.length && s.items.length && s.items.length <= C.YARD_MAX, s.id);
    for (const t of s.time) assert.ok(C.DAY_NAME[t], s.id);
    for (const i of s.items) { assert.equal(C.ITEM_BY_ID[i].area, s.area); used.add(i); }
    for (const [id, path] of Object.entries(s.cast)) {
      assert.equal(C.areaOf(C.BY_ID[id]), s.area, s.id); used.add(id); assert.ok(!s.hint.includes(C.BY_ID[id].name), s.id + ' ヒントで答えを言わない');
      for (const [x, y, pose] of path) { assert.ok(x > 40 && x < 760 && y > 180 && y < 600, s.id); assert.ok(['peck', 'peer', 'splash', 'sing', 'sleep', 'glow', 'wing', 'still'].includes(pose), s.id); }
    }
  }
  LIST.forEach((a, i) => { if (a.yard) for (const id of [...Object.keys(a.yard.items), ...Object.keys(a.birds)]) assert.ok(used.has(id), id + ' の出番がある'); });
});
test('庭に置けるのは3つまで。条件がそろうとできごとが起こる', () => {
  const s = C.newState(0); s.own = ['kaki', 'mizu', 'doro', 'subako']; assert.equal(C.yardToggle(s, 'kuchiki'), 'buy'); for (const i of ['kaki', 'mizu', 'doro']) assert.equal(C.yardToggle(s, i), 'on');
  assert.equal(C.yardToggle(s, 'subako'), 'full'); assert.equal(C.yardToggle(s, 'doro'), 'off'); assert.equal(C.yardToggle(s, 'subako'), 'on');
  assert.deepEqual(C.sceneReady(s, 0, 'yu'), []); s.birds.mejiro = { lv: 1 }; assert.deepEqual(C.sceneReady(s, 0, 'yu'), []);
  s.birds.onaga = { lv: 1 }; assert.deepEqual(C.sceneReady(s, 0, 'yu').map((x) => x.id), ['kaki']); assert.deepEqual(C.sceneReady(s, 0, 'yoru'), []); assert.deepEqual(C.sceneReady(s, 1, 'yu'), []);
});
test('庭と帖を保存から読む。壊れた値は捨て、前のデータでも動く', () => {
  const s = C.sanitize({ v: 1, yard: ['kaki', 'kaki', 'constructor', 3, 'mizu', 'doro', 'subako'], scenes: { kaki: 2, nai: 1, toki: -3 } }, 0);
  assert.deepEqual(s.yard, ['kaki', 'mizu', 'doro']); assert.deepEqual(s.scenes, { kaki: 2 });
  const old = C.sanitize({ v: 1, yard: 'x' }, 0); assert.deepEqual([old.yard, old.scenes], [[], {}]);
});
test('庭に置くものは最初だけ買う。1つ買うと、つぎが高くなる', () => {
  const s = C.newState(0); assert.ok(!C.buyItem(s, 'kaki')); s.nuts = 1000; const c = C.itemCost(s, 'kaki'); assert.ok(C.buyItem(s, 'kaki')); assert.equal(s.nuts, 1000 - c); assert.ok(!C.buyItem(s, 'kaki')); assert.ok(C.itemCost(s, 'mizu') > c);
  const far = C.ITEMS.find((t) => t.area).id; s.nuts = 1e300; assert.ok(!C.buyItem(s, far), 'まだ開いていない場所'); s.dex.houou = 1; const f = C.itemCost(s, far); assert.ok(C.buyItem(s, far)); assert.ok(C.itemCost(s, 'mizu') === c * 5 && C.itemCost(s, C.ITEMS.filter((t) => t.area)[1].id) > f);
  assert.deepEqual(C.sanitize({ v: 1, own: ['kaki'], yard: ['kaki', 'mizu'] }, 0).yard, ['kaki']); assert.deepEqual(C.sanitize({ v: 1, yard: ['mizu'] }, 0).own, ['mizu']);
});
test('どの場所にも、庭に置くもの6つと、9つ以上のできごとがある', () => {
  LIST.forEach((a, i) => { assert.equal(C.ITEMS.filter((t) => t.area === i).length, 6, a.name); assert.ok(C.SCENES.filter((t) => t.area === i).length >= 9, a.name); });
  for (const k of ['ITEMS', 'SCENES']) assert.equal(new Set(C[k].map((t) => t.id)).size, C[k].length, k);
  assert.equal(new Set(C.SCENES.map((t) => t.name)).size, C.SCENES.length);
});
