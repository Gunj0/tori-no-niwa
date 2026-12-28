const test = require('node:test'), assert = require('node:assert'), P = require('../js/party.js');

test('紙ふぶきは、画面の内がわへ高く上がり、さいごは下へ落ちる', () => {
  for (const side of [0, 1]) for (let i = 0; i < 50; i++) {
    const p = P.path(side, 390, 780), top = Math.min(...p.map((q) => q[1])); assert.ok(top < -780 * 0.25 && p.at(-1)[1] > top + 780 * 0.3); assert.ok(p[4][0] * (side ? -1 : 1) > 0);
  }
});
