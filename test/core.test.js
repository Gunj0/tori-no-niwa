const test = require('node:test'), assert = require('node:assert');
const C = require('../js/core.js');

test('最初のたまごがかえり、木の実が集まる', () => {
  const s = C.newState(0), r = C.hatch(s, 0); assert.ok(r.isNew && r.joined, '最初のたまごは待たずにかえる');
  s.nuts = 1e3; assert.ok(C.buyEgg(s, 'futsu')); assert.ok(s.nests[0].left > 0); assert.equal(C.hatch(s, 0), null, '2つめからは、あたためてから'); s.nests = []; s.nuts = 0;
  C.advance(s, 15000); assert.ok(s.nuts >= 10);
});
test('留守の上限と、時計が戻ったとき', () => {
  const s = C.newState(0); s.birds.suzume = { lv: 1 }; s.dex.suzume = 1;
  assert.equal(C.advance(s, 100 * 3600e3).gained, 4 * 3600);
  assert.equal(C.advance(s, 0).gained, 0);
});
test('あるだけごはんは持っている木の実を超えない', () => {
  for (const nuts of [10, 21.7, 22, 999, 1e6, 1e15]) {
    const s = C.newState(0); s.birds.suzume = { lv: 1 }; s.nuts = nuts;
    assert.ok(C.feed(s, 'suzume', 'max')); assert.ok(s.nuts >= 0);
    assert.ok(!C.feed(s, 'suzume', 1), 'まだ買えた ' + nuts);
  }
});
test('確率の合計は1。でんせつは庭の鳥がそろってから', () => {
  const s = C.newState(0); assert.equal(C.oddsOf(s, 'niji')[4], 0);
  C.SPECIES.forEach((x) => { if (x.r < 4) s.dex[x.id] = 1; });
  assert.ok(C.oddsOf(s, 'niji')[4] > 0);
  C.EGGS.forEach((e) => assert.ok(Math.abs(C.oddsOf(s, e.id).reduce((a, b) => a + b) - 1) < 1e-9));
  s.nests = [{ egg: 'niji', left: 0, total: 1 }]; assert.equal(C.hatch(s, 0, () => 0.999999).id, 'houou');
});
test('わたり廃止前の保存データも、進みぐあいと虹の羽の効果を引きつぐ', () => {
  const s = C.sanitize({ v: 1, nuts: 50, runEarned: 9e6, feathers: 10, migrations: 2, birds: { toki: { lv: 9 } }, dex: { toki: 3 }, fac: { feeder: 4 } }, 0);
  assert.equal(s.nuts, 50); assert.equal(s.dex.toki, 3); assert.equal(C.facLv(s, 'feeder'), 4);
  const r = C.rate(s); s.feathers = 0; assert.ok(Math.abs(r / C.rate(s) - 1.5) < 1e-9);
});
test('自動ごはんは、はじめから使える', () => {
  const s = C.newState(0); s.birds.suzume = { lv: 1 }; s.nuts = 1000;
  C.advance(s, 1); assert.equal(s.birds.suzume.lv, 1);
  s.auto = true; C.advance(s, 2); assert.ok(s.birds.suzume.lv > 1 && s.nuts > 0);
});
test('壊れた保存データを受けつけない・直す', () => {
  assert.equal(C.sanitize(null, 0), null); assert.equal(C.sanitize({ v: 9 }, 0), null);
  const s = C.sanitize({ v: 1, nuts: 'x', birds: { '<b>': { lv: 3 }, toki: { lv: -5 } }, nests: [{ egg: 'constructor' }, null], fac: { nest: 99 } }, 0);
  assert.equal(s.nuts, 0); assert.deepEqual(Object.keys(s.birds), ['toki']); assert.equal(s.birds.toki.lv, 1); assert.equal(s.nests.length, 0); assert.equal(s.fac.nest, 2);
  const t = C.newState(5); assert.deepEqual(C.sanitize(JSON.parse(JSON.stringify(t)), 9).nests, t.nests);
});
test('タップの案内は、はじめての人にだけ出す', () => {
  const load = (o) => C.sanitize({ ...JSON.parse(JSON.stringify(C.newState(0))), ...o }, 0).taps;
  assert.equal(load({}), 0); assert.equal(load({ taps: 3 }), 3); assert.equal(load({ taps: undefined, birds: { suzume: { lv: 8 } } }), C.TAP_MAX);
});
test('長押しの案内は、なでたことのない人にだけ出す', () => {
  const load = (o) => C.sanitize({ ...JSON.parse(JSON.stringify(C.newState(0))), ...o }, 0).held;
  assert.equal(load({}), false); assert.equal(load({ held: true }), true); assert.equal(load({ held: undefined }), false); assert.equal(load({ held: undefined, full: { suzume: 2 } }), true);
});
test('使った木の実の量を、受けとれる', () => {
  const s = C.newState(0); s.nuts = 1e6; s.birds.suzume = { lv: 1 }; s.nests = []; C.takePaid();
  assert.ok(C.feed(s, 'suzume', 1) && C.buyEgg(s, 'futsu') && C.buyFac(s, 'feeder') && C.buyItem(s, 'kaki')); assert.ok(Math.abs(C.takePaid() - (1e6 - s.nuts)) < 1e-6); assert.equal(C.takePaid(), 0);
  s.auto = true; const n = s.nuts; C.advance(s, 0); assert.ok(n > s.nuts); assert.ok(Math.abs(C.takePaid() - (n - s.nuts)) < 1e-6);
});
test('数の表示', () => {
  assert.equal(C.fmt(9999), '9999'); assert.equal(C.fmt(10000), '1.00万'); assert.equal(C.fmt(123456789), '1.23億');
  assert.equal(C.fmt(1e8), '1.00億'); assert.equal(C.fmtTime(3700), '1時間1分');
});
test('ミニゲームのごほうびは何度でももらえ、記録は残る', () => {
  const s = C.newState(0); assert.equal(C.playOpen(s, 'nuts'), false);
  s.birds.suzume = { lv: 1 }; assert.ok(C.playOpen(s, 'nuts')); assert.equal(C.playOpen(s, 'sky'), false);
  assert.equal(C.playEnd(s, 'nuts', 0).prize, 0);
  assert.deepEqual(C.playEnd(s, 'nuts', 30), { prize: 180, isBest: true, best: 30 });
  for (let i = 0; i < 9; i++) assert.equal(C.playEnd(s, 'nuts', 999).prize, 300);
  assert.equal(s.nuts, 180 + 9 * 300);
  const t = C.sanitize({ ...JSON.parse(JSON.stringify(s)), play: { day: 'a', n: { nuts: 3 }, best: { nuts: 999 } } }, 0); // 回数に上限があったころのデータ
  assert.deepEqual([C.playEnd(t, 'nuts', 50).prize, C.playEnd(t, 'nuts', 5).best], [300, 999]);
});
test('自動ごはんは、ミニゲームのごほうびを使わない', () => {
  const s = C.newState(0); s.birds.suzume = { lv: 16 }; s.auto = true; s.nuts = 1e4; let t = 0;
  for (let i = 0; i < 100; i++) C.advance(s, t += 200);
  const { prize } = C.playEnd(s, 'nuts', 999), had = s.nuts;
  for (let i = 0; i < 100; i++) C.advance(s, t += 200);
  assert.ok(prize > 0 && s.nuts >= had, `${had} → ${s.nuts}`);
  assert.equal(C.sanitize(JSON.parse(JSON.stringify(s)), t).keep, prize);
  s.nuts = 10; C.advance(s, t); assert.equal(s.keep, 10);
});
test('ほうおうに出会うと、全部の場所が開く。たまごからは、その場所の鳥だけがかえる', () => {
  const s = C.newState(0); s.nuts = 1e15; assert.equal(C.buyEgg(s, 'shio'), false);
  C.SPECIES.forEach((x) => { if (!C.areaOf(x) && x.r < 4) s.dex[x.id] = 1; }); assert.ok(C.legendReady(s, 0) && !C.legendReady(s, 1), '海の鳥がいなくてもよい'); assert.equal(C.areaOpen(s, 1), false);
  s.dex.houou = 1; s.nests = []; assert.ok(C.AREAS.every((x, a) => C.areaOpen(s, a)) && C.buyEgg(s, 'shio'));
  for (const e of C.EGGS) for (let i = 0; i < 400; i++) { s.nests = [{ egg: e.id, left: 0, total: 1 }]; assert.equal(C.areaOf(C.BY_ID[C.hatch(s, 0).id]), C.areaOf(e)); }
  assert.equal(C.SPECIES.every((x) => s.dex[x.id]), true);
  const t = C.sanitize(JSON.parse(JSON.stringify(s)), 0); assert.deepEqual(Object.keys(t.birds).sort(), Object.keys(s.birds).sort()); assert.equal(t.areaSeen, 1); assert.equal(C.sanitize({ ...JSON.parse(JSON.stringify(s)), areaSeen: undefined, seaSeen: true }, 0).areaSeen, 2);
});
test('なでた回数で、なつき度が上がる。前の数え方の記録は換算する', () => {
  const s = C.newState(0); s.birds.suzume = { lv: 1 }; assert.deepEqual(C.bond(s, 'suzume'), { n: 0, lv: 0, name: 'はじめまして', next: { left: 2, name: 'なれてきた' } });
  let ups = 0; for (let i = 0; i < 50; i++) ups += C.pat(s, 'suzume').up; assert.equal(ups, 4);
  const t = C.sanitize(JSON.parse(JSON.stringify(s)), 0); assert.deepEqual(C.bond(t, 'suzume'), { n: 50, lv: 4, name: 'しんゆう', next: null }); assert.equal(C.bond(t, 'toki').n, 0);
  const old = JSON.parse(JSON.stringify(C.newState(0))); delete old.full; old.pats = { suzume: 210, toki: 10 }; const u = C.sanitize(old, 0);
  assert.equal(C.bond(u, 'suzume').n, 8); assert.equal(C.bond(u, 'toki').n, 0); assert.equal(C.bond(C.sanitize(JSON.parse(JSON.stringify(u)), 0), 'suzume').n, 8);
});
test('うみべの巣とえさ台は、庭と別', () => {
  const s = C.newState(0); s.nuts = 1e15; s.nests = []; assert.equal(C.buyFac(s, 'feeder2'), false); s.dex.houou = 1; s.fac.nest = 1;
  for (const e of ['futsu', 'shio']) { assert.ok(C.buyEgg(s, e) && C.buyEgg(s, e)); assert.equal(C.buyEgg(s, e), false); }
  assert.deepEqual([C.nestFree(s, 0), C.nestFree(s, 1)], [0, 0]); const t = C.sanitize(JSON.parse(JSON.stringify(s)), 0); assert.equal(t.nests.length, 4);
  s.birds = { fukuro: { lv: 5 }, umineko: { lv: 5 } }; const a = C.birdRate(s, 'fukuro'), b = C.birdRate(s, 'umineko');
  assert.ok(C.buyFac(s, 'feeder2')); assert.equal(C.birdRate(s, 'fukuro'), a); assert.ok(Math.abs(C.birdRate(s, 'umineko') / b - 1.2) < 1e-9);
});
test('ゲーム内の1日は6分で、朝・昼・夕・夜がめぐる', () => {
  assert.deepEqual([0, 80, 210, 270, 359.9, 360].map((s) => C.dayPhase(s * 1000)), ['asa', 'hiru', 'yu', 'yoru', 'yoru', 'asa']);
});
test('庭以外の場所の、はじめのたまごは同じ値段', () => {
  const s = C.newState(0);
  for (const n of [0, 5]) { const c = ['shio', 'numa', 'yuki', 'minami', 'watage', 'ryuhyo', 'machi', 'tsukushi', 'seseragi'].map((id) => { s.bought[id] = n; return C.eggCost(s, id); }); assert.equal(new Set(c).size, 1); }
});
test('庭以外はたまごが2つずつ。どの場所にも伝説の鳥が1種いて、その場所の鳥がそろうと生まれる', () => {
  C.AREAS.forEach((x, a) => {
    const eggs = C.EGGS.filter((e) => C.areaOf(e) === a), birds = C.SPECIES.filter((b) => C.areaOf(b) === a), legends = birds.filter((b) => b.r === 4), egg = eggs.filter((e) => e.legend);
    if (a) assert.equal(eggs.length, 2, x); assert.deepEqual([legends.length, egg.length], [1, 1], x);
    const s = C.newState(0); birds.forEach((b) => { if (b.r < 4) s.dex[b.id] = 1; }); assert.ok(C.oddsOf(s, egg[0].id)[4] > 0);
    s.nests = [{ egg: egg[0].id, left: 0, total: 1 }]; assert.equal(C.hatch(s, 0, () => 0.999999).id, legends[0].id);
    birds.filter((b) => b.r < 4).slice(a ? -1 : 13).forEach((b) => { delete s.dex[b.id]; }); assert.equal(C.oddsOf(s, egg[0].id)[4], 0, x); // さとやまは14種なので、13種まで減らす
  });
});
test('トキは庭の鳥。庭以外のえさ台は、どこも同じ値段', () => {
  assert.equal(C.areaOf(C.BY_ID.toki), 0); const s = C.newState(0); assert.equal(new Set(['feeder2', 'feeder3', 'feeder4', 'feeder5', 'feeder6', 'feeder7', 'feeder8', 'feeder9', 'feeder10'].map((f) => C.facCost(s, f))).size, 1);
});
test('音量は0〜100。オン・オフだけだったころの設定も引きつぐ', () => {
  const load = (o) => { const s = C.sanitize({ v: 1, ...o }, 0); return [s.sound, s.bgm]; };
  assert.deepEqual(load({}), [50, 50]); assert.deepEqual(load({ sound: false, bgm: true }), [0, 50]);
  assert.deepEqual(load({ sound: 0, bgm: 73 }), [0, 73]); assert.deepEqual(load({ sound: 999, bgm: -5 }), [100, 0]);
});
test('まだ開いていない場所の鳥は、開くまで、さとやまの鳥と同じだけ集める', () => {
  const s = C.newState(0); s.birds = { karasu: { lv: 5 }, suzume: { lv: 5 } }; assert.equal(C.birdRate(s, 'karasu'), C.birdRate(s, 'suzume'));
  s.dex.houou = 1; assert.ok(C.birdRate(s, 'karasu') > C.birdRate(s, 'suzume') * 100);
});
test('ごはん：まとめてあげても1回ずつと同じ量。レア度が高いほど多い', () => {
  const s = C.newState(0); s.dex.houou = 1; for (const b of C.SPECIES) s.birds[b.id] = { lv: 1 };
  for (const b of C.SPECIES) {
    s.birds[b.id].lv = 7; const ten = C.feedPlan(s, b.id, 10).cost; let sum = 0;
    for (let i = 0; i < 10; i++) { sum += C.feedPlan(s, b.id, 1).cost; s.birds[b.id].lv++; }
    assert.ok(Math.abs(sum / ten - 1) < 1e-9, b.id); s.nuts = ten; s.birds[b.id].lv = 7; assert.ok(C.feed(s, b.id, 10)); assert.equal(s.nuts, 0); assert.equal(s.birds[b.id].lv, 17); s.birds[b.id].lv = 1;
  }
  C.AREAS.forEach((n, a) => { const c = [0, 1, 2, 3, 4].map((r) => C.feedPlan(s, C.SPECIES.find((b) => C.areaOf(b) === a && b.r === r).id, 1).cost); c.forEach((x, i) => assert.ok(!i || x > c[i - 1], n)); });
});
test('自動ごはんは、まだ開いていない場所の鳥にはあげない', () => {
  const s = C.newState(0); s.birds = { suzume: { lv: 60 }, karasu: { lv: 1 } }; s.auto = true; s.nuts = 1e9; s.last = 0; C.advance(s, 1000); assert.equal(s.birds.karasu.lv, 1); assert.ok(s.birds.suzume.lv > 60);
});
test('鳥とたまごの名前は、どれもちがう', () => {
  for (const l of [C.SPECIES, C.EGGS]) for (const k of ['id', 'name']) assert.equal(new Set(l.map((x) => x[k])).size, l.length, k);
});
test('図鑑の検索', () => {
  const hit = (q, ...t) => C.finder(q)(...t);
  for (const q of ['', '  ', 'オオルリ', 'おおるり', 'ｵｵﾙﾘ', 'るり', 'たにがわ', 'おおるり　たにがわ']) assert.ok(hit(q, 'オオルリ', 'たにがわ', 'ときどき'), q);
  for (const q of ['スズメ', 'るり まち']) assert.ok(!hit(q, 'オオルリ', 'たにがわ', 'ときどき'), q);
});
test('場所の鳥がすべてそろうと、1度だけ祝う。鳥がふえてまたそろえば、もう一度祝う', () => {
  const s = C.newState(0), of = (a) => C.SPECIES.filter((x) => C.areaOf(x) === a);
  for (const b of of(1)) s.dex[b.id] = 1; assert.deepEqual(C.cheer(s), [], 'まだ開いていない');
  for (const b of of(0).slice(1)) s.dex[b.id] = 1; assert.deepEqual(C.cheer(s), [1]);
  s.dex[of(0)[0].id] = 1; assert.deepEqual(C.cheer(s), [0]); assert.deepEqual(C.cheer(C.sanitize(JSON.parse(JSON.stringify(s)), 0)), []);
  s.cheered[1]--; assert.deepEqual(C.cheer(s), [1]);
});
test('さいごに見ていた場所とメニューをおぼえている', () => {
  const s = C.newState(0), again = () => { const n = C.sanitize(JSON.parse(JSON.stringify(s)), 0); return [n.area, n.tab]; };
  assert.deepEqual(again(), [0, 'birds']); s.area = 3; s.tab = 'dex'; assert.deepEqual(again(), [0, 'dex'], 'まだ開いていない場所には行かない');
  s.dex.houou = 1; assert.deepEqual(again(), [3, 'dex']); s.area = 99; s.tab = 5; assert.deepEqual(again(), [0, 'birds']);
});
test('図鑑の「この場所だけ」を保存から読む。前のデータでは、すべての場所', () => {
  assert.equal(C.sanitize({ v: 1 }, 0).dexHere, false); assert.equal(C.sanitize({ v: 1, dexHere: true }, 0).dexHere, true); assert.equal(C.sanitize({ v: 1, dexHere: 'x' }, 0).dexHere, false);
});
