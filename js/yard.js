/* 庭づくりと、できごと。置いたものと時間帯と鳥がそろうと、庭で場面がはじまり、できごと帖にのこる */
(function () {
  'use strict';
  const C = window.Core, A = window.Art, { $, set, toast, dialog, close } = window.Dom;
  const STOP = 3600; // 1つのしぐさを見せる長さ（ミリ秒）
  const FX = {
    drop: '<svg viewBox="0 0 10 14"><path d="M5 0C8 5 10 7 10 9.5A5 4.5 0 0 1 0 9.5C0 7 2 5 5 0Z" fill="#a9def5"/></svg>', petal: '<svg viewBox="0 0 12 10"><path d="M0 5C2 0 9 -1 12 4C10 9 3 11 0 5Z" fill="#e0485a"/></svg>',
    leaf: '<svg viewBox="0 0 14 9"><path d="M0 5C3 0 10 0 14 4C10 9 3 9 0 5Z" fill="#d98a35"/></svg>', star: '<svg viewBox="0 0 12 12"><path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="#fff0a8"/></svg>', note: '♪', zzz: 'z',
  };
  const YARDS = window.Areas.map((a) => a.yard), at = ([x, y]) => `left:${x / 8}%;top:${y / 6}%`;
  const props = (ids) => ids.map((id) => { const t = C.ITEM_BY_ID[id], [box, art] = A.item(t.area, id), [x, y, w] = t.at; return `<div class="prop" data-item="${id}" style="${at([x, y])};width:${w}%;z-index:${t.front ? y : 0}"><svg viewBox="${box}" aria-hidden="true">${art}</svg></div>`; }).join('');
  const icon = (id) => { const [box, art] = A.item(C.ITEM_BY_ID[id].area, id); return `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`; };

  /* S: 進みぐあい。world: 景色。voice: 鳥の声 */
  function create(S, { world, voice, save }) {
    const layers = YARDS.map((y, a) => { if (!y) return null; const e = document.createElement('div'); e.className = 'props'; world.stage(a).host.prepend(e); return e; });
    let now = null, idle = 0, need = 0, drawn = '', timers = [];

    function draw() {
      const key = S.yard.join(); if (key === drawn) return; drawn = key;
      layers.forEach((e, a) => { if (e) e.innerHTML = props(S.yard.filter((id) => C.ITEM_BY_ID[id].area === a)); });
    }
    function stop() {
      if (!now) return; const { area, fx } = now; now = null; idle = 0;
      timers.forEach(clearTimeout); timers = []; world.stage(area).flock.release(); fx.remove();
    }
    function begin(sc) {
      const { flock, host } = world.stage(sc.area); if (!Object.keys(sc.cast).every((i) => flock.at(i))) return; // まだ庭に出ていない鳥がいる
      const fx = document.createElement('div'), ids = Object.keys(sc.cast), steps = Math.max(...ids.map((i) => sc.cast[i].length));
      fx.className = 'yardfx'; host.append(fx); now = { ...sc, fx, on: false };
      const go = (k) => {
        if (k === steps) { stop(); return; }
        flock.direct(Object.fromEntries(ids.map((i) => [i, sc.cast[i][Math.min(k, sc.cast[i].length - 1)]])), () => {
          if (!k) { // 全員が集まったら、帖にのこす
            now.on = true; now.fresh = !S.scenes[sc.id]; S.scenes[sc.id] = (S.scenes[sc.id] || 0) + 1; save();
            if (now.fresh) toast(`はじめてのできごと「${sc.name}」`);
            fx.innerHTML = sc.fx.flatMap(([kind, x, y]) => Array.from({ length: 7 }, (_, i) => `<i class="f-${kind}" style="${at([x + (i * 37 % 90) - 45, y + (i * 23 % 40) - 20])};animation-delay:${(i * 0.43).toFixed(2)}s">${FX[kind]}</i>`)).join('');
          }
          ids.forEach((i, n) => { const pose = (sc.cast[i][k] || [])[2]; if (pose === 'sing') voice(i, 'song'); else if (!k && !n && pose !== 'sleep') voice(i, 'call'); });
          timers.push(setTimeout(go, STOP, k + 1));
        });
      };
      go(0);
    }
    /* 0.2秒ごとに呼ばれる。条件がそろっていたら、少し待って場面をはじめる。初めての場面を先に見せる */
    function tick(dt) {
      draw();
      if (now) { if (world.area !== now.area || document.hidden || now.items.some((i) => !S.yard.includes(i)) || Object.keys(now.cast).some((i) => !S.birds[i])) stop(); return; }
      if (document.hidden || world.busy() || document.querySelector('dialog[open]')) return;
      const list = C.sceneReady(S, world.area, C.dayPhase(Date.now())); if (!list.length) { idle = 0; return; }
      const fresh = list.filter((s) => !S.scenes[s.id]); if (!idle) need = 40 + Math.random() * 30;
      if ((idle += dt) < (fresh.length ? 6 : need)) return;
      const from = fresh.length ? fresh : list; begin(from[Math.floor(Math.random() * from.length)]);
    }

    function toggle(id) {
      const t = C.ITEM_BY_ID[id];
      if (!S.own.includes(id)) {
        if (!C.buyItem(S, id)) { toast('木の実が足りません'); return; }
        if (C.yardToggle(S, id) === 'on') { idle = 0; draw(); }
        save(); toast(S.yard.includes(id) ? `${t.name}を買って、庭に置いた` : `${t.name}を買った。どれかを片づけると置けます`); return;
      }
      const r = C.yardToggle(S, id); if (r === 'full') { toast(`置けるのは${C.YARD_MAX}つまで。どれかを片づけると置けます`); return; }
      idle = 0; if (now && now.items.includes(id)) stop(); draw(); save();
      toast(r === 'on' ? `${t.name}を庭に置いた` : `${t.name}を片づけた`);
    }

    /* メニュー「にわ」の上に出すところ */
    const seen = (area) => C.SCENES.filter((s) => s.area === area && S.scenes[s.id]).length;
    const panel = (area) => (!YARDS[area] ? '' : `<section class="yard"><h3>庭づくり<small></small></h3><p class="lead">置いたもの、時間帯、庭にいる鳥しだいで、いろいろなできごとが起きます。</p>
      <div class="items">${C.ITEMS.filter((t) => t.area === area).map((t) => `<button data-act="item" data-id="${t.id}" data-key="item${t.id}" ${S.own.includes(t.id) ? `aria-pressed="${S.yard.includes(t.id)}"` : 'class="shop"'}>${icon(t.id)}<b>${t.name}</b><small>${t.note}</small>${S.own.includes(t.id) ? `<em class="put">${S.yard.includes(t.id) ? 'タップで片づける' : 'タップで置く'}</em>` : `<em>${A.NUT}${C.fmt(Math.ceil(C.itemCost(S, t.id)))}</em>`}</button>`).join('')}</div>
      <button class="plain book" data-act="book" data-key="book">できごと帖<b>${seen(area)} / ${C.SCENES.filter((s) => s.area === area).length}</b></button></section>`);
    const live = (p, area) => { const e = p.querySelector('.yard h3 small'); if (e) set(e, `${S.yard.filter((i) => C.ITEM_BY_ID[i].area === area).length} / ${C.YARD_MAX}　いまは${C.DAY_NAME[C.dayPhase(Date.now())]}`); p.querySelectorAll('.items .shop').forEach((b) => b.classList.toggle('poor', C.itemCost(S, b.dataset.id) > S.nuts)); };

    /* できごと帖。まだ見ていないものは、ヒントだけ */
    function book(area) {
      const list = C.SCENES.filter((s) => s.area === area);
      dialog(`<h2>できごと帖</h2><p>${seen(area)} / ${list.length}</p><div class="scenes">${list.map((s) => {
        const birds = Object.keys(s.cast), far = birds.filter((i) => !S.dex[i]).length;
        return S.scenes[s.id] ? `<button data-act="scene" data-id="${s.id}"><span class="cast">${birds.map((i) => A.bird(i)).join('')}</span><b>${s.name}</b></button>`
          : `<div class="unk"><b>？？？</b><span>${s.hint}</span>${far ? `<small>まだ出会っていない鳥が${far}種</small>` : ''}</div>`;
      }).join('')}</div><div class="acts">${close}</div>`);
    }
    function page(id) {
      const s = C.SCENE_BY_ID[id];
      dialog(`<h2>${s.name}</h2><div class="scene mini" data-time="${s.time[0]}">${A.SCENES[s.area]}<div class="flock">${props(s.items)}${Object.entries(s.cast).map(([i, [[x, y, , left]]]) => `<div class="perch${left ? ' left' : ''}" data-zone="${window.Flock.wetAt(i, x, y)}" style="${at([x, y])};width:${A.SPOTS[i][2]}%;z-index:${y}"><span class="face">${A.bird(i)}</span></div>`).join('')}</div></div>
        <p>${s.text}</p><p class="when">${s.items.map((i) => C.ITEM_BY_ID[i].name).join('・')}／${s.time.map((t) => C.DAY_NAME[t]).join('・')}／${S.scenes[id]}回</p><div class="acts"><button class="plain" data-act="book">帖にもどる</button>${close}</div>`);
    }
    return { tick, toggle, panel, live, book, page, caption: () => (now && now.on ? `<b>できごと</b>${now.name}。${now.text.split('。')[0]}。` : ''), get key() { return S.own.length + S.yard.join() + '|' + Object.keys(S.scenes).length; } };
  }
  window.Yard = { create };
})();
