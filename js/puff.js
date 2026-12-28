/* ミニゲーム「おしくらことり」の計算と、まんまるの鳥の絵。同じ鳥がくっつくと、ひとまわり大きな鳥になる */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  /* 小さい順。最後の1つは、ほうおう */
  const KINDS = [['shimaenaga', 13], ['mejiro', 16], ['suzume', 20], ['ruribitaki', 24], ['yamagara', 28], ['kawasemi', 33], ['oshidori', 39], ['toki', 46], ['fukuro', 55], ['tancho', 65], ['houou', 77]]
    .map(([id, r], i) => ({ id, r, bird: id, pt: (i + 1) * i / 2 }));
  const BOX = { l: 12, r: 322, floor: 386, line: 96, hand: 54 }, FIRST = 5, LAST = KINDS.length - 1, BONUS = 100;
  const H = 1 / 240, G = 900, MU = 0.35, WAIT = 0.55, OVER = 1.8;

  function puff(rnd = Math.random) {
    const roll = () => Math.floor(rnd() * FIRST);
    const g = { t: 0, x: (BOX.l + BOX.r) / 2, now: roll(), next: roll(), wait: 0, birds: [], best: 0, danger: 0, score: 0, done: false };
    let rest = 0;
    const add = (k, x, y, r) => { const b = { k, x, y, px: x, py: y, vx: 0, vy: 0, a: 0, pa: 0, va: 0, r, w: 1 / KINDS[k].r ** 2, age: 0, high: 0, gone: false }; g.birds.push(b); g.best = Math.max(g.best, k); return b; };
    /* 2羽（b がなければ壁）の重なりをもどし、こすれたぶんだけ転がす。n は b から a への向き */
    function push(a, b, nx, ny, d) {
      const wb = b ? b.w : 0, W = a.w + wb;
      a.x += nx * d * a.w / W; a.y += ny * d * a.w / W; if (b) { b.x -= nx * d * wb / W; b.y -= ny * d * wb / W; }
      const tx = -ny, ty = nx; let s = (a.x - a.px) * tx + (a.y - a.py) * ty - (a.a - a.pa) * a.r;
      if (b) s -= (b.x - b.px) * tx + (b.y - b.py) * ty + (b.a - b.pa) * b.r;
      const f = clamp(s, -MU * d, MU * d) / (3 * W);
      a.x -= tx * f * a.w; a.y -= ty * f * a.w; a.a += 2 * f * a.w / a.r; if (b) { b.x += tx * f * wb; b.y += ty * f * wb; b.a += 2 * f * wb / b.r; }
    }
    function tick(ev) {
      const L = g.birds;
      for (const b of L) { b.age += H; b.r = Math.min(KINDS[b.k].r, b.r + KINDS[b.k].r * H * 2.5); b.vy += G * H; b.px = b.x; b.py = b.y; b.pa = b.a; b.x += b.vx * H; b.y += b.vy * H; b.a += b.va * H; }
      for (let n = 0; n < 4; n++) {
        for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
          const a = L[i], b = L[j]; if (a.gone || b.gone) continue;
          const dx = a.x - b.x, dy = a.y - b.y, R = a.r + b.r, q = dx * dx + dy * dy; if (q >= R * R) continue;
          const d = Math.sqrt(q) || 1e-6;
          if (a.k === b.k) { a.gone = b.gone = true; ev.push([a, b]); } else push(a, b, q ? dx / d : 1, dy / d, R - d);
        }
        for (const b of L) { if (b.x < BOX.l + b.r) push(b, null, 1, 0, BOX.l + b.r - b.x); if (b.x > BOX.r - b.r) push(b, null, -1, 0, b.x - BOX.r + b.r); if (b.y > BOX.floor - b.r) push(b, null, 0, -1, b.y - BOX.floor + b.r); }
      }
      for (const b of L) { // 押しもどされた勢いで、飛びはねないようにする
        b.vx = (b.x - b.px) / H; b.vy = (b.y - b.py) / H; const v = Math.hypot(b.vx, b.vy), top = b.vy < 0 ? 160 : 760; if (v > top) { b.vx *= top / v; b.vy *= top / v; }
        b.vx *= 0.9985; b.va = clamp((b.a - b.pa) / H, -12, 12) * 0.985 - Math.sin(b.a) * 22 * H; // 起きあがりこぼしのように、顔が上にもどる
        b.high = b.age > 1 && b.y - b.r < BOX.line ? b.high + H : 0;
      }
    }
    const reach = (k) => [BOX.l + KINDS[k].r + 0.5, BOX.r - KINDS[k].r - 0.5];
    /* input: { x: 行きたい位置 または null, dir: 矢印キーの向き, drop: 落とす合図（使ったら消す） } */
    g.step = (dt, input) => {
      const ev = []; if (g.done) return ev;
      g.t += dt; g.wait = Math.max(0, g.wait - dt);
      g.x = clamp(input.dir ? g.x + input.dir * 230 * dt : input.x == null ? g.x : input.x, ...reach(g.now));
      if (input.drop && !g.wait) { add(g.now, g.x + rnd() - 0.5, BOX.hand, KINDS[g.now].r).vy = 120; g.now = g.next; g.next = roll(); g.wait = WAIT; g.x = clamp(g.x, ...reach(g.now)); ev.push({ type: 'drop' }); }
      input.drop = false;
      for (rest += dt; rest >= H; rest -= H) {
        const pairs = []; tick(pairs); if (!pairs.length) continue;
        g.birds = g.birds.filter((b) => !b.gone);
        for (const [a, b] of pairs) {
          const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, k = a.k + 1, p = a.k === LAST ? BONUS : KINDS[k].pt; g.score += p;
          if (a.k < LAST) { const c = add(k, x, y, a.r); c.a = a.a; c.vx = (a.vx + b.vx) / 2; c.vy = (a.vy + b.vy) / 2; }
          ev.push({ type: k >= 8 ? 'gold' : 'get', x, y, text: '+' + p, bird: KINDS[Math.min(k, LAST)].bird, r: KINDS[Math.min(k, LAST)].r });
        }
      }
      g.danger = g.birds.reduce((m, b) => Math.max(m, b.high), 0) / OVER;
      if (g.danger >= 1) { g.done = true; ev.push({ type: 'end' }); }
      return ev;
    };
    return g;
  }

  /* ---- 絵。100×100 の円いっぱいに、正面を向いた鳥 ---- */
  const INK = '#26312f', el = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`, pa = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const both = (fn) => fn(1) + `<g transform="matrix(-1 0 0 1 100 0)">${fn(1)}</g>`;
  const eyes = (r = 5, ring = '') => both(() => (ring ? el(31, 44, r * 1.75, r * 1.75, ring) : '') + el(31, 44, r, r, INK)) + el(33, 42, r * 0.34, r * 0.34, '#fff') + el(71, 42, r * 0.34, r * 0.34, '#fff');
  const wings = (c) => both(() => pa('M-2 46C14 50 20 66 14 88C4 84 -4 70 -2 46Z', c)), blush = both(() => `<ellipse cx="22" cy="56" rx="6" ry="4" fill="#f08a7a" fill-opacity=".45"/>`);
  const bill = (c, w = 7, h = 9) => pa(`M${50 - w} 50Q50 ${50 - h * 0.6} ${50 + w} 50Q50 ${50 + h * 1.5} ${50 - w} 50Z`, c);
  const FACE = {
    shimaenaga: ['#fff', wings('#5c4d4b') + el(50, 88, 26, 14, '#f4eeea') + blush + eyes(5) + bill(INK, 4, 6)],
    mejiro: ['#a5c243', el(50, 84, 32, 24, '#f3efdc') + el(50, 62, 18, 9, '#ecd84f') + wings('#7f9c2c') + eyes(5, '#fff') + bill('#4a4a48', 4, 7)],
    suzume: ['#efe3cf', pa('M0 0H100V34C84 40 66 32 50 38C34 32 16 40 0 34Z', '#96502f') + both(() => el(17, 58, 6.5, 6, INK)) + pa('M44 54H56L59 61Q50 67 41 61Z', INK) + wings('#7d5233') + eyes(5) + bill('#8b8d8c', 6, 7)],
    ruribitaki: ['#3a7fd4', el(50, 80, 27, 28, '#fbf8ee') + both(() => el(20, 80, 8, 15, '#f0953a')) + wings('#1f55a0') + both(() => pa('M22 34Q31 27 41 34L40 37Q31 31 23 37Z', '#e8f1fb')) + eyes(5) + bill('#3b3a3c', 4.5, 7)],
    yamagara: ['#d0703a', pa('M0 0H100V46C80 74 20 74 0 46Z', INK) + pa('M34 0H66C64 18 58 28 50 34C42 28 36 18 34 0Z', '#f6e6c4') + both(() => el(19, 52, 12, 9, '#f6e6c4')) + wings('#64748b') + eyes(5, '#4a5553') + bill('#8b949c', 5, 7)],
    kawasemi: ['#ee8432', pa('M0 0H100V34C82 44 66 30 50 36C34 30 18 44 0 34Z', '#1590a5') + both(() => [[14, 22], [27, 14], [40, 22], [30, 28]].map(([x, y]) => el(x, y, 2.6, 2.6, '#8fe6ea')).join('')) + el(50, 68, 15, 8, '#fff') + both(() => el(11, 52, 6, 8, '#fff')) + wings('#0c7187') + eyes(5.4) + bill('#30363a', 7, 15)],
    oshidori: ['#fbf3e2', pa('M34 0H66C70 18 60 30 50 36C40 30 30 18 34 0Z', '#2f7a5c') + both(() => pa('M2 50C14 50 28 56 38 66C30 78 14 80 2 72Z', '#e8792c')) + pa('M14 78C30 68 70 68 86 78V100H14Z', '#5b3a75') + both(() => pa('M22 74L28 72L36 100H29Z', '#fff')) + wings('#c98a46') + eyes(4.8) + bill('#d9402f', 8, 9)],
    toki: ['#fde6dc', pa('M50 18C76 18 84 36 78 54C70 68 30 68 22 54C16 36 24 18 50 18Z', '#d9402f') + both(() => pa('M8 28C14 12 28 4 42 4C30 12 22 20 18 34Z', '#fff6f0')) + wings('#f3a58c') + eyes(4.6, '#f6d36a') + pa('M44 50Q50 45 56 50C56 66 54 80 49 90C44 82 45 66 44 50Z', '#33383a') + el(49, 88, 2.4, 3.4, '#d9402f')],
    fukuro: ['#957b61', el(50, 82, 32, 26, '#eadfc9') + [[36, 78], [50, 84], [64, 78], [42, 92], [58, 92]].map(([x, y]) => `<path d="M${x} ${y}v5" stroke="#85694f" stroke-width="3.4" stroke-linecap="round"/>`).join('') + both(() => el(32, 43, 20, 21, '#f3ead9')) + both(() => pa('M50 26C44 18 30 14 14 20C28 20 40 26 48 36Z', '#6e5a47')) + wings('#725a45') + eyes(7) + bill('#dba53a', 5, 9)],
    tancho: ['#fff', pa('M0 40C10 66 30 74 50 74C70 74 90 66 100 40V62C88 84 70 88 50 88C30 88 12 84 0 62Z', INK) + pa('M24 14C34 0 66 0 76 14C66 24 34 24 24 14Z', '#e0402f') + blush + eyes(4.6) + bill('#a5a37c', 5.5, 13)],
    houou: ['#ee5a2a', el(50, 84, 33, 28, '#ffd257') + [[38, 74], [50, 80], [62, 74], [44, 90], [56, 90]].map(([x, y]) => `<path d="M${x - 4} ${y}q4 5 8 0" stroke="#f0912d" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')
      + both(() => pa('M50 34C36 30 20 20 14 4C30 4 44 14 50 34Z', '#3aa58c') + pa('M50 35C40 26 31 14 30 -2C42 2 49 16 50 35Z', '#f7a21f')) + pa('M50 36C42 24 42 10 50 -2C58 10 58 24 50 36Z', '#e23d5f') + el(50, 11, 3.6, 4.6, '#ffe08a')
      + both(() => el(31, 45, 13, 12, '#ffd257') + pa('M-2 44C16 48 24 66 16 92C4 86 -4 70 -2 44Z', '#f7a21f') + pa('M-2 58C10 62 15 74 11 90C2 84 -3 72 -2 58Z', '#e23d5f') + pa('M-2 72C5 75 8 82 7 90C1 86 -2 80 -2 72Z', '#3aa58c')) + blush + eyes(5.4) + bill('#c97a10', 6.5, 10)],
  };
  const art = (id) => `<svg viewBox="0 0 100 100" class="bird" aria-hidden="true"><clipPath id="puff-${id}"><circle cx="50" cy="50" r="49"/></clipPath><g clip-path="url(#puff-${id})"><circle cx="50" cy="50" r="50" fill="${FACE[id][0]}"/>${FACE[id][1]}</g><circle cx="50" cy="50" r="48.4" fill="none" stroke="#26312f" stroke-opacity=".28" stroke-width="2.4"/></svg>`;

  const Puff = { puff, KINDS, BOX, art };
  if (typeof module !== 'undefined' && module.exports) module.exports = Puff; else root.Puff = Puff;
})(typeof window !== 'undefined' ? window : globalThis);
