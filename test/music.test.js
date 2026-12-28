const test = require('node:test'), assert = require('node:assert');
const M = require('../js/music.js'), C = require('../js/core.js');

test('すべての場所とミニゲームに曲があり、楽譜の長さがそろっている', () => {
  assert.deepEqual(Object.values(M.TRACKS).map((t) => t.name), [...C.AREAS, 'ミニゲーム']);
  for (const [id, T] of Object.entries(M.TRACKS)) {
    for (const p of ['A', 'A2', 'B']) { const [chords, tune] = T[p], bars = tune.split(' '); assert.match(chords, /^[1-6]{8}$/); assert.equal(bars.length, 8); for (const b of bars) assert.match(b, new RegExp(`^[1-9a-c.-]{${T.grid}}$`), T.name); }
    for (let n = 0; n < M.BARS; n++) for (const [, at, len, f, v] of M.bar(id, n)) assert.ok(at >= 0 && at < T.grid && len > 0 && f > 40 && f < 1800 && v <= 1, `${T.name} ${n} ${f}`);
  }
});
test('みなみのしまの旋律は、沖縄の音階だけでできている', () => {
  const T = M.TRACKS[4]; assert.doesNotMatch(T.A[1] + T.A2[1] + T.B[1], /[269]/);
});
