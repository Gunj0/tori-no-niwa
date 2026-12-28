/* 整理の前後で、ゲームの中身が変わっていないかを比べる。
   絵・3D・声・曲・行き先・値段を、ブラウザと同じ順に読みこんで計算し、項目ごとの指紋にする。
   使い方: node tools/snapshot.js save（いまを記録） → コードを整理 → node tools/snapshot.js（記録と比べる） */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, '.snapshot.json');

/* index.html の順に、画面にさわらないファイルだけを読みこむ */
function load() {
  const win = {};
  for (const [, f] of fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="([\w./-]+\.js)/g))
    if (/^js\/(areas\/\w+|core|birds|flock|models|species|voice|music)\.js$/.test(f)) new Function('window', fs.readFileSync(path.join(ROOT, f), 'utf8') + '\n//# sourceURL=' + f)(win); // module が見えないので、ブラウザと同じ道を通る
  return win;
}
const seeded = (r) => () => (r = r * 16807 % 2147483647) / 2147483647;

function take() {
  const { Core: C, Art: A, Flock: F, Models: M, Voice: V, Music: B } = load(), out = {};
  const put = (k, v) => { out[k] = crypto.createHash('sha256').update(typeof v === 'string' ? v : JSON.stringify(v)).digest('hex').slice(0, 12); };
  const svg = (t) => t.replace(/(id="|#)b\d+/g, '$1b'); // 通し番号は、描いた順で変わる
  put('場所の名前', [...C.AREAS]); put('鳥の並び', C.AREAS.map((_, a) => C.SPECIES.filter((s) => C.areaOf(s) === a).map((s) => s.id))); put('巣の位置', A.NESTS);
  const s = C.newState(0); s.nuts = 1e30; for (const b of C.SPECIES) { s.birds[b.id] = { lv: 23 }; s.dex[b.id] = 2; }
  for (const b of C.SPECIES) {
    put(b.id + ' 名前と説明', [b.name, b.r, C.areaOf(b), b.note]); put(b.id + ' 値段と収入', [C.feedPlan(s, b.id, 10), C.birdRate(s, b.id)]);
    for (const st of [0, 1, 2]) for (const w of [false, true]) put(`${b.id} 絵${st}${w ? ' 飛ぶ' : ''}`, svg(A.bird(b.id, st, w)));
    put(b.id + ' 立ち位置', A.SPOTS[b.id]); put(b.id + ' 行き先', F.HABITAT[b.id]); put(b.id + ' 声', V.VOICES[b.id]);
    const m = M.build[b.id](), k = M.skin(m.sdf, ...m.box, m.cell * 2), { sdf, color, length, solid, head, ...rest } = m;
    put(b.id + ' 3Dの形', [k.pts, k.tri, solid]); put(b.id + ' 3Dの色', k.pts.map((p) => [color(p, M.grad(sdf, p)), length(p)])); put(b.id + ' 3Dのそのほか', rest);
  }
  for (const e of C.EGGS) { const { area, ...x } = e; put('たまご ' + e.id, [C.areaOf(e), Object.entries(x).sort(), C.oddsOf(s, e.id), C.oddsOf(C.newState(0), e.id)]); put('たまごの絵 ' + e.id, svg(A.egg(e))); }
  put('たまごの並び', C.EGGS.map((e) => e.id));
  for (const f of C.FACILITIES) put('施設 ' + f.id, [f.name, C.areaOf(f), f.max, C.facCost(s, f.id), f.text(3)]);
  C.AREAS.forEach((n, a) => { put('景色 ' + n, A.SCENES[a]); for (const st of [1, 2, 3]) put(`えさ台 ${n} ${st}`, A.feeder(st, a)); });
  C.AREAS.forEach((n, a) => { // 伝説の鳥が生まれる条件
    const t = C.newState(0), all = C.SPECIES.filter((b) => b.r < 4 && C.areaOf(b) === a); put('伝説の条件 ' + n, [C.legendReady(t, a), ...all.map((b) => { t.dex[b.id] = 1; return C.legendReady(t, a); })]);
  });
  const zones = Object.keys(F.ZONES); for (const z of zones) { const r = seeded(7); put('行き先の座標 ' + z, Array.from({ length: 9 }, () => F.ZONES[z](r))); }
  put('動き方', zones.sort().map((a) => zones.map((b) => [40, 200, 400].map((x) => ['suzume', 'yanbarukuina'].map((id) => F.moveKind({ zone: a, x: 0, y: 0 }, { zone: b, x, y: 0 }, id))))));
  for (const id of Object.keys(B.TRACKS)) put('曲 ' + id, [B.TRACKS[id].name, B.barSec(id), Array.from({ length: B.BARS }, (_, n) => B.bar(id, n))]);
  return out;
}

module.exports = { load };
if (require.main === module) {
  const now = take(), n = Object.keys(now).length;
  if (process.argv[2] === 'save') { fs.writeFileSync(FILE, JSON.stringify(now, null, 1)); console.log(`${n}項目を記録しました`); }
  else {
    if (!fs.existsSync(FILE)) { console.error('記録がありません。先に node tools/snapshot.js save を実行してください'); process.exit(2); }
    const old = JSON.parse(fs.readFileSync(FILE, 'utf8')), diff = [...new Set([...Object.keys(old), ...Object.keys(now)])].filter((k) => old[k] !== now[k]);
    for (const k of diff) console.log(!(k in old) ? '増えた' : !(k in now) ? '消えた' : '変わった', k);
    console.log(diff.length ? `${diff.length}項目がちがいます` : `${n}項目すべて同じです`); process.exitCode = diff.length ? 1 : 0;
  }
}
