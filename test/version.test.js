const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs');
const { PAGE, stamp } = require('../tools/version.js');

test('index.html の版番号が、いまのファイルの中身と合っている', () => {
  const html = fs.readFileSync(PAGE, 'utf8');
  assert.equal(html, stamp(html), 'node tools/version.js を実行してください');
  for (const [tag] of html.matchAll(/<script src="[^"]*"|<link rel="(?:stylesheet|icon|apple-touch-icon)" href="[^"]*"/g)) assert.match(tag, /\?v=[0-9a-f]{8}"$/);
});
