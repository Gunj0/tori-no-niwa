/* 景色と、場所の行き来。鳥・巣・えさ台をならべ、はらう・長押しする操作を受けとる */
(function () {
  'use strict';
  const C = window.Core, A = window.Art, { $, set, clock } = window.Dom;

  /* S: 進みぐあい。save(): 保存する。onHold(id): 鳥が長押しされた。onMove(): はらって場所が変わった */
  function create(S, { save, onHold, onMove }) {
    const FEEDERS = window.Areas.map((a) => a.feeder.at);
    $('world').innerHTML = A.SCENES.map((s, a) => `<div class="land" id="land${a}" style="left:${a * 100}%">${s}<div class="flock"><div class="feeder" style="left:${FEEDERS[a][0]}%;top:${FEEDERS[a][1]}%"></div></div><div class="nests"></div></div>`).join('');
    const lands = A.SCENES.map((s, a) => $('land' + a)), part = (a, c) => lands[a].querySelector('.' + c);
    const flocks = lands.map((l, a) => window.Flock.create({
      host: part(a, 'flock'), make: (id, st) => A.bird(id, st, true), size: (id) => A.SPOTS[id][2], name: (id) => C.BY_ID[id].name,
      home: (id) => ({ zone: window.Flock.HABITAT[id][0], x: A.SPOTS[id][0], y: A.SPOTS[id][1] }),
    }));
    const areaOf = (id) => C.areaOf(C.BY_ID[id]), flockOf = (id) => flocks[areaOf(id)];
    /* 場所は横にならんでいて、すべらせて行き来する。見えていない場所は止めておく。
       さいごの場所のつぎは、はじめの場所にもどる。pos は何画面ぶん動いたかで、場所のほうを行き先の位置へ置きなおす */
    const N = lands.length, turn = (n) => ((n % N) + N) % N;
    let area = S.area, pos = area, restT = 0; // area: いま見ている場所
    const restLands = () => lands.forEach((l, a) => { l.classList.toggle('away', a !== area); flocks[a].sleep(a !== area); });
    const restSoon = () => { clearTimeout(restT); restT = setTimeout(restLands, 900); };
    const peek = () => { clearTimeout(restT); for (const p of [pos - 1, pos + 1]) { const l = lands[turn(p)]; l.style.left = p * 100 + '%'; l.classList.remove('away'); } }; // 両どなりを見えるようにする
    const settle = () => { $('world').style.transform = `translateX(${-100 * pos}%)`; restSoon(); };
    function goArea(a, by = a - area) {
      if (a === area || !lands[a] || !C.areaOpen(S, a)) return;
      tipEnd();
      for (let p = Math.min(pos, pos + by); p <= Math.max(pos, pos + by); p++) { const l = lands[turn(p)]; l.style.left = p * 100 + '%'; l.classList.remove('away'); }
      lands.forEach((l, i) => { l.inert = i !== a; });
      area = a; pos += by; flocks[a].sleep(false); $('fx').innerHTML = ''; settle();
    }
    const toNext = (d) => goArea(turn(area + d), d); // となりへ
    function drawArea() {
      if (!C.areaOpen(S, area)) goArea(0);
      const name = $('place'); set(name, C.AREAS[area]); name.disabled = !C.areaOpen(S, 1); name.setAttribute('aria-label', C.AREAS[area] + (name.disabled ? '' : '。場所の一覧をひらく'));
      const o = $('spots'), at = C.areaOpen(S, 1) ? String(area) : ''; if (o.dataset.at !== at) { o.dataset.at = at; o.hidden = !at; o.innerHTML = lands.map((l, i) => `<i${i === area ? ' class="on"' : ''}></i>`).join(''); }
      for (const [id, d] of [['prev', -1], ['go', 1]]) { // その向きに、かえりそうなたまごがあれば印をつける
        const b = $(id), to = turn(area + d); b.hidden = !C.areaOpen(S, 1); if (b.hidden) continue;
        set(b, d < 0 ? '‹ ' + C.SHORT[to] : C.SHORT[to] + ' ›'); b.setAttribute('aria-label', C.AREAS[to] + 'へ行く');
        b.classList.toggle('dot', S.nests.some((n) => n.left <= 0 && C.nestArea(n) !== area && turn((C.nestArea(n) - area) * d) <= N / 2)); // 近いほうの向き
      }
    }
    lands.forEach((l, i) => { l.inert = i !== area; }); restLands();
    $('world').style.transition = 'none'; $('world').style.transform = `translateX(${-100 * pos}%)`; // さいごに見ていた場所から始める
    let sceneKey = '';
    function drawScene() {
      const time = C.dayPhase(Date.now()); if ($('scene').dataset.time !== time) $('scene').dataset.time = time;
      const ids = Object.keys(S.birds).sort();
      const fs = lands.map((l, a) => A.feederStage(C.facLv(S, a ? 'feeder' + (a + 1) : 'feeder'))), key = fs + '|' + ids.map((i) => i + C.stage(S.birds[i].lv)).join() + '|' + S.nests.map((n) => n.egg + (n.left > 0)).join() + C.nestCount(S);
      if (key === sceneKey) return;
      sceneKey = key;
      const focus = document.activeElement && document.activeElement.dataset.key;
      fs.forEach((f, a) => { const e = part(a, 'feeder'); if (e.dataset.stage !== String(f)) { e.dataset.stage = f; e.innerHTML = f ? A.feeder(f, a) : ''; } });
      flocks.forEach((f, a) => f.sync(ids.filter((id) => areaOf(id) === a).map((id) => ({ id, stage: C.stage(S.birds[id].lv) }))));
      lands.forEach((l, a) => { const mine = S.nests.map((n, i) => i).filter((i) => C.nestArea(S.nests[i]) === a);
      part(a, 'nests').innerHTML = A.NESTS.slice(0, C.nestCount(S)).map(([x, y], k) => {
        const i = mine[k], n = S.nests[i], pos = `style="left:${x / 8}%;top:${y / 6}%"`;
        if (!n) return `<div class="nest empty" ${pos}>${A.nest}</div>`;
        return `<button class="nest ${n.left > 0 ? 'warm' : 'ready'}" data-act="nest" data-i="${i}" data-key="n${i}" aria-label="${C.EGG_BY_ID[n.egg].name}${n.left > 0 ? 'をあたためる' : 'をかえす'}" ${pos}><span class="tag"></span>${A.egg(C.EGG_BY_ID[n.egg])}${A.nest}</button>`;
      }).join(''); });
      if (focus) { const f = document.querySelector(`[data-key="${focus}"]`); if (f) f.focus(); }
    }

    /* ---- 指の動き ---- */
    let press = null, longPressed = false;
    const release = () => { if (press) { clearTimeout(press.t); flockOf(press.id).hold(press.id, false); press = null; } };
    for (const l of lands) l.querySelector('.flock').addEventListener('pointerdown', (e) => {
      const b = e.target.closest('.perch'); release(); longPressed = false; if (!b || e.button) return;
      const id = b.dataset.id; flockOf(id).hold(id, true); // 押しているあいだは飛んでいかない
      press = { id, x: e.clientX, y: e.clientY, t: setTimeout(() => { longPressed = true; release(); onHold(id); }, 450) };
    });
    addEventListener('pointermove', (e) => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 14) release(); });
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    $('scene').addEventListener('contextmenu', (e) => { if (e.target.closest('.flock')) e.preventDefault(); });
    /* 横にはらうと、となりの場所へ。景色は指についてきて、少しだけなら元にもどる */
    let drag = null, dragged = false;
    $('scene').addEventListener('pointerdown', (e) => {
      tipEnd(); dragged = false;
      drag = e.isPrimary && !e.button && C.areaOpen(S, 1) ? { id: e.pointerId, x: e.clientX, y: e.clientY, on: false } : null;
    });
    addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const w = $('world'), dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if ($('pet').open || Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        const width = $('scene').clientWidth; release(); peek();
        Object.assign(drag, { on: true, w: width, x: e.clientX, from: -new DOMMatrix(getComputedStyle(w).transform).m41 / width, vx: 0, t: e.timeStamp, px: e.clientX }); // すべっている途中でも、そこからつかめる
        w.style.transition = 'none'; $('scene').classList.add('drag'); return;
      }
      const dt = e.timeStamp - drag.t; if (dt > 0) { drag.vx = 0.6 * (e.clientX - drag.px) / dt + 0.4 * drag.vx; drag.t = e.timeStamp; drag.px = e.clientX; }
      drag.at = Math.max(pos - 1, Math.min(pos + 1, drag.from - dx / drag.w)); w.style.transform = `translateX(${-100 * drag.at}%)`;
    });
    function drop(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return; const g = drag; drag = null; if (!g.on) return;
      dragged = true; setTimeout(() => { dragged = false; }, 60); // はらった指の下の鳥や巣は、おしたことにしない
      const w = $('world'), by = (g.at ?? g.from) - pos, v = e.timeStamp - g.t < 90 ? g.vx : 0, d = cancel ? 0 : Math.abs(v) > 0.35 ? (v < 0 ? 1 : -1) : Math.abs(by) > 0.22 ? Math.sign(by) : 0;
      $('scene').classList.remove('drag'); void w.offsetWidth; w.style.transition = 'transform .35s ease-out';
      if (d && d * by > 0) { S.swipeTip = C.TIP_MAX; toNext(d); onMove(); } else settle();
    }
    addEventListener('pointerup', (e) => drop(e)); addEventListener('pointercancel', (e) => drop(e, true));

    /* はじめのうちだけ、景色を少しずらして、はらえることを見せる */
    let tipWait = 0, tipAnim = null;
    function tipEnd() { if (!tipAnim) return; const a = tipAnim; tipAnim = null; a.cancel(); $('tip').hidden = true; restSoon(); }
    function tip() {
      if (tipWait < 0 || S.swipeTip >= C.TIP_MAX || !C.areaOpen(S, 1)) return;
      if (document.hidden || drag || document.querySelector('dialog[open]')) { tipWait = 0; return; }
      if (++tipWait < 6) return; // 1秒ほど落ちついてから
      tipWait = -1; S.swipeTip++; save(); peek();
      const T = (n, offset) => ({ transform: `translateX(${-100 * (pos + n)}%)`, offset, easing: 'ease-in-out' }), still = matchMedia('(prefers-reduced-motion: reduce)').matches, m = still ? 0 : 0.2;
      $('tip').hidden = false; $('tip').innerHTML = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 26V8a4 4 0 0 1 8 0v13l10 2.4c3 .8 5 3 4.600 6L35 38c-.8 5-4 8-9 8h-5c-4 0-6-1.500-8-4.500L5.500 31c-2-3 1.500-6 4-4Z" fill="#fff" stroke="#1f4037" stroke-width="2.4" stroke-linejoin="round"/></svg><span>横にはらうと、となりの場所へ</span>';
      tipAnim = $('world').animate([T(0, 0), T(m, 0.18), T(m, 0.3), T(0, 0.46), T(0, 0.54), T(m, 0.72), T(m, 0.84), T(0, 1)], { duration: 4200 });
      tipAnim.onfinish = tipEnd;
    }
    /* はらったあとや長押しのあとの、よけいなクリックか */
    function stray(e) {
      if (dragged && e.target.closest('#scene')) return true;
      if (longPressed) { longPressed = false; if (e.target.closest('.perch')) return true; }
      return false;
    }

    /* 場所の一覧 */
    const list = () => `<h2>どこへ行く？</h2><div class="places">${C.AREAS.map((name, a) => {
          const all = C.SPECIES.filter((s) => C.areaOf(s) === a), met = all.filter((s) => S.dex[s.id]), egg = S.nests.some((n) => n.left <= 0 && C.nestArea(n) === a);
          return `<button data-act="jump" data-id="${a}"${a === area ? ' aria-current="true"' : ''} class="${met.length ? '' : 'unk'}">${A.bird((met[0] || all[0]).id)}<span><b>${name}</b><small>${met.length} / ${all.length}種</small>${egg ? '<em>● たまご</em>' : ''}</span></button>`;
        }).join('')}</div><div class="acts"><button class="plain" data-act="close">とじる</button></div>`;
    const smooth = () => { $('world').style.transition = ''; };

    return {
      get area() { return area; },
      draw() {
        drawScene(); drawArea();
        document.querySelectorAll('.nests button').forEach((b) => { const n = S.nests[b.dataset.i]; if (n) set(b.firstChild, n.left > 0 ? clock(n.left) : 'かえる'); });
      },
      next(d) { smooth(); toNext(d); },
      go(a) { smooth(); goArea(a); },
      jump(a) { smooth(); const n = turn(a - area); goArea(a, n > N / 2 ? n - N : n); }, // 近いほうの向きにすべって行く
      stage: (a) => ({ flock: flocks[a], host: part(a, 'flock') }), busy: () => !!drag || !!tipAnim, // 場面を出すところと、いまは出さないほうがよいか
      at: (id) => flockOf(id).at(id),
      list, stray, tip,
    };
  }

  window.World = { create };
})();
