const test = require('node:test'), assert = require('node:assert');
const V = require('../js/voice.js'), C = require('../js/core.js');

test('すべての鳥に、ちがう鳴き方が3つ以上ある', () => {
  assert.deepEqual(Object.keys(V.VOICES).sort(), C.SPECIES.map((s) => s.id).sort());
  const names = new Set();
  for (const [id, v] of [...Object.entries(V.VOICES), ['ひな', V.CHICK]]) {
    assert.ok(v.call.length >= 2 && v.song.length >= 1 && v.call.length + v.song.length >= 3, id);
    for (const [name, notes] of [...v.call, ...v.song]) {
      names.add(id + name); const t = V.length(notes); assert.ok(t > 0.03 && t < 2.6, `${id} ${name} ${t}秒`);
      for (const [d, gap, path] of notes) assert.ok(d > 0.02 && gap >= 0 && path.length >= 2 && path.every((f) => f >= 0.35 && f < 8), id + name);
    }
  }
  assert.ok(names.size >= 78, String(names.size));
});
test('同じ鳴き方は続かない', () => {
  let last = ''; for (let i = 0; i < 50; i++) { const v = V.pick('uguisu', 'song'); assert.notEqual(v.name, last); last = v.name; }
  assert.equal(V.pick('uguisu', 'call', 0).name.startsWith('ピ'), true);
});
