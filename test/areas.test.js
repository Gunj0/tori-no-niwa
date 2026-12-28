const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const LIST = require('../js/areas/index.js'), DIR = path.join(__dirname, '..', 'js', 'areas');

test('js/areas/ のファイルは、すべて index.html から読みこまれる', () => {
  const html = fs.readFileSync(path.join(DIR, '..', '..', 'index.html'), 'utf8'), at = (f) => html.indexOf(`<script src="${f}`);
  for (const f of fs.readdirSync(DIR)) if (f !== 'index.js') assert.ok(at('js/areas/' + f) > 0 && at('js/areas/' + f) < at('js/core.js'), f);
});
test('どの鳥にも、ひととおりの項目がある', () => {
  const ids = new Set();
  for (const a of LIST) for (const [id, b] of Object.entries(a.birds)) {
    assert.ok(!ids.has(id), id + ' が2つある'); ids.add(id);
    for (const k of ['name', 'note']) assert.ok(b[k], `${id} ${k}`);
    assert.ok(b.r >= 0 && b.r <= 4 && b.zones.length && b.at.length === 3 && b.chick.length === 2 && b.flap.length, id);
    for (const k of ['art', 'voice']) assert.equal(typeof b[k], 'function', `${id} ${k}`);
  }
});
