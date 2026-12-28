const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path'), C = require('../js/core.js');
const ROOT = path.join(__dirname, '..'), text = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');

test('README の種数と場所が、いまのゲームと合っている', () => {
  const home = C.SPECIES.filter((s) => !C.areaOf(s)).length;
  assert.ok(text.includes(`${C.SPECIES.length}種の図鑑`), `「${C.SPECIES.length}種の図鑑」に直してください`);
  assert.ok(text.includes(`新しい鳥${C.SPECIES.length - home}種`), `「新しい鳥${C.SPECIES.length - home}種」に直してください`);
  for (const a of C.AREAS.slice(1)) assert.ok(text.includes(`「${a}」`), a);
});
test('README の「中身」に、すべてのファイルがのっている', () => {
  for (const f of fs.readdirSync(path.join(ROOT, 'js'))) if (f.endsWith('.js')) assert.ok(text.includes(`| \`js/${f}\` |`), f);
});
