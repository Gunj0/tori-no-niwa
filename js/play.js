/* ミニゲーム。木の実キャッチ（nuts）と、ツバメの空の旅（sky）。計算と画面を分けてある。おしくらことりの計算は puff.js */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), W = 400, GROUND = 376;

  /* ---- 木の実キャッチ：30秒。step は起きたことの一覧を返す ---- */
  function nuts(rnd = Math.random) {
    const g = { t: 0, left: 30, x: 200, dir: 1, items: [], score: 0, combo: 0, stun: 0, done: false };
    let wait = 0.2, lastX = 200;
    /* input: { x: 行きたい位置 または null, dir: 矢印キーの向き } */
    g.step = (dt, input) => {
      const ev = []; if (g.done) return ev;
      g.t += dt; g.left = Math.max(0, 30 - g.t); g.stun = Math.max(0, g.stun - dt);
      if (!g.stun) {
        const want = input.dir ? g.x + input.dir * 420 * dt : input.x == null ? g.x : input.x, d = clamp(want - g.x, -760 * dt, 760 * dt);
        g.x = clamp(g.x + d, 30, W - 30); if (Math.abs(d) > 0.8) g.dir = Math.sign(d);
      }
      const hard = g.t / 30, v = 180 + 170 * hard;
      if ((wait -= dt) <= 0 && g.left > 330 / v) {
        wait = 0.7 - 0.34 * hard;
        const r = rnd(), kind = g.t > 2.5 && r < 0.24 ? 'burr' : r > 0.93 ? 'gold' : 'nut';
        let x = clamp(lastX + (rnd() * 2 - 1) * 170, 28, W - 28);
        if (kind === 'burr') { if (Math.abs(x - lastX) < 80) x = lastX > 200 ? lastX - 80 : lastX + 80; } else lastX = x;
        g.items.push({ kind, x, y: -20, v: kind === 'gold' ? v * 1.2 : v, a: rnd() * 6 });
      }
      g.items = g.items.filter((i) => {
        const y0 = i.y; i.y += i.v * dt; i.a += dt * 2;
        if (y0 < 306 && i.y >= 290 && Math.abs(i.x - g.x) < (i.kind === 'burr' ? 26 : 31)) {
          if (i.kind === 'burr') { g.stun = 0.8; g.combo = 0; ev.push({ type: 'hit', x: i.x, y: 280, text: 'いたた！' }); return false; }
          const p = (i.kind === 'gold' ? 5 : 1) + Math.min(3, Math.floor(g.combo / 5)); g.combo++; g.score += p;
          ev.push({ type: i.kind === 'gold' ? 'gold' : 'get', x: i.x, y: 275, text: '+' + p }); return false;
        }
        if (i.y < GROUND) return true;
        if (i.kind !== 'burr') g.combo = 0;
        return false;
      });
      if (!g.left) { g.done = true; ev.push({ type: 'end' }); }
      return ev;
    };
    return g;
  }

  /* ---- ツバメの空の旅：3回ぶつかるまで ---- */
  const inside = (o, x, y, r) => { // 上下からのびる木（だ円）と、鳥（円）
    const dx = (x - o.x) / (o.w + r), a = (GROUND + 14 - y) / (o.low + r), b = y / (o.high + r);
    return dx * dx + a * a < 1 || (o.high > 0 && dx * dx + b * b < 1);
  };
  function sky(rnd = Math.random) {
    const g = { t: 0, x: 95, y: 190, vy: 0, dist: 0, bugs: 0, life: 3, safe: 0, trees: [], food: [], v: 150, score: 0, done: false };
    let next = 420, mid = 190;
    g.step = (dt, input) => {
      const ev = []; if (g.done) return ev;
      g.t += dt; g.safe = Math.max(0, g.safe - dt); g.v = Math.min(330, 150 + g.t * 2.8);
      g.vy = clamp(g.vy + (input.hold ? -640 : 520) * dt, -190, 205); g.y += g.vy * dt;
      if (g.y < 18 || g.y > GROUND - 14) { g.y = clamp(g.y, 18, GROUND - 14); g.vy = 0; }
      const dx = g.v * dt; g.dist += dx / 10; next -= dx;
      for (const o of g.trees) o.x -= dx; for (const f of g.food) f.x -= dx;
      if (next <= W + 60) {
        const gap = Math.max(115, 176 - g.t * 0.9), m0 = mid, space = Math.max(215, g.v * 1.05);
        mid = clamp(mid + (rnd() * 2 - 1) * 115, 30 + gap / 2, 350 - gap / 2);
        const both = rnd() < 0.3 + g.t / 90, x = next + space;
        g.trees.push({ x, w: 27, low: GROUND + 14 - (mid + gap / 2), high: both || mid > 230 ? mid - gap / 2 : 0, k: rnd() });
        for (let i = 1; i <= 3; i++) g.food.push({ x: next + space * i / 4, y: m0 + (mid - m0) * i / 4, gold: i === 2 && rnd() < 0.12, a: rnd() * 6 });
        next = x;
      }
      g.trees = g.trees.filter((o) => o.x > -60);
      g.food = g.food.filter((f) => {
        if (Math.hypot(f.x - g.x - 8, f.y - g.y) < 27) { const p = f.gold ? 50 : 10; g.bugs += p; ev.push({ type: f.gold ? 'gold' : 'get', x: f.x, y: f.y - 14, text: '+' + p }); return false; }
        return f.x > -20;
      });
      if (!g.safe && g.trees.some((o) => inside(o, g.x, g.y, 9))) {
        g.life--; g.safe = 1.6; ev.push({ type: 'hit', x: g.x, y: g.y - 26, text: 'いたた！' });
        if (!g.life) { g.done = true; ev.push({ type: 'end' }); }
      }
      g.score = Math.floor(g.dist) + g.bugs;
      return ev;
    };
    return g;
  }

  const Play = { nuts, sky, W, GROUND };
  if (typeof module !== 'undefined' && module.exports) { module.exports = Play; return; }

  /* ---- ここから画面 ---- */
  const A = root.Art, F = root.Puff, TAU = Math.PI * 2;
  /* SVGの絵を、一度だけ画像にしておく */
  function sprite(svg, size) {
    const c = document.createElement('canvas'), im = new Image(); c.width = c.height = size * 3;
    im.onload = () => c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const s = svg.replace(/^\s*<svg/, `<svg width="${size * 3}" height="${size * 3}"${svg.includes('xmlns=') ? '' : ' xmlns="http://www.w3.org/2000/svg"'}`);
    im.src = 'data:image/svg+xml,' + encodeURIComponent(s); return c;
  }
  const oval = (c, x, y, a, b, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); };
  const put = (c, im, x, y, s, a = 0, flip = 1) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(flip, 1); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore(); };

  const FONT = () => getComputedStyle(document.documentElement).fontFamily;
  function backdrop(c, P, far) {
    const g = c.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, P.sky1); g.addColorStop(1, P.sky2); c.fillStyle = g; c.fillRect(0, 0, W, W);
    oval(c, 325, 62, 24, 24, P.sun);
    c.globalAlpha = 0.75; for (let i = 0; i < 3; i++) { const x = ((i * 210 + 90 - far * 0.12) % 630 + 630) % 630 - 90, y = 58 + i * 38; oval(c, x, y, 34, 11, '#fff'); oval(c, x - 9, y - 9, 16, 13, '#fff'); oval(c, x + 12, y - 6, 13, 10, '#fff'); } c.globalAlpha = 1;
    for (const [k, col, y, h] of [[0.2, P.h1, 330, 70], [0.45, P.h2, 362, 58]]) for (let i = 0; i < 4; i++) oval(c, ((i * 190 - far * k) % 760 + 760) % 760 - 130, y, 150, h, col);
    c.fillStyle = P.g; c.fillRect(0, GROUND - 6, W, W);
  }
  const BURR = (c, x, y, a) => {
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#6d7a2c'; c.beginPath();
    for (let i = 0; i < 32; i++) { const r = i % 2 ? 10 : 17, t = i / 32 * TAU; c.lineTo(Math.cos(t) * r, Math.sin(t) * r); } c.fill(); oval(c, 0, 0, 10, 10, '#8d9a3d'); c.restore();
  };

  const GAMES = {
    nuts: {
      how: '指やマウスを左右に動かして、かごで木の実を受けとめよう。いがぐりにはご用心。続けて取ると点がふえます', keys: '左右の矢印キーでも動かせます',
      make: nuts, status: (g) => `のこり ${Math.ceil(g.left)}秒`,
      art: (b) => ({ bird: sprite(A.bird(b.id, b.stage), 92), nut: sprite(A.NUT, 32), gold: sprite(A.NUT.replaceAll('#c67a35', '#ffd23e').replaceAll('#6f4a2a', '#d99a06'), 38) }),
      draw(c, g, art, P, now) {
        backdrop(c, P, 0);
        for (const [x, y, r] of [[20, 8, 46], [95, -8, 44], [170, 2, 40], [250, -10, 46], [325, 0, 42], [392, 8, 44]]) oval(c, x, y, r, r * 0.8, x % 2 ? P.l1 : P.l2);
        for (const i of g.items) if (i.kind === 'burr') BURR(c, i.x, i.y, i.a); else {
          if (i.kind === 'gold') { c.globalAlpha = 0.35; oval(c, i.x, i.y, 24, 24, '#fff6b0'); c.globalAlpha = 1; } put(c, art[i.kind], i.x, i.y, i.kind === 'gold' ? 38 : 32, Math.sin(i.a) * 0.3);
        }
        c.globalAlpha = 0.18; oval(c, g.x, GROUND + 2, 30, 5, '#10251e'); c.globalAlpha = 1;
        put(c, art.bird, g.x, GROUND - 42 + (g.stun ? 3 : 0), 92, g.stun ? Math.sin(now / 30) * 0.12 : 0, g.dir);
        const y = GROUND - 82; c.fillStyle = '#a5713a'; c.beginPath(); c.moveTo(g.x - 31, y); c.lineTo(g.x + 31, y); c.quadraticCurveTo(g.x + 24, y + 22, g.x, y + 22); c.quadraticCurveTo(g.x - 24, y + 22, g.x - 31, y); c.fill();
        c.strokeStyle = '#7d5226'; c.lineWidth = 1.6; c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(g.x + i * 11, y); c.lineTo(g.x + i * 8, y + 20); } c.moveTo(g.x - 27, y + 9); c.lineTo(g.x + 27, y + 9); c.stroke();
        c.strokeStyle = '#c9925a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(g.x - 31, y); c.lineTo(g.x + 31, y); c.stroke();
      },
    },
    sky: {
      how: '押しているあいだは上へ、はなすと下へ。木をよけながら、虫を食べて遠くまで飛ぼう。3回ぶつかるとおしまい', keys: 'スペースキーでも飛べます',
      make: sky, status: (g) => '♥'.repeat(g.life) + '♡'.repeat(3 - g.life),
      art: () => ({ bird: sprite(A.bird('tsubame', 2), 58), wing: new Path2D('M60 56C58 32 42 8 12 -2C6 18 14 46 38 62Z') }),
      draw(c, g, art, P, now) {
        backdrop(c, P, g.dist * 10);
        for (const o of g.trees) {
          const col = o.k < 0.5 ? [P.l1, P.l2] : [P.l2, P.l1];
          c.fillStyle = P.bark; c.fillRect(o.x - 4, GROUND - 26, 8, 40);
          oval(c, o.x, GROUND + 14, o.w, o.low, col[0]); c.globalAlpha = 0.45; oval(c, o.x - 6, GROUND + 14, o.w * 0.5, o.low * 0.88, col[1]); c.globalAlpha = 1;
          if (o.high > 0) { oval(c, o.x, 0, o.w, o.high, col[0]); c.globalAlpha = 0.45; oval(c, o.x - 6, 0, o.w * 0.5, o.high * 0.88, col[1]); c.globalAlpha = 1; }
        }
        c.fillStyle = P.g; c.fillRect(0, GROUND, W, W);
        for (const f of g.food) {
          const y = f.y + Math.sin(now / 160 + f.a) * 3, s = f.gold ? 1.45 : 1; c.globalAlpha = 0.8; const w = 3 + Math.abs(Math.sin(now / 35 + f.a)) * 4;
          oval(c, f.x - 3 * s, y - 5 * s, 3 * s, w * s, '#fff'); oval(c, f.x + 3 * s, y - 5 * s, 3 * s, w * s, '#fff'); c.globalAlpha = 1; oval(c, f.x, y, 6.5 * s, 4 * s, f.gold ? '#ffcf2e' : '#3a2f2a');
        }
        if (g.safe && Math.floor(now / 90) % 2) return;
        c.save(); c.translate(g.x, g.y); c.rotate(clamp(g.vy / 420, -0.45, 0.45)); c.drawImage(art.bird, -29, -31, 58, 58);
        c.scale(0.58, 0.58); c.translate(-50, -53); c.translate(48, 57); c.scale(1, Math.sin(now / (g.vy < 0 ? 38 : 110)) * 0.75 + 0.15); c.translate(-48, -57); c.fillStyle = '#1c3158'; c.fill(art.wing); c.restore();
      },
    },
    puff: {
      how: '左右に動かして、はなすと鳥が落ちます。同じ鳥がくっつくと、ひとまわり大きな鳥に。点線の上まで積みあがるとおしまい', keys: '左右の矢印キーで動かし、スペースキーで落とせます', long: true,
      make: F.puff, status: (g) => `鳥 ${g.birds.length}羽`,
      art: () => F.KINDS.map((k) => sprite(F.art(k.id), k.r * 2)),
      draw(c, g, art, P, now) {
        const { l, r, floor, line, hand } = F.BOX, bird = (k, x, y, R, a = 0) => put(c, art[k], x, y, R * 2, a);
        backdrop(c, P, 0);
        c.fillStyle = 'rgba(255,250,238,.82)'; c.fillRect(l, line - 22, r - l, floor - line + 22);
        c.fillStyle = '#8d6238'; c.beginPath(); c.roundRect(l - 9, line - 26, 9, floor - line + 36, 4); c.roundRect(r, line - 26, 9, floor - line + 36, 4); c.roundRect(l - 9, floor, r - l + 18, 10, 4); c.fill();
        const hot = g.danger > 0.25; c.strokeStyle = hot ? '#d9402f' : '#b99a6a'; c.globalAlpha = hot ? 0.6 + 0.4 * Math.sin(now / 70) : 0.8; c.lineWidth = hot ? 4 : 2; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(l, line); c.lineTo(r, line); c.stroke();
        if (!g.done) { // 落とす鳥と、落ちる先
          c.globalAlpha = 0.35; c.strokeStyle = '#5a6b62'; c.lineWidth = 2; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(g.x, hand); c.lineTo(g.x, floor); c.stroke();
          c.globalAlpha = g.wait ? 0.35 : 1; bird(g.now, g.x, hand, F.KINDS[g.now].r);
        }
        c.setLineDash([]); c.globalAlpha = 1;
        for (const b of g.birds) bird(b.k, b.x, b.y, b.r, b.a);
        // 右のらん：つぎの鳥と、そだつ順番
        c.fillStyle = 'rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(338, 8, 56, 70, 10); c.roundRect(338, 86, 56, 306, 10); c.fill();
        c.fillStyle = '#26312f'; c.textAlign = 'center'; c.font = `700 13px ${FONT()}`; c.fillText('つぎ', 366, 24); bird(g.next, 366, 52, F.KINDS[g.next].r * 0.8);
        art.forEach((x, k) => { const y = 103 + k * 27.2; c.globalAlpha = k <= g.best ? 1 : 0.35; bird(k, 366, y, 11.5); if (k) { c.fillStyle = '#8a9a92'; c.beginPath(); c.moveTo(362.5, y - 15.4); c.lineTo(369.5, y - 15.4); c.lineTo(366, y - 12); c.fill(); } }); c.globalAlpha = 1;
      },
    },
  };

  /* o: { id, title, birds:[{id,name,stage}], pick, info(): 始める前の一言, sound(種類, 鳥), finish(点): 結果の一言 } */
  Play.open = (o) => {
    const dlg = document.getElementById('play'), G = GAMES[o.id]; if (dlg.open) return;
    dlg.innerHTML = `<div class="photo game"><canvas tabindex="0" role="img" aria-label="${o.title}。${G.keys}"></canvas><div class="card" aria-live="polite"></div></div>
      <div class="petbar"><h2 class="pt">0てん</h2><span class="st"></span><button class="buy">とじる</button></div>`;
    const q = (s) => dlg.querySelector(s), cv = q('canvas'), c = cv.getContext('2d'), area = q('.photo'), card = q('.card');
    const css = getComputedStyle(document.getElementById('scene')), P = {}; for (const k of ['sky1', 'sky2', 'h1', 'h2', 'g', 'sun', 'l1', 'l2', 'bark']) P[k] = css.getPropertyValue('--' + k).trim();
    let bird = o.birds.find((b) => b.id === o.pick) || o.birds[0], art = G.art(bird), g = G.make(), mode = 'ready', ready = 0, last = null, raf, pops = [];
    const input = { x: null, dir: 0, hold: false, drop: false }, calm = () => { input.x = null; input.dir = 0; input.hold = input.drop = false; };
    const text = (el, t) => { if (el.textContent !== t) el.textContent = t; };
    const show = (html, label, act) => { card.innerHTML = html + `<button class="buy wide go">${label}</button>`; card.hidden = false; card.querySelector('.go').onclick = act; };
    const begin = () => { g = G.make(); pops = []; ready = 1.2; mode = 'play'; card.hidden = true; calm(); cv.focus({ preventScroll: true }); };
    function intro() {
      mode = 'ready';
      show(`<h2>${o.title}</h2><p>${G.how}。</p>${o.birds.length > 1 ? `<div class="who" role="group" aria-label="遊ぶ鳥">${o.birds.map((b) => `<button data-bird="${b.id}" aria-label="${b.name}" aria-pressed="${b === bird}">${A.bird(b.id, b.stage)}</button>`).join('')}</div>` : ''}<p class="info">${o.info()}</p>`, 'はじめる', begin);
      card.querySelectorAll('[data-bird]').forEach((b) => { b.onclick = () => {
        bird = o.birds.find((x) => x.id === b.dataset.bird); art = G.art(bird); card.querySelectorAll('[data-bird]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      }; });
    }
    const end = () => { mode = 'end'; calm(); show(`<h2>${g.score}てん</h2>${o.finish(g.score)}`, 'もういちど', begin);
      const b = card.querySelector('.go'); b.disabled = true; // 連打のいきおいで押してしまわないように
      setTimeout(() => { if (b.isConnected) { b.disabled = false; b.focus({ preventScroll: true }); } }, 700);
    };
    const pause = () => { if (mode !== 'play') return; mode = 'pause'; calm(); show(`<h2>ひとやすみ</h2>${G.long && g.score ? '<p>「ここでおわる」で、いまの点のごほうびがもらえます。</p><button class="plain stop">ここでおわる</button>' : ''}`, 'つづける', () => { mode = 'play'; ready = 0.8; card.hidden = true; cv.focus({ preventScroll: true }); });
      const b = card.querySelector('.stop'); if (b) b.onclick = end; card.querySelector('.go').focus({ preventScroll: true }); };
    // 長く遊ぶゲームは、うっかり閉じて点をなくさないように、まず休む
    const leave = () => { if (G.long && mode === 'play' && g.score) pause(); else dlg.close(); };

    const at = (e) => { const b = cv.getBoundingClientRect(); return (e.clientX - b.left) / b.width * W; };
    area.onpointerdown = (e) => { if (mode !== 'play' || e.button) return; area.setPointerCapture(e.pointerId); input.hold = true; input.x = at(e); };
    area.onpointermove = (e) => { if (mode === 'play') input.x = at(e); };
    area.onpointerup = () => { input.drop = input.hold; input.hold = false; }; area.onpointercancel = () => { input.hold = false; };
    area.oncontextmenu = (e) => e.preventDefault();
    const key = (e, on) => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) { if (on) { input.dir = d; input.x = null; } else if (input.dir === d) input.dir = 0; } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') { input.hold = on; if (on && !e.repeat) { input.drop = true; if (G.long) input.x = null; } } else return;
      e.preventDefault();
    };
    cv.onkeydown = (e) => key(e, true); cv.onkeyup = (e) => key(e, false); cv.onblur = calm;
    const hidden = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', hidden);

    function frame(now) {
      const dt = last === null ? 0 : clamp((now - last) / 1000, 0, 0.033); last = now;
      if (mode === 'play') {
        if (ready > 0) { ready -= dt; input.drop = false; }
        else for (const e of g.step(dt, input)) { o.sound(e.type, e.bird || bird.id); if (e.text) pops.push({ ...e, t: 0 }); }
      }
      const s = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (s && cv.width !== s) cv.width = cv.height = s;
      c.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0); G.draw(c, g, art, P, now);
      c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#1c332c'; c.fillStyle = '#fff';
      const word = (t, x, y, z) => { c.font = `700 ${z}px ${FONT()}`; c.lineWidth = z / 5; c.strokeText(t, x, y); c.fillText(t, x, y); };
      pops = pops.filter((p) => (p.t += dt) < 0.7); for (const p of pops) word(p.text, clamp(p.x, 40, W - 40), p.y - p.t * 40, p.type === 'gold' ? 22 : 16);
      if (mode === 'play' && ready > 0) word('よーい…', W / 2, 170, 34);
      else if (mode === 'play' && g.combo >= 5) word(`${g.combo}れんぞく`, W / 2, 84, 16);
      text(q('.pt'), g.score + 'てん'); text(q('.st'), G.status(g));
      if (g.done && mode === 'play') end();
      raf = requestAnimationFrame(frame);
    }
    dlg.showModal(); intro(); card.querySelector('.go').focus({ preventScroll: true }); raf = requestAnimationFrame(frame);
    dlg.addEventListener('close', () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', hidden); dlg.innerHTML = ''; }, { once: true });
    q('.petbar button').onclick = leave; dlg.oncancel = (e) => { if (e.target === dlg && G.long && mode === 'play' && g.score) { e.preventDefault(); pause(); } };
  };
  root.Play = Play;
})(typeof window !== 'undefined' ? window : globalThis);
