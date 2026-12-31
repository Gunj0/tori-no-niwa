/* 画面と操作 */
(function () {
  'use strict';
  // 場所のデータが1つでも欠けたまま始めると、その場所の鳥が保存から消えてしまう
  if ((window.Areas || []).length !== document.querySelectorAll('script[src^="js/areas/"]').length) {
    document.body.textContent = '読みこみに失敗しました。通信を確かめて、開きなおしてください。'; throw new Error('areas/ の読みこみに失敗');
  }
  const C = window.Core, A = window.Art, { fmt, fmtTime } = C, { STAGE } = window.Menu;
  const { $, set, toast, float, dialog, close, starText } = window.Dom;
  let stopped = false; // ほかのタブに代わった、または消している途中

  /* ---- 保存 ---- */
  const disk = () => { try { return window.localStorage; } catch (e) { return null; } }; // 使えない設定だと、さわるだけで止まる
  const store = window.Store.open(disk(), (raw) => C.sanitize(raw, Date.now()), Date.now().toString(36) + Math.random().toString(36).slice(2));
  const S = store.state || C.newState(Date.now()); // ほかのファイルにもわたすので、入れかえずに中身を書きかえる
  function save() { S.area = world.area; S.tab = menu.tab; if (!stopped && !store.save(S)) yieldTab(); }
  /* ほかのタブで開かれたら、こちらは止まる。両方で進めると、互いの進みぐあいを消しあってしまう */
  function yieldTab() {
    if (stopped) return; stopped = true;
    for (const d of document.querySelectorAll('dialog[open]')) d.close();
    dialog('<h2>ほかのタブで開いています</h2><p>進みぐあいを守るため、このタブは止めました。</p><div class="acts"><button class="buy wide" data-act="reload">このタブで遊ぶ</button></div>'); bgm();
  }

  /* ---- 音・景色・メニュー ---- */
  const { voice, chirp, hatchSound, crackle, listen, bgm: playBgm } = window.Sound.create(S, () => bgm());
  const world = window.World.create(S, { save, onHold: (id) => { if (canHold(id)) { S.held = true; save(); } petOpen(id); }, onMove: () => render() });
  const yard = window.Yard.create(S, { world, voice, save }), menu = window.Menu.create(S, () => render(), yard);
  const bgm = () => playBgm(document.hidden || stopped ? null : $('play').open ? 'play' : String(world.area));

  /* ---- めあて ---- */
  function goal() {
    const birds = Object.values(S.birds), top = Math.max(0, ...birds.map((b) => b.lv));
    const hot = S.nests.filter((n) => n.left <= 0);
    if (hot.length) return `たまごがかえりそう！ ${C.areaOpen(S, 1) ? C.AREAS[C.nestArea(hot.find((n) => C.nestArea(n) === world.area) || hot[0])] + 'の' : ''}巣をタップしよう`;
    if (!birds.length) return '巣のたまごをタップして、あたためよう';
    if (S.taps < C.TAP_MAX) return `鳥をタップすると、木の実${A.NUT}がもらえるよ（あと${C.TAP_MAX - S.taps}回）`;
    if (holdTip()) return '成鳥になった鳥を長押しすると、じっくりなでられるよ ♥';
    if (birds.length === 1 && top < 3) return '鳥をタップして木の実をあつめ、「そだてる」でごはんをあげよう';
    if (birds.length < 3) return '「たまご」で新しいたまごをむかえよう';
    if (!C.facLv(S, 'feeder')) return '「にわ」でえさ台をつくろう';
    if (!Object.keys(S.scenes).length && C.SCENES.some((s) => Object.keys(s.cast).every((i) => S.birds[i]))) return `${C.areaOpen(S, 1) ? 'さとやまの' : ''}「にわ」で庭づくり。できごと帖のヒントを手がかりに、なにか置いてみよう`;
    if (top < C.ADULT) return `Lv.${C.ADULT}まで育てて、成鳥にしよう`;
    const left = C.SPECIES.filter((s) => s.r < 4 && !C.areaOf(s) && !S.dex[s.id]).length;
    const far = C.AREAS.map((n, a) => ({ n, a, all: C.SPECIES.filter((s) => C.areaOf(s) === a) })).map((g) => ({ ...g, left: g.all.filter((s) => !S.dex[s.id]).length })).find((g) => g.a && g.left);
    if (!S.dex.houou && C.legendReady(S, 0)) return 'にじのたまごから、伝説の鳥が生まれるかもしれない';
    if (left) return `まだ見ぬ鳥はあと${left}種。いろいろなたまごをかえそう`;
    if (far && far.left === far.all.length) return `「${C.EGGS.find((e) => C.areaOf(e) === far.a).name}」をかえして、${far.n}に鳥をよぼう`;
    if (far && far.left === 1 && C.legendReady(S, far.a)) return `「${C.EGGS.find((e) => e.legend && C.areaOf(e) === far.a).name}」から、${far.n}の伝説の鳥が生まれるかもしれない`;
    if (far) return `${far.n}の、まだ見ぬ鳥はあと${far.left}種`;
    const more = C.SCENES.filter((s) => !S.scenes[s.id]).length; if (more) return `すべての鳥と出会った！ まだ見ていないできごとは、あと${more}`;
    return 'すべての鳥とできごとに出会った！ ★をふやして、もっとにぎやかな庭に';
  }

  /* はじめのうちだけ、鳥の上に操作の案内を出す。鳥が動いてもついていく */
  const canHold = (id) => grown(id) && window.Pet.has(id), holdTip = () => !S.held && Object.keys(S.birds).some(canHold);
  function birdTip() {
    const tap = S.taps < C.TAP_MAX, old = document.querySelector('.birdtip');
    const b = (tap || holdTip()) && !yard.caption() && [...document.querySelectorAll('.land')[world.area].querySelectorAll('.perch')].find((e) => tap || canHold(e.dataset.id));
    const kind = tap ? 'tap' : 'hold'; if (old && (old.parentNode !== b || old.dataset.kind !== kind)) old.remove();
    if (!b) return;
    if (!b.querySelector('.birdtip')) b.insertAdjacentHTML('beforeend', `<span class="birdtip" data-kind="${kind}" aria-hidden="true">${tap ? 'タップで木の実' + A.NUT : '長押しで、なでる ♥'}</span>`);
    const { x } = world.at(b.dataset.id), t = b.querySelector('.birdtip'); t.classList.toggle('l', x < 20); t.classList.toggle('r', x > 80); // 画面のはしでは内側へよせる
    t.classList.toggle('up', C.stage(S.birds[b.dataset.id].lv) > 0); // ひなは小さいので、低いところに出す
  }

  $('nuts').innerHTML = A.NUT + ' '; const nutsText = $('nuts').lastChild;
  /* 使った木の実が、上の合計からこぼれ落ちる。続けて買うと足していき、自動ごはんは2秒に1回だけ、ひかえめに出す */
  let fall = null, fallSum = 0, fallAt = -1e9, autoSum = 0;
  function spend(auto) {
    const p = C.takePaid(), now = performance.now(); if (document.hidden) { autoSum = 0; return; }
    if (auto) { autoSum += p; if (!autoSum || now - fallAt < 2000) return; } else if (!p) return;
    fallSum = auto ? autoSum : p + (fall && !fall.auto && now - fallAt < 700 ? fallSum : 0); if (auto) autoSum = 0;
    fallAt = now; if (fall) fall.el.remove();
    const el = document.createElement('span'); el.className = 'fall' + (auto ? ' auto' : ''); el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<b>−${fmt(Math.max(1, fallSum))}</b>${(auto ? [-1, 1] : [-1.6, -0.8, 0.8, 1.6, 0]).map((x, i) => `<i style="--x:${x};--d:${i * 0.05}s">${A.NUT}</i>`).join('')}`;
    const mine = fall = { el, auto }; $('nuts').append(el); setTimeout(() => { el.remove(); if (fall === mine) fall = null; }, 1100);
  }

  function render() {
    menu.draw(world.area); world.draw(); birdTip();
    nutsText.data = fmt(S.nuts); set($('rate'), `毎秒 ${fmt(C.rate(S))}`);
    const now = yard.caption(), g = now || `<b>めあて</b>${goal()}`; if ($('goal').dataset.t !== g) { $('goal').dataset.t = g; $('goal').innerHTML = g; $('goal').classList.toggle('now', !!now); }
  }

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
  const grown = (id) => C.stage(S.birds[id].lv) === 2; // なでる画面の3Dは成鳥の姿なので、成鳥になってから
  function petOpen(id) {
    if (S.birds[id] && !grown(id)) { toast(`${C.BY_ID[id].name}は、まだ${['ひな', '若鳥'][C.stage(S.birds[id].lv)]}。Lv.${C.ADULT}で成鳥になると、じっくりなでられます`); return; }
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

  const ACT = {
    nade(d) { $('dlg').close(); petOpen(d.id); },
    tab(d) { menu.tab = d.id; },
    area(d) { world.next(+d.d); },
    places() {
      dialog(world.list());
      const now = $('dlg').querySelector('[aria-current]'); if (now) now.focus();
    },
    jump(d) { $('dlg').close(); world.jump(+d.id); },
    visit(d) { $('dlg').close(); world.go(+d.id); menu.tab = 'eggs'; },
    play(d) { playOpen(d.id); },
    want(d) { menu.want = d.id === 'max' ? 'max' : +d.id; },
    dexHere(d, b) { S.dexHere = b.checked; save(); },
    auto() { S.auto = !S.auto; toast(S.auto ? '木の実の1割までを使って、自動でごはんをあげます' : '自動ごはんを止めました'); },
    pet(d, b) {
      const v = C.tapValue(S), { x, y, w } = world.at(d.id); C.earn(S, v); voice(d.id, Math.random() < 0.25 ? 'song' : 'call');
      const k = C.bond(S, d.id);
      b.classList.remove('pat'); void b.offsetWidth; b.classList.add('pat'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('pat'), 400);
      float(x + (Math.random() * 6 - 3), y - w - (b.querySelector('.birdtip') ? 12 : 0), '+' + fmt(v) + (k.lv > 1 ? ' ♥' : ''), A.NUT); if (S.taps < C.TAP_MAX) S.taps++;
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
      const b = S.birds[d.id], a = b && C.stage(b.lv); if (!C.feed(S, d.id, menu.want)) return;
      const z = C.stage(b.lv); if (z === a) voice(d.id, 'chip', 0.04);
      if (z > a) { toast(`${C.BY_ID[d.id].name}が${STAGE[z]}に育った！`); voice(d.id, 'song'); }
    },
    egg(d) { if (C.buyEgg(S, d.id)) toast(`${C.EGG_BY_ID[d.id].name}を${C.areaOpen(S, 1) ? C.AREAS[C.areaOf(C.EGG_BY_ID[d.id])] + 'の' : ''}巣においた`); },
    fac(d) { C.buyFac(S, d.id); },
    item(d) { yard.toggle(d.id); },
    book() { yard.book(world.area); },
    scene(d) { yard.page(d.id); },
    dex(d) {
      const s = C.BY_ID[d.id], n = S.dex[d.id];
      dialog(n ? `<h2>${s.name}</h2><p class="r${s.r}"><b>${C.RARITY[s.r].name}</b></p>${A.bird(d.id)}<p>${s.note}</p><p>かえした回数 ${n}回 ${starText(C.stars(S, d.id))}</p><p>なでた回数 ${fmt(C.bond(S, d.id).n)}回（${C.bond(S, d.id).name}）</p>${S.birds[d.id] && !grown(d.id) ? `<p class="when">Lv.${C.ADULT}で成鳥になると、じっくりなでられます</p>` : ''}<div class="acts"><button class="plain" data-act="listen" data-id="${d.id}">鳴き声を聞く</button>${S.birds[d.id] && grown(d.id) && window.Pet.has(d.id) ? `<button class="plain" data-act="nade" data-id="${d.id}">じっくりなでる</button>` : ''}${close}</div>`
        : `<h2>？？？</h2><p>${s.r === 4 ? s.note : `「${C.RARITY[s.r].name}」の鳥。まだ出会っていません。`}</p><div class="acts">${close}</div>`);
    },
    visitor(d, b) {
      const v = Math.max(20, C.rate(S) * 90); C.earn(S, v); b.remove(); chirp(5, 5);
      toast(`旅の鳥が木の実を${fmt(v)}こ落としていった！`);
    },
    listen(d, b) { // 短い声とさえずりを、順番に全部きける
      const V = window.Voice.VOICES[d.id], all = [...V.call, ...V.song], i = (+b.dataset.i || 0) % all.length; b.dataset.i = i + 1;
      b.textContent = `♪ ${all[i][0]}（${i + 1}/${all.length}）${S.sound ? '' : '　※鳥の声の音量が0です'}`;
      listen(all[i][1]);
    },
    settings,
    copy() {
      const t = $('code'); t.value = btoa(JSON.stringify(S)); t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('コピーしました'), () => toast('コードを選択しました。手動でコピーしてください'));
    },
    import() {
      let n = null; try { n = C.sanitize(JSON.parse(atob($('code').value.trim())), Date.now()); } catch (e) { /* 下で知らせる */ }
      if (!n) { toast('データを読みこめませんでした。コードをもう一度確認してください'); return; }
      Object.assign(S, n); C.advance(S, Date.now()); save(); $('dlg').close(); toast('データを読みこみました');
    },
    reset() { ask('最初からやりなおしますか？', '鳥もずかんも、すべて消えます。元には戻せません。', '次へ進む', 'resetLast'); },
    resetLast() { // 最後の確認。続けて押しても消えないように、「やめる」を先に置く
      dialog(`<h2>本当に消しますか？</h2><p>これが最後の確認です。</p><p>いっしょにくらす鳥 <b>${Object.keys(S.birds).length}羽</b>、図鑑の記録 <b>${Object.keys(S.dex).length}種</b>、木の実、庭に置いたものが、すべて消えます。</p><p>残しておきたいときは、やめてから、設定の「いまのデータをコピー」で控えをとってください。</p>
        <div class="acts"><button class="buy wide" data-act="close">やめる</button><button class="plain danger" data-act="resetYes">すべて消して、最初から</button></div>`);
    },
    resetYes() { stopped = true; store.clear(); location.reload(); },
    reload() { location.reload(); },
    copyBroken() {
      const t = $('broken'); t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('コピーしました'), () => toast('文字を選択しました。手動でコピーしてください'));
    },
    close() { $('dlg').close(); },
  };
  document.addEventListener('click', (e) => {
    if (world.stray(e)) return;
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    ACT[b.dataset.act](b.dataset, b); spend(false); render();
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
    visitor(Math.min(r.elapsed, 1)); yard.tick(Math.min(r.elapsed, 1)); spend(true); render(); bgm(); world.tip();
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
