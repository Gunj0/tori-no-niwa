/* index.html が読みこむファイルに、中身から決まる版番号（?v=…）をつける。
   更新した直後に、ブラウザに残った古いファイルと新しいファイルが混ざるのを防ぐ。
   使い方: node tools/version.js */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PAGE = path.join(ROOT, 'index.html');

function stamp(html) {
  return html.replace(/\b(src|href)="([\w./-]+\.(?:js|css|svg|png))(?:\?v=\w*)?"/g, (_, attr, file) => {
    const text = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n'); // 改行の種類で番号が変わらないように
    return `${attr}="${file}?v=${crypto.createHash('sha256').update(text).digest('hex').slice(0, 8)}"`;
  });
}

module.exports = { PAGE, stamp };
if (require.main === module) {
  const old = fs.readFileSync(PAGE, 'utf8'), html = stamp(old);
  if (html !== old) fs.writeFileSync(PAGE, html);
  console.log(html === old ? '版番号は最新です' : 'index.html の版番号を更新しました');
}
