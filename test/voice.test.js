const test = require('node:test'), assert = require('node:assert');
const V = require('../voice.js'), C = require('../core.js');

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
test('録音がある鳥は、音のファイルと出典がそろっている', () => {
  const fs = require('node:fs'), path = require('node:path'), dir = path.join(__dirname, '../voices'), readme = fs.readFileSync(path.join(__dirname, '../README.md'), 'utf8');
  assert.deepEqual(fs.readdirSync(dir).sort(), Object.keys(V.RECS).map((i) => i + '.js').sort());
  for (const [id, r] of Object.entries(V.RECS)) {
    let got; new Function('Voice', fs.readFileSync(path.join(dir, id + '.js'), 'utf8'))({ add: (i, c) => { got = [i, c]; } });
    assert.equal(got[0], id); for (const k of ['call', 'song']) assert.equal(got[1][k].length, r[k].length, id + k);
    for (const [by, , lic, url] of r.files) assert.ok(by && V.LICENSE[lic] && readme.includes(url), id);
  }
  assert.ok(V.pick('suzume', 'call').rec); assert.equal(V.pick('suzume', 'call', 0).rec, null); assert.equal(V.pick('mejiro', 'call').rec, null);
});
