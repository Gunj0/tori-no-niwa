/* 下（広い画面では右）のメニュー。そだてる・たまご・にわ・ずかん・あそぶ */
(function () {
  'use strict';
  const C = window.Core, A = window.Art, { fmt, fmtTime } = C, { $, set, pats, starText } = window.Dom;
  const STAGE = ['ひな', '若鳥', '成鳥'];
  const TABS = [['birds', 'そだてる'], ['eggs', 'たまご'], ['garden', 'にわ'], ['dex', 'ずかん'], ['play', 'あそぶ']];

  /* S: 進みぐあい。onTab(): 矢印キーでメニューが変わった */
  function create(S, onTab, yard) {
    let tab = TABS.some((t) => t[0] === S.tab) ? S.tab : 'birds', area = 0, want = 1, find = '', live = []; // さいごに見ていたメニューから始める。want: まとめてあげる回数。live: 数字だけを書きかえる関数

    const cost = (n) => A.NUT + fmt(Math.ceil(n));
    const buyBtn = (act, id, label) => `<button class="buy" data-act="${act}" data-id="${id}" data-key="${act}${id}"><span>${label}</span><span class="c"></span></button>`;
    function liveBuy(btn, fn) {
      let last = '';
      live.push(() => {
        const r = fn(); btn.disabled = !r.ok;
        const k = r.label + '|' + r.cost; if (k === last) return; last = k;
        if (r.label) btn.firstElementChild.textContent = r.label;
        btn.lastElementChild.innerHTML = r.cost;
      });
    }
    const eggs = () => C.EGGS.filter((e) => C.areaOf(e) === area); // いま見ている場所におけるたまごだけ
    const mine = () => C.SPECIES.filter((s) => S.birds[s.id] && C.areaOf(s) === area).sort((x, y) => x.r - y.r).map((s) => s.id); // いま見ている場所の鳥だけ。レア度順
    const facs = () => C.FACILITIES.filter((f) => C.areaOpen(S, C.areaOf(f)));
    const here = () => S.dexHere && C.areaOpen(S, 1); // 図鑑を、いま見ている場所だけにしているか
    const PANELS = {
      birds: {
        key: () => area + mine().join() + want + S.auto + mine().map((i) => C.stage(S.birds[i].lv) + '' + S.dex[i]).join(),
        draw(p) {
          const ids = mine();
          if (!ids.length && !area) { p.innerHTML = '<p class="lead">まだ鳥がいません。巣にあるたまごをタップすると、はやくかえります。</p>'; return; }
          p.innerHTML = `<div class="seg"><span>まとめて</span>${[[1, '1回'], [10, '10回'], ['max', 'あるだけ']].map(([v, t]) => `<button data-act="want" data-id="${v}" data-key="w${v}" aria-pressed="${want === v}">${t}</button>`).join('')}
          <button class="push" data-act="auto" data-key="auto" aria-pressed="${S.auto}">自動ごはん</button></div>` + (ids.length ? '' : `<p class="lead">${C.AREAS[area]}には、まだ鳥がいません。「たまご」でむかえましょう。</p>`) +
            ids.map((id) => {
              const s = C.BY_ID[id];
              return `<div class="row" data-row="${id}"><div class="pic">${A.bird(id, C.stage(S.birds[id].lv))}</div><div><h3>${s.name}<small class="lv"></small></h3><p>${starText(C.stars(S, id))} <span class="q"></span></p><p class="nx"></p></div>${buyBtn('feed', id, 'ごはん')}</div>`;
            }).join('');
          ids.forEach((id) => {
            const r = p.querySelector(`[data-row="${id}"]`), f = (c) => r.querySelector(c);
            live.push(() => {
              const lv = S.birds[id].lv, st = C.stage(lv);
              set(f('.lv'), `Lv.${lv} ${STAGE[st]}`); set(f('.q'), `毎秒 ${fmt(C.birdRate(S, id))}`);
              const next = st === 0 ? [C.YOUNG, '若鳥に'] : [(Math.floor(lv / 10) + 1) * 10, '木の実1.5倍'];
              if (st === 1 && next[0] > C.ADULT) next.splice(0, 2, C.ADULT, '成鳥に');
              set(f('.nx'), `Lv.${next[0]}で${next[1]}`);
            });
            liveBuy(f('.buy'), () => { const q = C.feedPlan(S, id, want); return { ok: q.cost <= S.nuts, label: `ごはん×${q.n}`, cost: cost(q.cost) }; });
          });
        },
      },
      eggs: {
        key: () => area + '' + C.areaOpen(S, 1) + C.legendReady(S, area) + '' + C.facLv(S, 'warm'),
        draw(p) {
          p.innerHTML = '<p class="lead"></p>' + eggs().map((e) => {
            const o = C.oddsOf(S, e.id).map((v, r) => (v ? `<span class="odds r${r}">${C.RARITY[r].name}${Math.round(v * 100)}%</span>` : '')).filter(Boolean).join(' ');
            return `<div class="row"><div class="pic">${A.egg(e)}</div><div><h3>${e.name}</h3><p>${fmtTime(C.eggTime(S, e.id))}でかえる</p><p>${o}</p></div>${buyBtn('egg', e.id, 'むかえる')}</div>`;
          }).join('') + '<p class="lead" style="margin-top:14px">同じ鳥がかえると★がつき、集める木の実が25%ずつふえます（★20まで）。</p>';
          live.push(() => set(p.firstElementChild, `${C.areaOpen(S, 1) ? C.AREAS[area] + 'の' : ''}巣のあき ${C.nestFree(S, area)} / ${C.nestCount(S)}。巣のたまごはタップで1秒はやまります。${C.areaOpen(S, 1) ? 'ほかの場所のたまごは、その場所へ行くとえらべます。' : ''}`));
          eggs().forEach((e) => liveBuy(p.querySelector(`[data-id="${e.id}"]`), () => {
            const c = C.eggCost(S, e.id), full = C.nestFree(S, C.areaOf(e)) < 1;
            return { ok: !full && c <= S.nuts, label: full ? '巣がいっぱい' : 'むかえる', cost: cost(c) };
          }));
        },
      },
      garden: {
        key: () => area + yard.key + facs().map((f) => C.facLv(S, f.id)).join(),
        draw(p) {
          live.push(() => yard.live(p, area));
          p.innerHTML = yard.panel(area) + facs().map((f) => {
            const l = C.facLv(S, f.id), max = l >= f.max;
            return `<div class="row noimg"><div><h3>${f.name}<small>Lv.${l}</small></h3><p>いま：${f.text(l)}</p>${max ? '' : `<p>つぎ：${f.text(l + 1)}</p>`}</div>${max ? '<p>完成</p>' : buyBtn('fac', f.id, l ? '手入れする' : 'つくる')}</div>`;
          }).join('');
          facs().forEach((f) => { const b = p.querySelector(`[data-act=fac][data-id="${f.id}"]`); if (b) liveBuy(b, () => { const c = C.facCost(S, f.id); return { ok: c <= S.nuts, label: '', cost: cost(c) }; }); });
        },
      },
      play: {
        key: () => JSON.stringify(S.play) + C.PLAYS.map((g) => C.playOpen(S, g.id)),
        draw(p) {
          p.innerHTML = `<p class="lead">点に合わせて木の実がもらえます。何度遊んでも、そのたびにもらえます。もらった木の実は、自動ごはんでは使いません。</p>` + C.PLAYS.map((g) => {
            const ok = C.playOpen(S, g.id), best = S.play.best[g.id];
            return `<div class="row"><div class="pic">${g.solo ? window.Puff.art('shimaenaga') : g.bird ? A.bird(g.bird) : A.NUT}</div><div><h3>${g.name}</h3><p>${g.note}</p><p>${ok ? `<span class="odds">${best ? `さいこう ${best}てん` : 'まだ遊んでいません'}</span>` : `${g.bird ? C.BY_ID[g.bird].name : '鳥'}をむかえると遊べます`}</p></div><button class="buy" data-act="play" data-id="${g.id}" data-key="play${g.id}" aria-label="${g.name}で遊ぶ" ${ok ? '' : 'disabled'}>あそぶ</button></div>`;
          }).join('');
        },
      },
      dex: {
        key: () => JSON.stringify([S.dex, S.full, here() && area, C.areaOpen(S, 1) && C.AREAS[area]]),
        draw(p) {
          p.innerHTML = `<div class="find"><input type="search" data-key="find" value="" placeholder="名前・場所・レア度でさがす" aria-label="図鑑をさがす" autocomplete="off" enterkeyhint="search">${C.areaOpen(S, 1) ? `<div class="seg">${[['', 'すべての場所'], ['1', `${C.AREAS[area]}だけ`]].map(([v, t]) => `<button data-act="dexHere" data-id="${v}" data-key="here${v}" aria-pressed="${here() === !!v}">${t}</button>`).join('')}</div>` : ''}<p role="status"></p></div>` + C.AREAS.map((name, a) => ({ name, list: C.SPECIES.filter((s) => C.areaOf(s) === a).sort((x, y) => x.r - y.r), open: here() ? a === area : C.areaOpen(S, a) })).filter((g) => g.open).map((g) => `<p class="lead">${C.areaOpen(S, 1) ? `<b>${g.name}</b> ` : ''}出会った鳥 ${g.list.filter((s) => S.dex[s.id]).length} / ${g.list.length} 種</p><div class="dex">` + g.list.map((s) =>
            `<button class="${S.dex[s.id] ? '' : 'unk'}" data-act="dex" data-id="${s.id}" data-key="d${s.id}">${S.dex[s.id] ? pats(C.bond(S, s.id).n) : ''}${A.bird(s.id)}${S.dex[s.id] ? s.name : '？？？'} ${starText(C.stars(S, s.id))}<small class="r${s.r}">${C.RARITY[s.r].name}</small></button>`).join('') + '</div>').join('');
          p.querySelector('.find input').value = find; sift();
        },
      },
    };
    document.querySelector('.tabs').innerHTML = TABS.map(([id, t]) => `<button role="tab" id="t-${id}" aria-controls="panel" data-act="tab" data-id="${id}"><span>${t}</span></button>`).join('');
    document.querySelector('.tabs').addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      tab = TABS[(TABS.findIndex((t) => t[0] === tab) + d + TABS.length) % TABS.length][0]; onTab(); $('t-' + tab).focus();
    });

    /* 図鑑を、さがす言葉に合う鳥だけにする。まだ出会っていない鳥は、名前では見つからない */
    function sift() {
      const p = $('panel'), hit = C.finder(find), on = !!find.trim(); let n = 0;
      for (const g of p.querySelectorAll('.dex')) {
        let any = 0;
        for (const b of g.children) { const s = C.BY_ID[b.dataset.id], ok = hit(S.dex[s.id] ? s.name : '', C.AREAS[C.areaOf(s)], C.RARITY[s.r].name); b.hidden = !ok; any += ok; }
        g.hidden = g.previousElementSibling.hidden = !any; n += any;
      }
      set(p.querySelector('.find p'), !on ? '' : n ? `${n}種みつかりました` : (here() ? `${C.AREAS[area]}では、` : '') + 'みつかりませんでした。まだ出会っていない鳥は、名前ではさがせません。');
    }
    $('panel').addEventListener('input', (e) => { if (e.target.closest('.find')) { find = e.target.value; sift(); } });
    $('panel').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.target.closest('.find')) e.target.blur(); }); // スマホのキーボードをしまう

    let panelKey = '', shown = '';
    function draw(at) { // at: いま見ている場所
      area = at;
      const P = PANELS[tab], key = tab + '|' + P.key(), p = $('panel');
      if (key !== panelKey) {
        const focus = p.contains(document.activeElement) && document.activeElement.dataset.key;
        panelKey = key; live = []; P.draw(p); p.setAttribute('aria-labelledby', 't-' + tab);
        if (focus) { const f = p.querySelector(`[data-key="${focus}"]`); if (f) f.focus({ preventScroll: true }); }
      }
      live.forEach((f) => f());
      if (shown !== tab + area) { // メニューや場所を変えたら、一覧は先頭から見せる。景色が見えているときは動かさない
        const y = p.parentNode.offsetTop - document.querySelector('.top').offsetHeight;
        if (shown && scrollY > y) scrollTo(0, y);
        shown = tab + area;
      }
      const hint = {
        birds: mine().some((i) => C.feedPlan(S, i, 1).cost <= S.nuts), eggs: eggs().some((e) => C.nestFree(S, C.areaOf(e)) > 0 && C.eggCost(S, e.id) <= S.nuts),
        garden: facs().some((f) => C.facLv(S, f.id) < f.max && C.facCost(S, f.id) <= S.nuts),
      };
      TABS.forEach(([id]) => { const b = $('t-' + id); b.setAttribute('aria-selected', id === tab); b.tabIndex = id === tab ? 0 : -1; b.firstChild.classList.toggle('dot', id !== tab && !!hint[id]); });
    }

    return { draw, get tab() { return tab; }, set tab(t) { tab = t; }, get want() { return want; }, set want(n) { want = n; } };
  }

  window.Menu = { STAGE, create };
})();
