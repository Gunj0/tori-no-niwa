/* Node で使うとき（テストと道具）に、場所のデータをまとめて読む。順番は index.html に書いてあるとおり */
'use strict';
const fs = require('fs'), path = require('path');
module.exports = [...fs.readFileSync(path.join(__dirname, '..', '..', 'index.html'), 'utf8').matchAll(/<script src="js\/areas\/(\w+)\.js/g)].map((m) => require(`./${m[1]}.js`));
