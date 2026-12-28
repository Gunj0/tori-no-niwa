/* 画面と操作 */
(function () {
  'use strict';
  // 場所のデータが1つでも欠けたまま始めると、その場所の鳥が保存から消えてしまう
  if ((window.Areas || []).length !== document.querySelectorAll('script[src^="areas/"]').length) {
    document.body.textContent = '読みこみに失敗しました。通信を確かめて、開きなおしてください。'; throw new Error('areas/ の読みこみに失敗');
  }
  const C = window.Core, A = window.Art;
  const $ = (id) => document.getElementById(id);
  const { fmt, fmtTime } = C;
  const STAGE = ['ひな', '若鳥', '成鳥'];
  const TABS = [['birds', 'そだてる'], ['eggs', 'たまご'], ['garden', 'にわ'], ['dex', 'ずかん'], ['play', 'あそぶ']];
  let tab = 'birds', want = 1, find = '', live = [], stopped = false, S; // stopped: ほかのタブに代わった、または消している途中

  /* ---- 保存 ---- */
  const disk = () => { try { return window.localStorage; } catch (e) { return null; } }; // 使えない設定だと、さわるだけで止まる
  const store = window.Store.open(disk(), (raw) => C.sanitize(raw, Date.now()), Date.now().toString(36) + Math.random().toString(36).slice(2));
  S = store.state || C.newState(Date.now());
  if (TABS.some((t) => t[0] === S.tab)) tab = S.tab; // さいごに見ていたメニューから始める
  let area = S.area; // いま見ている場所
  function save() { S.area = area; S.tab = tab; if (!stopped && !store.save(S)) yieldTab(); }
  /* ほかのタブで開かれたら、こちらは止まる。両方で進めると、互いの進みぐあいを消しあってしまう */
  function yieldTab() {
    if (stopped) return; stopped = true;
    for (const d of document.querySelectorAll('dialog[open]')) d.close();
    dialog('<h2>ほかのタブで開いています</h2><p>進みぐあいを守るため、このタブは止めました。</p><div class="acts"><button class="buy wide" data-act="reload">このタブで遊ぶ</button></div>'); bgm();
  }

  /* ---- 音 ---- */
  let ac;
  function audio() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); return ac; }
  /* 鳥の声。mood: call（短い声） song（さえずり） chip（ひと声）。鳴き声のカナを返す */
  function voice(id, mood = 'call', vol = 0.06, stage = S.birds[id] ? C.stage(S.birds[id].lv) : 2) {
    const v = window.Voice.pick(id, mood, stage);
    if (S.sound) try { window.Voice.play(audio(), v, vol * S.sound / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ }
    return v.name;
  }
  /* BGM。ブラウザの決まりで、画面に一度さわるまでは音を出せない */
  let woke = false;
  function bgm() {
    if (!woke) return;
    const on = S.bgm && !document.hidden && !stopped;
    try { if (on) audio(); window.Music.set(ac, on ? ($('play').open ? 'play' : String(area)) : null, S.bgm / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ }
  }
  for (const t of ['pointerup', 'keydown']) document.addEventListener(t, () => { if (!woke) { woke = true; bgm(); } }, true);
  /* 知らせの音 */
  function chirp(seed, n = 2, vol = 0.05) {
    if (!S.sound) return; vol *= S.sound / C.VOLUME;
    try {
      audio();
      for (let i = 0; i < n; i++) {
        const t = ac.currentTime + i * 0.11, o = ac.createOscillator(), g = ac.createGain(), f = 1500 + (seed * 397) % 1700;
        o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (1.25 + (seed % 3) * 0.12), t + 0.04); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.09);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.11);
      }
    } catch (e) { /* 音が出せなくても問題ない */ }
  }

  /* たまごがかえる場面の音。ひびのたびに高くなり、割れるとレア度に応じた和音が鳴る */
  function tones(list, vol) { // [何秒後, 高さHz, 長さ秒, すべらせる先Hz]
    if (!S.sound) return; vol *= S.sound / C.VOLUME;
    try {
      audio();
      for (const [at, f, len, to] of list) {
        const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle';
        o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
      }
    } catch (e) { /* 音が出せなくても問題ない */ }
  }
  const NOTE = [523, 659, 784, 1047, 1319, 1568, 2093], FANFARE = [[0, 2], [0, 1, 2], [0, 1, 2, 3], [0, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]];
  function hatchSound(kind, r) {
    if (kind === 'beat') tones([[0, NOTE[r], 0.16], [0.07, NOTE[r + 1], 0.22]], 0.045);
    else if (kind === 'hold') tones([[0, 196, r === 4 ? 1.1 : 0.8, r === 4 ? 1047 : 784]], 0.035);
    else tones([...FANFARE[r].map((n, i) => [i * 0.08, NOTE[n], 0.35 + r * 0.08]), ...(r > 2 ? [0, 2, 3, 4].map((n) => [FANFARE[r].length * 0.08 + 0.06, NOTE[n], 1.1 + (r - 3) * 0.6]) : [])], r > 2 ? 0.032 : 0.04);
  }

  /* クラッカーの「パン」。短い雑音 */
  function crackle() {
    if (!S.sound) return;
    try {
      audio();
      const n = ac.sampleRate * 0.16 | 0, buf = ac.createBuffer(1, n, ac.sampleRate), x = buf.getChannelData(0), src = ac.createBufferSource(), g = ac.createGain();
      for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9);
      src.buffer = buf; g.gain.value = 0.12 * S.sound / C.VOLUME; src.connect(g).connect(ac.destination); src.start();
    } catch (e) { /* 音が出せなくても問題ない */ }
  }

  /* ---- 小物 ---- */
  let toastT;
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
  function float(x, y, m) {
    const e = document.createElement('span'); e.textContent = m; e.style.left = x + '%'; e.style.top = y + '%';
    $('fx').append(e); setTimeout(() => e.remove(), 1000);
  }
  function dialog(html) { const d = $('dlg'); d.innerHTML = html; if (!d.open) d.showModal(); }
  const close = '<button class="buy wide" data-act="close">とじる</button>';
  const pats = (n) => `<span class="pats${n ? '' : ' none'}" role="img" aria-label="なでた回数 ${fmt(n)}回">♥${fmt(n)}</span>`; // 図鑑の右上に出す、なでた回数
  const starText = (n) => (n ? `<span class="stars-t">★${n}</span>` : '');
  const clock = (t) => { t = Math.ceil(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const set = (el, t) => { if (el.textContent !== t) el.textContent = t; };

  /* ---- 庭 ---- */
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
  let pos = area, restT = 0;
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
      set(b, d < 0 ? '‹ ' + C.AREAS[to] : C.AREAS[to] + ' ›'); b.setAttribute('aria-label', C.AREAS[to] + 'へ行く');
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

  /* ---- めあて ---- */
  function goal() {
    const birds = Object.values(S.birds), top = Math.max(0, ...birds.map((b) => b.lv));
    const hot = S.nests.filter((n) => n.left <= 0);
    if (hot.length) return `たまごがかえりそう！ ${C.areaOpen(S, 1) ? C.AREAS[C.nestArea(hot.find((n) => C.nestArea(n) === area) || hot[0])] + 'の' : ''}巣をタップしよう`;
    if (!birds.length) return '巣のたまごをタップして、あたためよう';
    if (birds.length === 1 && top < 3) return '鳥をなでて木の実をあつめ、「そだてる」でごはんをあげよう';
    if (birds.length < 3) return '「たまご」で新しいたまごをむかえよう';
    if (!C.facLv(S, 'feeder')) return '「にわ」でえさ台をつくろう';
    if (top < C.ADULT) return `Lv.${C.ADULT}まで育てて、成鳥にしよう`;
    const left = C.SPECIES.filter((s) => s.r < 4 && !C.areaOf(s) && !S.dex[s.id]).length;
    const far = C.AREAS.map((n, a) => ({ n, a, all: C.SPECIES.filter((s) => C.areaOf(s) === a) })).map((g) => ({ ...g, left: g.all.filter((s) => !S.dex[s.id]).length })).find((g) => g.a && g.left);
    if (!S.dex.houou && C.legendReady(S, 0)) return 'にじのたまごから、伝説の鳥が生まれるかもしれない';
    if (left) return `まだ見ぬ鳥はあと${left}種。いろいろなたまごをかえそう`;
    if (far && far.left === far.all.length) return `「${C.EGGS.find((e) => C.areaOf(e) === far.a).name}」をかえして、${far.n}に鳥をよぼう`;
    if (far && far.left === 1 && C.legendReady(S, far.a)) return `「${C.EGGS.find((e) => e.legend && C.areaOf(e) === far.a).name}」から、${far.n}の伝説の鳥が生まれるかもしれない`;
    if (far) return `${far.n}の、まだ見ぬ鳥はあと${far.left}種`;
    return 'すべての鳥と出会った！ ★をふやして、もっとにぎやかな庭に';
  }

  /* ---- 右のパネル ---- */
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
      key: () => facs().map((f) => C.facLv(S, f.id)).join(),
      draw(p) {
        p.innerHTML = facs().map((f) => {
          const l = C.facLv(S, f.id), max = l >= f.max;
          return `<div class="row noimg"><div><h3>${f.name}<small>Lv.${l}</small></h3><p>いま：${f.text(l)}</p>${max ? '' : `<p>つぎ：${f.text(l + 1)}</p>`}</div>${max ? '<p>完成</p>' : buyBtn('fac', f.id, l ? '手入れする' : 'つくる')}</div>`;
        }).join('');
        facs().forEach((f) => { const b = p.querySelector(`[data-id="${f.id}"]`); if (b) liveBuy(b, () => { const c = C.facCost(S, f.id); return { ok: c <= S.nuts, label: '', cost: cost(c) }; }); });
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
      key: () => JSON.stringify([S.dex, S.full]),
      draw(p) {
        p.innerHTML = `<div class="find"><input type="search" data-key="find" value="" placeholder="名前・場所・レア度でさがす" aria-label="図鑑をさがす" autocomplete="off" enterkeyhint="search"><p role="status"></p></div>` + C.AREAS.map((name, a) => ({ name, list: C.SPECIES.filter((s) => C.areaOf(s) === a).sort((x, y) => x.r - y.r), open: C.areaOpen(S, a) })).filter((g) => g.open).map((g) => `<p class="lead">${C.areaOpen(S, 1) ? `<b>${g.name}</b> ` : ''}出会った鳥 ${g.list.filter((s) => S.dex[s.id]).length} / ${g.list.length} 種</p><div class="dex">` + g.list.map((s) =>
          `<button class="${S.dex[s.id] ? '' : 'unk'}" data-act="dex" data-id="${s.id}" data-key="d${s.id}">${S.dex[s.id] ? pats(C.bond(S, s.id).n) : ''}${A.bird(s.id)}${S.dex[s.id] ? s.name : '？？？'} ${starText(C.stars(S, s.id))}<small class="r${s.r}">${C.RARITY[s.r].name}</small></button>`).join('') + '</div>').join('');
        p.querySelector('.find input').value = find; sift();
      },
    },
  };
  document.querySelector('.tabs').innerHTML = TABS.map(([id, t]) => `<button role="tab" id="t-${id}" aria-controls="panel" data-act="tab" data-id="${id}"><span>${t}</span></button>`).join('');
  document.querySelector('.tabs').addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    tab = TABS[(TABS.findIndex((t) => t[0] === tab) + d + TABS.length) % TABS.length][0]; render(); $('t-' + tab).focus();
  });

  /* 図鑑を、さがす言葉に合う鳥だけにする。まだ出会っていない鳥は、名前では見つからない */
  function sift() {
    const p = $('panel'), hit = C.finder(find), on = !!find.trim(); let n = 0;
    for (const g of p.querySelectorAll('.dex')) {
      let any = 0;
      for (const b of g.children) { const s = C.BY_ID[b.dataset.id], ok = hit(S.dex[s.id] ? s.name : '', C.AREAS[C.areaOf(s)], C.RARITY[s.r].name); b.hidden = !ok; any += ok; }
      g.hidden = g.previousElementSibling.hidden = !any; n += any;
    }
    set(p.querySelector('.find p'), !on ? '' : n ? `${n}種みつかりました` : 'みつかりませんでした。まだ出会っていない鳥は、名前ではさがせません。');
  }
  $('panel').addEventListener('input', (e) => { if (e.target.closest('.find')) { find = e.target.value; sift(); } });
  $('panel').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.target.closest('.find')) e.target.blur(); }); // スマホのキーボードをしまう

  let panelKey = '', shown = '';
  function render() {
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
    $('nuts').lastChild.data = fmt(S.nuts); set($('rate'), `毎秒 ${fmt(C.rate(S))}`);
    drawScene(); drawArea();
    document.querySelectorAll('.nests button').forEach((b) => { const n = S.nests[b.dataset.i]; if (n) set(b.firstChild, n.left > 0 ? clock(n.left) : 'かえる'); });
    const g = goal(); if ($('goal').dataset.t !== g) { $('goal').dataset.t = g; $('goal').innerHTML = `<b>めあて</b>${g}`; }
  }
  $('nuts').innerHTML = A.NUT + ' ';

  /* ---- 旅の鳥（ときどき飛んでくるごほうび） ---- */
  const wait = () => 60 + Math.random() * 120;
  let visitIn = 45;
  function visitor(dt) {
    if (document.hidden || !Object.keys(S.birds).length) return;
    if ((visitIn -= dt) > 0) return;
    visitIn = wait();
    $('sky').innerHTML = `<button class="visitor" data-act="visitor" aria-label="旅の鳥を見つける"><svg viewBox="0 0 100 60"><path d="M4 34C26 26 40 24 62 26C74 20 86 22 96 30C84 40 60 46 36 42Z" fill="#f4b92f"/><path class="wing" d="M34 32C36 14 46 4 60 0C62 14 60 26 56 34Z" fill="#c98d0c"/><circle cx="84" cy="28" r="2" fill="#26312f"/></svg></button>`;
    $('sky').firstChild.addEventListener('animationend', (e) => { if (e.animationName === 'fly') e.currentTarget.remove(); });
  }

  /* ---- 設定・ずかん ---- */
  function settings() {
    dialog(`<h2>設定</h2><p>進みぐあいは、このブラウザに自動で保存されます。</p>
      ${[['bgm', 'BGM'], ['sound', '鳥の声']].map(([k, n]) => `<label class="vol"><span>${n}</span><input type="range" min="0" max="100" step="1" value="${S[k]}" data-vol="${k}"><output>${S[k]}</output></label>`).join('')}
      <label>ほかの端末へうつすときは、このコードを貼りつけて読みこみます<textarea id="code" spellcheck="false"></textarea></label>
      <div class="acts"><button class="plain" data-act="copy">いまのデータをコピー</button><button class="plain" data-act="import">貼りつけたデータを読みこむ</button>
      <button class="plain danger" data-act="reset">最初からやりなおす</button>${close}</div>
      <p class="made">作者：Gunj0<br><a href="https://x.com/gunj0dev" target="_blank" rel="noopener noreferrer">X（@gunj0dev）</a><a href="https://github.com/Gunj0/tori-no-niwa" target="_blank" rel="noopener noreferrer">GitHub</a></p>`);
  }
  const ask = (title, text, yes, act) => dialog(`<h2>${title}</h2><p>${text}</p><div class="acts"><button class="buy wide" data-act="${act}">${yes}</button><button class="plain" data-act="close">やめる</button></div>`);

  /* ---- 長押しでじっくりなでる ---- */
  function petOpen(id) {
    window.Pet.open(id, C.BY_ID[id].name, {
      bond: C.bond(S, id),
      pat: () => (S.birds[id] ? C.pat(S, id) : C.bond(S, id)),
      sing: (n) => voice(id, n > 1 ? 'song' : 'call', 0.07, 2), // 3Dは成鳥の姿なので、声も成鳥
      happy() { if (!S.birds[id]) return ''; const v = C.petValue(S); C.earn(S, v); save(); return `ごきげん！ 木の実 +${fmt(v)}`; },
    });
  }
  /* ---- ミニゲーム ---- */
  let pick = '';
  function playOpen(id) {
    const g = C.PLAY_BY_ID[id]; if (!C.playOpen(S, id)) return;
    const ids = g.bird ? [g.bird] : C.SPECIES.map((s) => s.id).filter((i) => S.birds[i]).slice(0, g.solo ? 1 : undefined);
    window.Play.open({
      id, title: g.name, pick, birds: ids.map((i) => ({ id: i, name: C.BY_ID[i].name, stage: C.stage(S.birds[i].lv) })), info: () => `${g.full}てんで、ごほうびが満額になります`,
      sound(t, b) { if (!g.bird && !g.solo) pick = b; if (t === 'drop') return; if (t === 'get') voice(b, 'chip', 0.035); else if (t === 'gold') voice(b, 'call'); else if (t === 'hit') chirp(0, 1, 0.05); else voice(b, 'song'); },
      finish(score) {
        const had = S.nuts, r = C.playEnd(S, id, score); save();
        return `<p>${r.isBest ? '<b>さいこう記録！</b>' : `さいこう ${r.best}てん`}</p>${r.prize ? `<p class="big">${A.NUT}+${fmt(r.prize)}</p><p>${fmt(had)} → <b>${fmt(S.nuts)}</b></p>` : ''}`;
      },
    });
  }
  let press = null, longPressed = false;
  const release = () => { if (press) { clearTimeout(press.t); flockOf(press.id).hold(press.id, false); press = null; } };
  for (const l of lands) l.querySelector('.flock').addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.perch'); release(); longPressed = false; if (!b || e.button) return;
    const id = b.dataset.id; flockOf(id).hold(id, true); // 押しているあいだは飛んでいかない
    press = { id, x: e.clientX, y: e.clientY, t: setTimeout(() => { longPressed = true; release(); petOpen(id); }, 450) };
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
    if (d && d * by > 0) { S.swipeTip = C.TIP_MAX; toNext(d); render(); } else settle();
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

  const ACT = {
    nade(d) { $('dlg').close(); petOpen(d.id); },
    tab(d) { tab = d.id; },
    area(d) { $('world').style.transition = ''; toNext(+d.d); },
    places() { // 場所の一覧。えらぶと、近いほうの向きにすべって行く
      dialog(`<h2>どこへ行く？</h2><div class="places">${C.AREAS.map((name, a) => {
        const list = C.SPECIES.filter((s) => C.areaOf(s) === a), met = list.filter((s) => S.dex[s.id]), egg = S.nests.some((n) => n.left <= 0 && C.nestArea(n) === a);
        return `<button data-act="jump" data-id="${a}"${a === area ? ' aria-current="true"' : ''} class="${met.length ? '' : 'unk'}">${A.bird((met[0] || list[0]).id)}<span><b>${name}</b><small>${met.length} / ${list.length}種</small>${egg ? '<em>● たまご</em>' : ''}</span></button>`;
      }).join('')}</div><div class="acts"><button class="plain" data-act="close">とじる</button></div>`);
      const now = $('dlg').querySelector('[aria-current]'); if (now) now.focus();
    },
    jump(d) { $('dlg').close(); $('world').style.transition = ''; const n = turn(+d.id - area); goArea(+d.id, n > N / 2 ? n - N : n); },
    visit(d) { $('dlg').close(); $('world').style.transition = ''; goArea(+d.id); tab = 'eggs'; },
    play(d) { playOpen(d.id); },
    want(d) { want = d.id === 'max' ? 'max' : +d.id; },
    auto() { S.auto = !S.auto; toast(S.auto ? '木の実の1割までを使って、自動でごはんをあげます' : '自動ごはんを止めました'); },
    pet(d, b) {
      const v = C.tapValue(S), { x, y, w } = flockOf(d.id).at(d.id); C.earn(S, v); voice(d.id, Math.random() < 0.25 ? 'song' : 'call');
      const k = C.bond(S, d.id);
      b.classList.remove('pat'); void b.offsetWidth; b.classList.add('pat'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('pat'), 400);
      float(x + (Math.random() * 6 - 3), y - w, '+' + fmt(v) + (k.lv > 1 ? ' ♥' : ''));
    },
    nest(d) {
      const n = S.nests[d.i]; if (!n) return;
      if (n.left > 0) { n.left = Math.max(0, n.left - 1); chirp(2, 1, 0.02); return; }
      const egg = A.egg(C.EGG_BY_ID[n.egg]), r = C.hatch(S, +d.i), s = C.BY_ID[r.id]; save(); // 先に保存するので、場面のとちゅうで閉じても鳥はなくならない
      window.Hatch.open({
        host: $('hatch'), egg, r: s.r, sound: hatchSound, onShow: () => voice(r.id, 'song', 0.06, 0), bird: A.bird(r.id, 0),
        head: `<h2>${s.name}がうまれた！</h2><p class="r${s.r}"><b>${C.RARITY[s.r].name}</b>${r.isNew ? '・はじめての出会い' : ''}</p>${r.isNew ? '<span class="new">NEW</span>' : ''}`,
        foot: `<p>${r.stars ? `なかよしの印 <span class="stars-t">★${r.stars}</span>${r.stars >= C.STAR_MAX ? '（最大）' : ''} 木の実 +${r.stars * 25}%` : s.note}</p>`,
      });
    },
    feed(d) {
      const b = S.birds[d.id], a = b && C.stage(b.lv); if (!C.feed(S, d.id, want)) return;
      const z = C.stage(b.lv); if (z === a) voice(d.id, 'chip', 0.04);
      if (z > a) { toast(`${C.BY_ID[d.id].name}が${STAGE[z]}に育った！`); voice(d.id, 'song'); }
    },
    egg(d) { if (C.buyEgg(S, d.id)) toast(`${C.EGG_BY_ID[d.id].name}を${C.areaOpen(S, 1) ? C.AREAS[C.areaOf(C.EGG_BY_ID[d.id])] + 'の' : ''}巣においた`); },
    fac(d) { C.buyFac(S, d.id); },
    dex(d) {
      const s = C.BY_ID[d.id], n = S.dex[d.id];
      dialog(n ? `<h2>${s.name}</h2><p class="r${s.r}"><b>${C.RARITY[s.r].name}</b></p>${A.bird(d.id)}<p>${s.note}</p><p>かえした回数 ${n}回 ${starText(C.stars(S, d.id))}</p><p>なでた回数 ${fmt(C.bond(S, d.id).n)}回（${C.bond(S, d.id).name}）</p><div class="acts"><button class="plain" data-act="listen" data-id="${d.id}">鳴き声を聞く</button>${S.birds[d.id] && window.Pet.has(d.id) ? `<button class="plain" data-act="nade" data-id="${d.id}">じっくりなでる</button>` : ''}${close}</div>`
        : `<h2>？？？</h2><p>${s.r === 4 ? s.note : `「${C.RARITY[s.r].name}」の鳥。まだ出会っていません。`}</p><div class="acts">${close}</div>`);
    },
    visitor(d, b) {
      const v = Math.max(20, C.rate(S) * 90); C.earn(S, v); b.remove(); chirp(5, 5);
      toast(`旅の鳥が木の実を${fmt(v)}こ落としていった！`);
    },
    listen(d, b) { // 短い声とさえずりを、順番に全部きける
      const V = window.Voice.VOICES[d.id], all = [...V.call, ...V.song], i = (+b.dataset.i || 0) % all.length; b.dataset.i = i + 1;
      b.textContent = `♪ ${all[i][0]}（${i + 1}/${all.length}）${S.sound ? '' : '　※鳥の声の音量が0です'}`;
      if (S.sound) try { window.Voice.play(audio(), { notes: all[i][1], tone: 1 }, 0.08 * S.sound / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ }
    },
    settings,
    copy() {
      const t = $('code'); t.value = btoa(JSON.stringify(S)); t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('コピーしました'), () => toast('コードを選択しました。手動でコピーしてください'));
    },
    import() {
      let n = null; try { n = C.sanitize(JSON.parse(atob($('code').value.trim())), Date.now()); } catch (e) { /* 下で知らせる */ }
      if (!n) { toast('データを読みこめませんでした。コードをもう一度確認してください'); return; }
      S = n; C.advance(S, Date.now()); save(); $('dlg').close(); toast('データを読みこみました');
    },
    reset() { ask('最初からやりなおしますか？', '鳥もずかんも、すべて消えます。元には戻せません。', 'すべて消す', 'resetYes'); },
    resetYes() { stopped = true; store.clear(); location.reload(); },
    reload() { location.reload(); },
    copyBroken() {
      const t = $('broken'); t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('コピーしました'), () => toast('文字を選択しました。手動でコピーしてください'));
    },
    close() { $('dlg').close(); },
  };
  document.addEventListener('click', (e) => {
    if (dragged && e.target.closest('#scene')) return;
    if (longPressed) { longPressed = false; if (e.target.closest('.perch')) return; }
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    ACT[b.dataset.act](b.dataset, b); render();
  });

  /* 音量のバー。動かしているあいだもBGMの大きさが変わり、鳥の声は指をはなすと試しに鳴く */
  $('dlg').addEventListener('input', (e) => { const k = e.target.dataset.vol; if (!k) return; S[k] = +e.target.value; e.target.nextElementSibling.textContent = S[k]; if (k === 'bgm') bgm(); });
  $('dlg').addEventListener('change', (e) => { const k = e.target.dataset.vol; if (!k) return; save(); if (k === 'sound') voice(Object.keys(S.birds)[0] || 'suzume', 'call', 0.06, 2); });

  /* ---- 場所の鳥がすべてそろったお祝い ---- */
  function celebrate() {
    const done = C.cheer(S); if (!done.length) return; save();
    const all = C.SPECIES.every((s) => S.dex[s.id]), one = done.length === 1, birds = C.SPECIES.filter((s) => done.includes(C.areaOf(s)) && (one || s.r === 4));
    let first = true;
    window.Party.open({
      host: $('party'), sound: () => { crackle(); if (first) hatchSound('open', 4); first = false; },
      html: `<h2><small>${one ? C.AREAS[done[0]] : done.length + 'か所'}</small>コンプリート！</h2><div class="p-birds">${birds.map((s) => A.bird(s.id)).join('')}</div>
        <p>${one ? `${birds.length}種の鳥すべてに出会いました。` : `${done.map((a) => C.AREAS[a]).join('・')}の、すべての鳥に出会いました。`}</p>${all ? `<p><b>これで、${C.SPECIES.length}種の図鑑が完成です！</b></p>` : ''}`,
    });
  }

  /* ---- 時間 ---- */
  function step() {
    if (stopped) { if ($('dlg').innerHTML && !$('dlg').open) $('dlg').showModal(); return; } // 止まっているあいだは、知らせを閉じても出しなおす
    if (!store.mine()) { yieldTab(); return; }
    const r = C.advance(S, Date.now());
    if (r.elapsed > 120 && r.gained > 0 && !document.querySelector('dialog[open]')) {
      const over = r.elapsed > C.offlineCap(S);
      dialog(`<h2>おかえりなさい</h2><p>${fmtTime(r.elapsed)}のあいだに、鳥たちが</p><p class="big">${A.NUT}${fmt(r.gained)}</p><p>の木の実を集めました。</p>${over ? `<p>集められるのは${C.offlineCap(S) / 3600}時間ぶんまで。「夜のあかり」でのばせます。</p>` : ''}<div class="acts">${close}</div>`);
    }
    if (!document.querySelector('dialog[open]')) celebrate();
    if (C.areaOpen(S, 1) && S.areaSeen < C.AREAS.length && !document.querySelector('dialog[open]')) {
      const from = S.areaSeen, names = C.AREAS.slice(from), birds = C.SPECIES.filter((s) => C.areaOf(s) >= from).length; S.areaSeen = C.AREAS.length; save(); chirp(6, 6);
      dialog(`<h2>${names.length > 1 ? names.length + 'つの場所' : names[0]}が開いた！</h2><p>${from > 1 ? '' : 'ほうおうの羽ばたきで、遠くの空までひらけました。'}${names.map((n) => `「${n}」`).join('')}へ行けるようになりました。</p>
        <div class="pop pair">${names.map((n, i) => A.bird(C.SPECIES.find((s) => C.areaOf(s) === from + i).id)).join('')}</div>
        <p>${names.length > 1 ? 'それぞれの場所のたまごから、あわせて' : 'この場所のたまごから、'}${birds}種の鳥が新しくうまれます。</p><div class="acts"><button class="buy wide" data-act="visit" data-id="${from}">${names[0]}へ行く</button><button class="plain" data-act="close">あとで</button></div>`);
    }
    visitor(Math.min(r.elapsed, 1)); render(); bgm(); tip();
  }
  if (store.broken) dialog(`<h2>保存データを読めませんでした</h2><p>${store.from === 'old' ? '1つ前の控えから続けます。少し前の進みぐあいに戻っています。' : '控えもなかったので、はじめから始まります。'}</p><p>読めなかったデータは、消さずに残してあります。</p><textarea id="broken" readonly aria-label="読めなかったデータ"></textarea><div class="acts"><button class="plain" data-act="copyBroken">読めなかったデータをコピー</button>${close}</div>`);
  if (store.broken) $('broken').value = store.brokenText();
  step(); setTimeout(() => $('scene').classList.add('flow'), 300); // 開いた直後は、その時刻の色から始める
  setInterval(step, 200); setInterval(save, 5000); setInterval(() => { if (!stopped) store.backup(); }, 600000);
  addEventListener('storage', (e) => { if (!stopped && e.key === window.Store.TAB && !store.mine()) yieldTab(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); bgm(); } else step(); });
  addEventListener('pagehide', save);
  // 試作の確認用：#pet=shimaenaga をつけて開くと、鳥がいなくてもなでられる（木の実はもらえない）
  const trial = /^#pet=(\w+)$/.exec(location.hash); if (trial && window.Pet.has(trial[1])) petOpen(trial[1]);
})();
