const test = require('node:test'), assert = require('node:assert');
const P = require('../play.js');
const random = (r) => () => (r = r * 16807 % 2147483647) / 2147483647;

test('木の実キャッチは30秒で終わり、追いかければ取れる', () => {
  for (let k = 1; k < 30; k++) {
    const g = P.nuts(random(k)); let n = 0, end = 0;
    while (!g.done && n++ < 5000) {
      const i = g.items.filter((q) => q.kind !== 'burr' && q.y < 295).sort((a, b) => b.y - a.y)[0];
      end += g.step(1 / 60, { x: i ? i.x : null, dir: 0 }).filter((e) => e.type === 'end').length;
    }
    assert.ok(n > 1790 && n < 1810); assert.equal(end, 1); assert.ok(g.score > 40, '点 ' + g.score);
  }
});
test('空の旅は、よけられる道がいつもあり、何もしないと終わる', () => {
  for (let k = 1; k < 30; k++) {
    const g = P.sky(random(k));
    while (g.t < 60 && !g.done) { const f = g.food.find((q) => q.x > g.x + 10); g.step(1 / 60, { hold: g.y + g.vy * 0.18 > (f ? f.y : 190) }); }
    assert.ok(!g.done, `${k}番は${g.t}秒で終わった`);
    const z = P.sky(random(k)); while (z.t < 60 && !z.done) z.step(1 / 60, { hold: false });
    assert.ok(z.done && z.life === 0);
  }
});
