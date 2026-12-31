/* ゲームの計算だけを行う部分（画面には触らない）。Node からもテストできる。 */
(function (root) {
  'use strict';

  const RARITY = [
    { name: 'なじみ', base: 1 },
    { name: 'ときどき', base: 5 },
    { name: 'めずらしい', base: 25 },
    { name: 'まぼろし', base: 140 },
    { name: 'でんせつ', base: 1500 },
  ];

  const LIST = root.Areas || require('./areas/index.js'); // 場所ごとのデータ（areas/）。並び順が場所の番号になる
  const AREAS = LIST.map((a) => a.name), SHORT = LIST.map((a) => a.short || a.name), areaOf = (x) => x.area || 0;
  const SPECIES = LIST.flatMap((a, i) => Object.entries(a.birds).map(([id, b]) => ({ id, name: b.name, r: b.r, area: i, note: b.note })));
  const EGGS = LIST.flatMap((a, i) => a.eggs.map((e) => ({ ...e, area: i })));
  const baseOf = (id) => RARITY[BY_ID[id].r].base * LIST[areaOf(BY_ID[id])].base;
  const BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));

  const EGG_BY_ID = Object.fromEntries(EGGS.map((e) => [e.id, e]));
  const LEGEND_WEIGHT = 20;

  const FACILITIES = [
    { id: 'feeder', name: 'えさ台', cost: 150, grow: 3, max: 40, text: (l) => `木の実の集まり ×${(1.2 ** l).toFixed(2)}` },
    ...AREAS.slice(1).map((n, i) => ({ id: 'feeder' + (i + 2), name: n + 'のえさ台', area: i + 1, cost: 2e8, grow: 2.2, max: 30, text: (l) => `${n}の鳥の木の実 ×${(1.2 ** l).toFixed(2)}` })),
    { id: 'bath', name: '水あび場', cost: 60, grow: 2, max: 25, text: (l) => `なでるたびに、毎秒ぶんの${10 + l * 5}%` },
    { id: 'warm', name: 'ひだまりの巣', cost: 400, grow: 2.4, max: 15, text: (l) => `たまごをあたためる時間 −${Math.round((1 - 0.92 ** l) * 100)}%` },
    { id: 'nest', name: '巣をふやす', cost: 2500, grow: 40, max: 2, text: (l) => `場所ごとに${1 + l}こまであたためられる` },
    { id: 'lantern', name: '夜のあかり', cost: 800, grow: 2.6, max: 10, text: (l) => `留守のあいだ ${4 + l * 2}時間ぶんまで集める` },
  ];
  /* ミニゲーム。full 点で、木の実5分ぶんのごほうびが満額になる */
  const PLAYS = [
    { id: 'nuts', name: '木の実キャッチ', note: '落ちてくる木の実を、かごで受けとめる', full: 50, bird: null },
    { id: 'sky', name: 'ツバメの空の旅', note: '虫を食べながら、木をよけて飛ぶ', full: 800, bird: 'tsubame' },
    { id: 'puff', name: 'おしくらことり', note: '同じ鳥をくっつけて、大きな鳥にそだてる', full: 1500, bird: null, solo: true }, // solo: 遊ぶ鳥をえらばない
  ];
  const PLAY_BY_ID = Object.fromEntries(PLAYS.map((p) => [p.id, p]));
  const PLAY_SEC = 300;

  const FAC_BY_ID = Object.fromEntries(FACILITIES.map((f) => [f.id, f]));

  /* 庭づくり。置けるものと、起きるできごと。データは areas/ の yard にある */
  const YARD_MAX = 3;
  const ofYard = (k) => LIST.flatMap((a, i) => Object.entries((a.yard || {})[k] || {}).map(([id, x]) => ({ ...x, id, area: i })));
  const ITEMS = ofYard('items'), SCENES = ofYard('scenes'), ITEM_BY_ID = Object.fromEntries(ITEMS.map((t) => [t.id, t])), SCENE_BY_ID = Object.fromEntries(SCENES.map((t) => [t.id, t]));

  const TIP_MAX = 3, TAP_MAX = 5;
  const YOUNG = 5, ADULT = 15, STAR_MAX = 20;

  const VOLUME = 50; // 音量のはじめの値
  function newState(now) {
    return {
      v: 1, nuts: 0, totalEarned: 0,
      feathers: 0,          // 廃止した「わたり」で得た虹の羽。もう増えないが、もっている人の効果は残す
      birds: {},            // id -> { lv }   いまの庭にいる鳥
      dex: {},              // id -> かえした回数
      bought: {},           // たまごごとの購入数
      fac: {},
      nests: [{ egg: 'futsu', left: 0, total: 5 }], // 最初のたまごは、すぐにかえせる
      play: { best: {} },   // ミニゲームの最高点
      keep: 0,              // 自動ごはんが使わずに残しておく、ミニゲームのごほうび
      own: [],              // 庭に置くもののうち、買ったもの
      yard: [],             // 庭に置いているもの
      scenes: {},           // できごと -> 見た回数
      full: {},             // id -> なでた回数（ごきげんのゲージが満ちた回数）
      swipeTip: 0,          // 「横にはらう」のお手本を見せた回数。一度はらったら TIP_MAX
      taps: 0,              // はじめて鳥をタップした回数。TAP_MAX まで「タップで木の実」の案内を出す
      held: false,          // 成鳥を長押しして、じっくりなでたことがあるか。まだなら案内を出す
      cheered: [],          // 場所ごとに、すべてそろったお祝いをしたときの種数。鳥がふえて、またそろったら、もう一度祝う
      areaSeen: 1,          // 開いた知らせを見た場所の数（1は庭だけ）
      area: 0, tab: 'birds', // さいごに見ていた場所とメニュー
      dexHere: false,       // 図鑑を、いま見ている場所の鳥だけにするか
      auto: false, sound: VOLUME, bgm: VOLUME, last: now, // sound（鳥の声）と bgm は音量。0〜100
    };
  }

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const num = (v, max) => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(v, max || 1e300) : 0);
  const int = (v, max) => Math.floor(num(v, max));

  /* 保存データを読む。壊れた値や知らない項目は捨てる。 */
  function sanitize(raw, now) {
    if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
    const s = newState(now), obj = (o) => (o && typeof o === 'object' ? o : {});
    for (const k of ['nuts', 'totalEarned']) s[k] = num(raw[k]);
    s.feathers = int(raw.feathers);
    for (const sp of SPECIES) {
      const n = int(obj(raw.dex)[sp.id], 1e9); if (n) s.dex[sp.id] = n;
      const pt = raw.full ? int(obj(raw.full)[sp.id], 1e9) : int(num(obj(raw.pats)[sp.id], 1e9) / 25); if (pt) s.full[sp.id] = pt; // pats は手を動かした回数だったころの記録。25回で1回ぶん
      const b = obj(raw.birds)[sp.id];
      if (b) { s.birds[sp.id] = { lv: Math.max(1, int(b.lv, 5000)) }; s.dex[sp.id] = s.dex[sp.id] || 1; }
    }
    for (const e of EGGS) s.bought[e.id] = int(obj(raw.bought)[e.id], 1000);
    for (const f of FACILITIES) s.fac[f.id] = int(obj(raw.fac)[f.id], f.max);
    s.nests = (Array.isArray(raw.nests) ? raw.nests : []).filter((n) => n && has(EGG_BY_ID, n.egg))
      .filter((n, i, all) => all.slice(0, i).filter((m) => sameArea(m, n)).length < nestCount(s))
      .map((n) => { const total = num(n.total, 3600) || EGG_BY_ID[n.egg].time; return { egg: n.egg, total, left: num(n.left, total) }; });
    const pl = obj(raw.play);
    for (const p of PLAYS) s.play.best[p.id] = int(obj(pl.best)[p.id], 1e9);
    const known = (l) => [...new Set(Array.isArray(l) ? l : [])].filter((id) => typeof id === 'string' && has(ITEM_BY_ID, id));
    s.own = known(raw.own || raw.yard); // 買うしくみができる前に置いていたものは、もらったことにする
    for (const id of known(raw.yard)) yardToggle(s, id);
    for (const c of SCENES) { const n = int(obj(raw.scenes)[c.id], 1e9); if (n) s.scenes[c.id] = n; }
    s.keep = num(raw.keep, s.nuts); s.swipeTip = int(raw.swipeTip, TIP_MAX); s.taps = raw.taps === undefined && Object.values(s.birds).some((b) => b.lv > 1) ? TAP_MAX : int(raw.taps, TAP_MAX); s.areaSeen = Math.max(1, int(raw.areaSeen, AREAS.length) || (raw.seaSeen === true ? 2 : 1)); s.held = raw.held === undefined ? Object.keys(s.full).length > 0 : raw.held === true; s.auto = raw.auto === true; s.dexHere = raw.dexHere === true; for (const k of ['sound', 'bgm']) s[k] = typeof raw[k] === 'number' ? int(raw[k], 100) : raw[k] === false ? 0 : VOLUME; // 前はオン・オフだけだった
    const at = int(raw.area); if (at < AREAS.length && (!at || s.dex.houou)) s.area = at;
    if (typeof raw.tab === 'string') s.tab = raw.tab;
    s.cheered = AREAS.map((_, a) => int(obj(raw.cheered)[a], 1000));
    s.last = num(raw.last) || now;
    return s;
  }

  const facLv = (s, id) => s.fac[id] || 0;
  const nestCount = (s) => 1 + facLv(s, 'nest'); // 場所ごとの巣の数
  const nestArea = (n) => areaOf(EGG_BY_ID[n.egg]), sameArea = (a, b) => nestArea(a) === nestArea(b);
  const nestFree = (s, area) => nestCount(s) - s.nests.filter((n) => nestArea(n) === area).length;
  const stars = (s, id) => Math.min(STAR_MAX, Math.max(0, (s.dex[id] || 0) - 1));
  const stage = (lv) => (lv >= ADULT ? 2 : lv >= YOUNG ? 1 : 0);
  const globalMult = (s) => 1.2 ** facLv(s, 'feeder') * (1 + 0.05 * s.feathers);
  const levelPower = (lv) => lv * 1.5 ** Math.floor(lv / 10);
  function birdRate(s, id) {
    const b = s.birds[id]; if (!b) return 0;
    const h = areaOf(BY_ID[id]);
    // まだ開いていない場所の鳥（前はさとやまにいた鳥）は、開くまで、さとやまの鳥と同じだけ集める
    return baseOf(id) / (areaOpen(s, h) ? 1 : LIST[h].base) * levelPower(b.lv) * (1 + 0.25 * stars(s, id)) * globalMult(s) * (h ? 1.2 ** facLv(s, 'feeder' + (h + 1)) : 1);
  }
  const rate = (s) => Object.keys(s.birds).reduce((a, id) => a + birdRate(s, id), 0);
  const tapValue = (s) => 1 + rate(s) * (0.1 + 0.05 * facLv(s, 'bath'));

  /* 木の実を使う。使った量は、画面で「減った」と見せるためにためておき、takePaid で受けとる */
  let paid = 0;
  const pay = (s, c) => { s.nuts -= c; paid += c; }, takePaid = () => { const p = paid; paid = 0; return p; };
  const petValue = (s) => tapValue(s) * 20; // じっくりなでて、ごきげんが満ちたとき

  /* なでた回数で決まる、なつき度 */
  const BONDS = [[0, 'はじめまして'], [2, 'なれてきた'], [8, 'なかよし'], [20, 'だいすき'], [50, 'しんゆう']];
  function bond(s, id) {
    const n = s.full[id] || 0; let lv = 0; while (lv < BONDS.length - 1 && n >= BONDS[lv + 1][0]) lv++;
    const next = BONDS[lv + 1]; return { n, lv, name: BONDS[lv][1], next: next ? { left: next[0] - n, name: next[1] } : null };
  }
  /* ゲージが満ちるまで、1回なでた。なつき度が上がったら up が true */
  function pat(s, id) { const a = bond(s, id).lv; s.full[id] = (s.full[id] || 0) + 1; const b = bond(s, id); return { ...b, up: b.lv > a }; }

  function earn(s, n) { s.nuts += n; s.totalEarned += n; }

  const playOpen = (s, id) => (PLAY_BY_ID[id].bird ? !!s.birds[PLAY_BY_ID[id].bird] : Object.keys(s.birds).length > 0);
  /* ミニゲームが終わったとき。遊ぶたびに、点に合わせたごほうびがもらえる */
  function playEnd(s, id, score) {
    const before = s.play.best[id] || 0, isBest = score > before; if (isBest) s.play.best[id] = score;
    let prize = 0;
    if (score > 0) {
      prize = Math.ceil(rate(s) * PLAY_SEC * Math.min(1, score / PLAY_BY_ID[id].full)); earn(s, prize); s.keep = Math.min(s.keep, s.nuts - prize) + prize;
    }
    return { prize, isBest, best: s.play.best[id] || 0 };
  }

  const FEED_GROW = 1.23;
  const feedOne = (s, id) => 10 * baseOf(id) ** 1.2 * FEED_GROW ** (s.birds[id].lv - 1);
  /* want: 回数 または 'max'。{ n, cost } を返す */
  function feedPlan(s, id, want) {
    const c = feedOne(s, id);
    let n = want;
    if (want === 'max') n = Math.max(1, Math.floor(Math.log(s.nuts * (FEED_GROW - 1) / c + 1) / Math.log(FEED_GROW) + 1e-9));
    const total = () => (n === 1 ? c : c * (FEED_GROW ** n - 1) / (FEED_GROW - 1));
    while (want === 'max' && n > 1 && total() > s.nuts) n--; // 端数の誤差で足りなくならないように
    return { n, cost: total() };
  }
  function feed(s, id, want) {
    if (!s.birds[id]) return false;
    const p = feedPlan(s, id, want);
    if (p.cost > s.nuts) return false;
    pay(s, p.cost); s.birds[id].lv += p.n; return true;
  }

  const areaOpen = (s, area) => !area || !!s.dex.houou;
  const eggCost = (s, id) => EGG_BY_ID[id].cost * EGG_BY_ID[id].grow ** (s.bought[id] || 0);
  const eggTime = (s, id) => EGG_BY_ID[id].time * 0.92 ** facLv(s, 'warm');
  function buyEgg(s, id) {
    const c = eggCost(s, id);
    if (!areaOpen(s, areaOf(EGG_BY_ID[id])) || nestFree(s, areaOf(EGG_BY_ID[id])) < 1 || c > s.nuts) return false;
    pay(s, c); s.bought[id] = (s.bought[id] || 0) + 1;
    const t = eggTime(s, id); s.nests.push({ egg: id, left: t, total: t }); return true;
  }
  const legendReady = (s, area) => { const all = SPECIES.filter((x) => x.r < 4 && areaOf(x) === area); return all.filter((x) => s.dex[x.id]).length >= (LIST[area].legendNeed || all.length); };
  /* すべての鳥に出会ったのに、まだ祝っていない場所の番号。返した場所は、祝ったことにする */
  function cheer(s) {
    return AREAS.map((_, a) => a).filter((a) => {
      const all = SPECIES.filter((x) => areaOf(x) === a);
      if (!areaOpen(s, a) || s.cheered[a] === all.length || !all.every((x) => s.dex[x.id])) return false;
      s.cheered[a] = all.length; return true;
    });
  }
  const oddsOf = (s, eggId) => {
    const o = [...EGG_BY_ID[eggId].odds, EGG_BY_ID[eggId].legend && legendReady(s, areaOf(EGG_BY_ID[eggId])) ? LEGEND_WEIGHT : 0];
    const t = o.reduce((a, b) => a + b, 0); return o.map((x) => x / t);
  };
  function hatch(s, i, rnd) {
    const n = s.nests[i]; if (!n || n.left > 0) return null;
    rnd = rnd || Math.random;
    let x = rnd(), r = 0; const o = oddsOf(s, n.egg);
    while (r < o.length - 1 && (x -= o[r]) >= 0) r++;
    while (!o[r]) r--;
    // まだ出会っていない鳥は出やすくする
    const pool = SPECIES.filter((p) => p.r === r && areaOf(p) === areaOf(EGG_BY_ID[n.egg])).map((p) => ({ p, w: s.dex[p.id] ? 1 : 3 }));
    let y = rnd() * pool.reduce((a, b) => a + b.w, 0), k = 0;
    while (k < pool.length - 1 && (y -= pool[k].w) >= 0) k++;
    const id = pool[k].p.id, isNew = !s.dex[id], joined = !s.birds[id];
    s.nests.splice(i, 1); s.dex[id] = (s.dex[id] || 0) + 1;
    if (joined) s.birds[id] = { lv: 1 };
    return { id, isNew, joined, stars: stars(s, id) };
  }

  const facCost = (s, id) => FAC_BY_ID[id].cost * FAC_BY_ID[id].grow ** facLv(s, id);
  function buyFac(s, id) {
    const c = facCost(s, id);
    if (!areaOpen(s, areaOf(FAC_BY_ID[id])) || facLv(s, id) >= FAC_BY_ID[id].max || c > s.nuts) return false;
    pay(s, c); s.fac[id] = facLv(s, id) + 1; return true;
  }

  /* 庭に置くものは、最初に1回だけ買う。どれも同じ値段で、1つ買うたびに、つぎが高くなる。さとやまと、ほかの場所ぜんぶで、べつべつに数える */
  function itemCost(s, id) { const far = ITEM_BY_ID[id].area > 0, n = s.own.filter((i) => ITEM_BY_ID[i].area > 0 === far).length; return far ? 1e10 * 1.5 ** n : 300 * 5 ** n; }
  function buyItem(s, id) { const c = itemCost(s, id); if (s.own.includes(id) || c > s.nuts || !areaOpen(s, ITEM_BY_ID[id].area)) return false; pay(s, c); s.own.push(id); return true; }
  /* 庭に置く、または片づける。場所ごとに YARD_MAX まで */
  function yardToggle(s, id) {
    if (!s.own.includes(id)) return 'buy';
    if (s.yard.includes(id)) { s.yard = s.yard.filter((i) => i !== id); return 'off'; }
    if (s.yard.filter((i) => ITEM_BY_ID[i].area === ITEM_BY_ID[id].area).length >= YARD_MAX) return 'full';
    s.yard.push(id); return 'on';
  }
  /* いま起こりうるできごと */
  const sceneReady = (s, area, time) => SCENES.filter((c) => c.area === area && c.time.includes(time) && c.items.every((i) => s.yard.includes(i)) && Object.keys(c.cast).every((i) => s.birds[i]));

  const offlineCap = (s) => (4 + 2 * facLv(s, 'lantern')) * 3600;
  /* now まで時間を進める。{ elapsed, gained } を返す */
  function advance(s, now) {
    const elapsed = Math.max(0, (now - s.last) / 1000);
    s.last = now;
    const gained = rate(s) * Math.min(elapsed, offlineCap(s));
    earn(s, gained);
    for (const n of s.nests) n.left = Math.max(0, n.left - elapsed);
    s.keep = Math.min(s.keep, s.nuts); // 自分で使ったぶんは減らす
    if (s.auto) {
      for (let i = 0; i < 30; i++) {
        const ids = Object.keys(s.birds).filter((id) => areaOpen(s, areaOf(BY_ID[id]))); if (!ids.length) break; // まだ開いていない場所の鳥にはあげない
        const id = ids.reduce((a, b) => (feedOne(s, b) < feedOne(s, a) ? b : a));
        if (feedOne(s, id) > (s.nuts - s.keep) * 0.1) break; // ごほうびを除いた貯金の、1割までしか使わない
        feed(s, id, 1);
      }
    }
    return { elapsed, gained };
  }

  /* ゲーム内の時間帯。1日が6分で、朝から始まる。[呼び名, 秒数] */
  const DAY = [['asa', 80], ['hiru', 130], ['yu', 60], ['yoru', 90]], DAY_SEC = 360, DAY_NAME = { asa: '朝', hiru: '昼', yu: '夕方', yoru: '夜' };
  function dayPhase(ms) { let t = (ms / 1000) % DAY_SEC, i = 0; while (t >= DAY[i][1]) t -= DAY[i++][1]; return DAY[i][0]; }

  /* 図鑑の検索。ひらがなとカタカナ、全角と半角のちがいは気にしない。空白で区切ると、すべてに合うものだけ */
  const plain = (t) => t.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
  function finder(q) { const words = plain(q).split(/\s+/).filter(Boolean); return (...texts) => words.every((w) => texts.some((t) => plain(t).includes(w))); }

  const UNITS = ['', '万', '億', '兆', '京', '垓', '秭', '穣', '溝', '澗', '正', '載', '極'];
  function fmt(n) {
    if (n < 10000) return n < 10 && n % 1 > 0.05 ? n.toFixed(1) : String(Math.floor(n));
    let i = Math.min(UNITS.length - 1, Math.floor(Math.log10(n) / 4 + 1e-12));
    const x = n / 10000 ** i;
    if (x >= 10000) return n.toExponential(2).replace('+', '');
    const d = x >= 1000 ? 0 : x >= 100 ? 1 : 2, m = 10 ** d;
    return (Math.floor(x * m) / m).toFixed(d) + UNITS[i];
  }
  function fmtTime(sec) {
    sec = Math.ceil(sec);
    const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60;
    return h ? `${h}時間${m}分` : m ? `${m}分${s}秒` : `${s}秒`;
  }

  const Core = { YARD_MAX, ITEMS, ITEM_BY_ID, SCENES, SCENE_BY_ID, itemCost, buyItem, yardToggle, sceneReady, DAY_NAME, finder, TIP_MAX, TAP_MAX, VOLUME, RARITY, AREAS, SHORT, areaOf, areaOpen, SPECIES, BY_ID, EGGS, EGG_BY_ID, FACILITIES, YOUNG, ADULT, STAR_MAX, newState, sanitize, facLv, nestCount, nestArea, nestFree,
    stars, stage, birdRate, rate, tapValue, petValue, takePaid, BONDS, bond, pat, earn, feedPlan, feed, eggCost, eggTime, buyEgg, oddsOf, hatch, facCost, buyFac,
    PLAYS, PLAY_BY_ID, playOpen, playEnd, offlineCap, advance, DAY_SEC, dayPhase, fmt, fmtTime, legendReady, cheer };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core; else root.Core = Core;
})(typeof window !== 'undefined' ? window : globalThis);
