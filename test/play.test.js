const test = require('node:test'), assert = require('node:assert');
const P = require('../js/play.js'), F = require('../js/puff.js'), C = require('../js/core.js');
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
test('おしくらことり：同じ鳥がくっつくと、ひとつ大きな鳥になる', () => {
  F.KINDS.forEach((k) => assert.ok(C.BY_ID[k.bird] && F.art(k.id).includes('<svg'), k.id));
  const g = F.puff(() => 0); let got = 0; // いつも、いちばん小さい鳥
  for (let i = 0; i < 2; i++) { g.step(1 / 60, { x: 160, dir: 0, drop: true }); for (let j = 0; j < 90; j++) got += g.step(1 / 60, { x: null, dir: 0 }).filter((e) => e.type === 'get').length; }
  assert.deepEqual([got, g.score, g.birds.length, g.birds[0].k], [1, 1, 1, 1]);
});
test('おしくらことり：鳥は箱から出ず、積みあがるとかならず終わる', () => {
  for (let k = 1; k < 9; k++) {
    const g = F.puff(random(k)), r = random(k + 50); let end = 0;
    while (!g.done && g.t < 900) {
      end += g.step(1 / 60, { x: r() * 400, dir: 0, drop: true }).filter((e) => e.type === 'end').length;
      for (const b of g.birds) assert.ok(b.x > F.BOX.l + b.r - 5 && b.x < F.BOX.r - b.r + 5 && b.y < F.BOX.floor - b.r + 6);
    }
    assert.ok(g.done && end === 1 && g.score > 100, `${k}番 ${g.score}点 ${g.t}秒`);
  }
});
