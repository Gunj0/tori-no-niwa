/* 庭の鳥の動き。どこへ行くかを決める計算（Node でテストできる）と、画面での移動。 */
(function (root) {
  'use strict';
  // 座標は庭の絵と同じ 800×600。足もとの位置を表す。
  const lineY = (pts) => (x) => {
    let i = 1; while (i < pts.length - 1 && x > pts[i][0]) i++;
    const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  };
  const up = lineY([[60, 191], [100, 196], [222, 212], [342, 220], [450, 228], [560, 238], [610, 244]]);
  const low = lineY([[60, 343], [92, 345], [206, 353], [322, 359], [436, 363], [552, 370], [600, 374]]);
  const sag = (x) => { const t = (x - 40) / 570; return 72 * t * (1 - t); };
  const between = (r, a, b) => a + (b - a) * r();
  const ZONES = {
    up: (r) => { const x = between(r, 70, 600); return [x, up(x)]; },
    low: (r) => { const x = between(r, 70, 590); return [x, low(x)]; },
    twig: (r) => [between(r, 735, 750), 206],
    back: (r) => [between(r, 60, 610), between(r, 480, 498)],
    front: (r) => [between(r, 345, 480), between(r, 550, 586)],
    pond: (r) => [between(r, 75, 225), between(r, 540, 560)],
    // うみべ
    cliff: (r) => [between(r, 610, 760), 212],
    ledge: (r) => [between(r, 505, 640), 336],
    rock: (r) => [between(r, 225, 345), 384],
    wave: (r) => [between(r, 90, 440), between(r, 428, 446)],
    shore: (r) => [between(r, 90, 560), between(r, 494, 510)],
    sand: (r) => [between(r, 80, 480), between(r, 556, 588)],
    // しつげん
    snag: (r) => [between(r, 580, 745), 236],
    reed: (r) => [[76, 372], [128, 344], [184, 376]][Math.floor(r() * 3)],
    plank: (r) => [between(r, 470, 740), 446],
    lake: (r) => [between(r, 100, 480), between(r, 490, 524)],
    bank: (r) => [between(r, 80, 480), between(r, 570, 590)],
    // ゆきやま
    firUp: (r) => [between(r, 75, 285), 226],
    firLow: (r) => [between(r, 70, 330), 346],
    ridge: (r) => [between(r, 560, 740), 336],
    snowB: (r) => [between(r, 90, 560), between(r, 486, 504)],
    snowF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    // みなみのしま
    gajuUp: (r) => [between(r, 330, 620), 216],
    gajuLow: (r) => [between(r, 370, 620), 346],
    leafB: (r) => [between(r, 90, 560), between(r, 490, 506)],
    leafF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    // ことりのへや
    bar: (r) => [between(r, 110, 400), 212],
    sill: (r) => [between(r, 110, 400), 350],
    shelf: (r) => [between(r, 540, 725), 230],
    chest: (r) => [between(r, 580, 750), 356],
    rugB: (r) => [between(r, 90, 560), between(r, 490, 506)],
    rugF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    // きたのうみ
    crag: (r) => [between(r, 80, 310), 216],
    cragLow: (r) => [between(r, 80, 350), 350],
    cape: (r) => [between(r, 565, 690), 338],
    floe: (r) => [between(r, 420, 520), 430],
    cold: (r) => [between(r, 90, 540), between(r, 474, 504)],
    iceF: (r) => [between(r, 80, 480), between(r, 562, 588)],
    // まち。電線はまん中がたるむ
    wire: (r) => { const x = between(r, 90, 560); return [x, 197 + sag(x)]; },
    wireLow: (r) => { const x = between(r, 90, 560); return [x, 331 + sag(x)]; },
    roof: (r) => [between(r, 655, 750), 298],
    plazaB: (r) => [between(r, 80, 560), between(r, 490, 506)],
    plazaF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    // のはら
    nireUp: (r) => { const x = between(r, 530, 690); return [x, 226 + (x - 510) * 0.07]; },
    nireLow: (r) => { const x = between(r, 590, 700); return [x, 350 + (x - 570) * 0.08]; },
    mound: (r) => [between(r, 90, 230), 383],
    fence: (r) => [between(r, 330, 550), 416],
    grassB: (r) => [between(r, 90, 560), between(r, 490, 506)],
    grassF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    // たにがわ
    buna: (r) => { const x = between(r, 80, 310); return [x, 222 + (330 - x) * 0.04]; },
    crest: (r) => [between(r, 580, 740), 334],
    log: (r) => [between(r, 90, 310), 404],
    stone: (r) => { const [x, y] = [[130, 484], [262, 510], [392, 484], [530, 508]][Math.floor(r() * 4)]; return [x + between(r, -10, 10), y]; },
    moss: (r) => [between(r, 80, 480), between(r, 572, 590)],
  };
  const TREE = ['up', 'low'], GROUND = ['back', 'front', 'shore', 'sand', 'plank', 'bank', 'snowB', 'snowF', 'leafB', 'leafF', 'rugB', 'rugF', 'iceF', 'plazaB', 'plazaF', 'grassB', 'grassF', 'moss'], WATER = ['pond', 'wave', 'lake', 'cold'];
  const HABITAT = {
    suzume: [...TREE, 'back', 'front'], mejiro: TREE, shijukara: [...TREE, 'back'], tsubame: [...TREE, 'twig'], uguisu: TREE,
    karasu: ['wire', 'roof', 'plazaF', 'plazaB'], dobato: ['plazaB', 'plazaF', 'wire'], kijibato: ['low', 'up', 'back', 'front'], onaga: ['up', 'low', 'twig'],
    yamagara: [...TREE, 'back'], sekirei: ['back', 'front'], ruribitaki: [...TREE, 'back'], kawasemi: ['low'], shimaenaga: ['firUp', 'firLow'],
    oshidori: ['pond', 'pond', 'back'], fukuro: ['up'], raicho: ['ridge', 'snowB', 'snowF'], tancho: ['bank', 'plank', 'lake'], toki: ['back', 'pond'],  inuwashi: ['ridge', 'firUp'], houou: ['twig', 'up'],
    umineko: ['cliff', 'rock', 'wave', 'shore', 'sand'], chidori: ['shore', 'sand'], isohiyo: ['cliff', 'ledge', 'rock'], aosagi: ['plank', 'bank'],
    umiu: ['rock', 'ledge', 'cliff'], miyakodori: ['shore', 'sand'], misago: ['cliff', 'ledge'], etopirika: ['crag', 'cragLow', 'cold'], seiei: ['cliff', 'ledge', 'shore'], yurikamome: ['wave', 'shore', 'rock', 'cliff'], koajisashi: ['shore', 'sand'], ahoudori: ['cliff', 'wave'],
    magamo: ['lake', 'lake', 'bank'], kaitsuburi: ['lake'], yoshikiri: ['reed', 'snag'], ooban: ['lake', 'bank'], ohakucho: ['lake', 'lake', 'bank'], kounotori: ['plank', 'bank'], aosagibi: ['lake', 'bank', 'plank'], tageri: ['bank', 'plank'], seitakashigi: ['lake', 'bank'], manazuru: ['plank', 'bank', 'lake'],
    uso: ['firUp', 'firLow', 'snowB'], hoshigarasu: ['firUp', 'ridge', 'snowB'], kikuitadaki: ['firUp', 'firLow'], ginzanmashiko: ['firLow', 'ridge', 'snowF'], kumagera: ['firUp', 'firLow'], shirofukuro: ['ridge', 'snowF'], kankucho: ['firUp', 'firLow', 'snowB'], iwahibari: ['ridge', 'snowB', 'snowF'], benihiwa: ['firLow', 'firUp', 'snowF'], oowashi: ['floe', 'cape', 'crag'],
    shirogashira: ['gajuUp', 'gajuLow', 'leafB'], kinbato: ['leafB', 'leafF', 'gajuLow'], akahige: ['gajuLow', 'leafB'], akashobin: ['gajuUp', 'gajuLow'], rurikakesu: ['gajuUp', 'gajuLow', 'leafF'], yanbarukuina: ['leafB', 'leafF'], rokku: ['gajuUp', 'leafB', 'leafF'], shiroharakuina: ['leafB', 'leafF'], konohazuku: ['gajuUp', 'gajuLow'], kanmuriwashi: ['gajuUp', 'gajuLow'],
    sekisei: ['bar', 'sill', 'shelf', 'rugB'], buncho: ['bar', 'sill', 'rugB', 'rugF'], jushimatsu: ['sill', 'shelf', 'rugF'], kinkacho: ['bar', 'sill', 'rugF'], kanaria: ['bar', 'shelf', 'sill'], kozakura: ['bar', 'shelf', 'chest'],
    okame: ['bar', 'chest', 'rugB'], kyukancho: ['chest', 'shelf', 'rugB'], koganemekishiko: ['bar', 'shelf', 'chest'], shiroharainko: ['sill', 'rugB', 'rugF', 'chest'], haiiroeboshi: ['bar', 'shelf', 'chest'], yomu: ['chest', 'bar', 'rugF'], kibatan: ['chest', 'shelf', 'rugB'], aoitori: ['bar', 'sill', 'chest'],
    oosegro: ['floe', 'cape', 'cragLow', 'cold', 'iceF'], hojirogamo: ['cold'], shinorigamo: ['cold', 'cold', 'cragLow'], himeu: ['crag', 'cragLow', 'cape'], koorigamo: ['cold', 'cold', 'iceF'], keimafuri: ['crag', 'cragLow', 'cold'], umigarasu: ['crag', 'cragLow'], ojirowashi: ['floe', 'cape', 'crag'], furi: ['iceF', 'crag', 'cape'],
    mukudori: ['plazaB', 'plazaF', 'wire', 'wireLow'], hiyodori: ['wire', 'wireLow', 'roof'], jobitaki: ['wireLow', 'plazaB', 'roof'], kawarahiwa: ['wire', 'wireLow', 'plazaF'], wakake: ['wire', 'wireLow'], aobazuku: ['wireLow', 'roof'], chogenbo: ['wire', 'roof'], hayabusa: ['roof', 'wire'], yatagarasu: ['plazaF', 'roof', 'wire'],
    sankocho: [...TREE, 'twig'], ootaka: ['up', 'twig', 'low'],
    hibari: ['grassB', 'grassF', 'mound', 'fence'], hoojiro: ['fence', 'nireLow', 'nireUp', 'grassB'], mozu: ['nireUp', 'fence', 'nireLow'], tsugumi: ['grassB', 'grassF'], kiji: ['grassB', 'grassF', 'mound'], kakkou: ['nireUp', 'nireLow', 'fence'], komimizuku: ['fence', 'mound', 'nireLow'], shimaaoji: ['fence', 'grassB', 'nireLow'], kinkei: ['mound', 'grassF'],
    kisekirei: ['stone', 'log', 'moss'], kawagarasu: ['stone'], misosazai: ['log', 'moss', 'stone'], ooruri: ['buna', 'crest'], komadori: ['log', 'moss', 'crest'], yamasemi: ['buna', 'log', 'crest'], kumataka: ['buna', 'crest'], shimafukuro: ['buna', 'crest'], nue: ['buna', 'crest', 'moss'],
  };

  /* 幅は庭の幅に対する%。横に4割ほど重なるまでは許す */
  const crowded = (x, y, w, o) => Math.abs(y - o.y) < 75 && Math.abs(x - o.x) < (w + o.w) * 4 * 0.6;
  /* 空いている行き先を探す。なければ null */
  function pick(id, w, others, rnd) {
    rnd = rnd || Math.random;
    const zs = HABITAT[id];
    for (let i = 0; i < 30; i++) {
      const zone = zs[Math.floor(rnd() * zs.length)], [x, y] = ZONES[zone](rnd);
      if (!others.some((o) => crowded(x, y, w, o))) return { zone, x, y };
    }
    return null;
  }
  const RUNNER = ['yanbarukuina']; // 飛べない鳥
  function moveKind(from, to, id) {
    const d = Math.hypot(to.x - from.x, to.y - from.y), g = (z) => GROUND.includes(z);
    if (from.zone === to.zone && WATER.includes(to.zone)) return 'swim';
    if (g(from.zone) && g(to.zone) && (d < 230 || RUNNER.includes(id))) return 'walk';
    if (from.zone === to.zone && d < 130) return 'hop';
    return 'fly';
  }
  const SPEED = { fly: 260, hop: 90, walk: 60, swim: 28 };

  /* host: 鳥を並べる要素。make(id, stage): 鳥の絵のHTML。size(id): 幅% */
  function create({ host, make, size, home, name }) {
    const birds = new Map(), still = matchMedia('(prefers-reduced-motion: reduce)');
    const rest = () => 3500 + Math.random() * 8000 + birds.size * 350;
    const place = (b) => {
      b.el.style.left = b.x / 8 + '%'; b.el.style.top = (b.y - b.lift) / 6 + '%'; b.el.style.zIndex = b.move && b.move.kind === 'fly' ? 900 : Math.round(b.y);
    };
    // 移動中の鳥は、行き先の場所を取っているものとして扱う
    const others = (id) => [...birds.values()].filter((b) => b.id !== id).map((b) => ({ w: b.w, x: b.move ? b.move.to.x : b.x, y: b.move ? b.move.to.y : b.y }));
    const wet = (b, on) => { b.el.dataset.zone = on ? b.zone : ''; }; // 水に浮いているあいだは足を隠す
    const face = (b, left) => b.el.classList.toggle('left', left);

    function sync(list) {
      const now = performance.now(), ids = new Set(list.map((l) => l.id));
      for (const [id, b] of birds) if (!ids.has(id)) { b.el.remove(); birds.delete(id); }
      for (const { id, stage } of list) {
        let b = birds.get(id);
        if (!b) {
          const w = size(id), p = pick(id, w, others(id)) || home(id), el = document.createElement('button');
          el.className = 'perch'; el.dataset.act = 'pet'; el.dataset.id = id; el.setAttribute('aria-label', name(id) + 'をなでる');
          el.style.width = w + '%'; el.style.setProperty('--d', `-${(Math.random() * 3.4).toFixed(2)}s`);
          b = { id, w, el, lift: 0, stage: -1, move: null, held: false, zone: p.zone, x: p.x, y: p.y, next: now + 1500 + Math.random() * 9000 };
          birds.set(id, b); face(b, Math.random() < 0.5); host.append(el); place(b); wet(b, true);
        }
        if (b.stage !== stage) { b.stage = stage; b.el.innerHTML = `<span class="face">${make(id, stage)}</span>`; }
      }
    }
    function start(b, now) {
      const to = pick(b.id, b.w, others(b.id));
      b.next = now + rest();
      if (!to) return;
      if (still.matches) { Object.assign(b, to); place(b); wet(b, true); return; }
      const kind = moveKind(b, to, b.id), d = Math.hypot(to.x - b.x, to.y - b.y);
      b.move = { kind, to, x: b.x, y: b.y, t: 0, dur: Math.max(kind === 'fly' ? 900 : 400, d / SPEED[kind] / (RUNNER.includes(b.id) ? 2 : 1) * 1000), hops: Math.max(1, Math.round(d / 30)), arc: Math.min(90, 25 + d * 0.15) };
      face(b, to.x < b.x); b.el.classList.add(kind); wet(b, kind === 'swim');
    }
    let last = 0, off = 0, raf = 0; // off: 見えていない場所は、時刻を止めておく
    function frame(now) {
      const dt = Math.min(50, now - last); last = now;
      for (const b of birds.values()) {
        if (b.held) continue;
        const m = b.move;
        if (!m) { if (now > b.next) start(b, now); continue; }
        m.t = Math.min(1, m.t + dt / m.dur);
        const e = m.kind === 'fly' ? m.t * m.t * (3 - 2 * m.t) : m.t;
        b.x = m.x + (m.to.x - m.x) * e; b.y = m.y + (m.to.y - m.y) * e;
        b.lift = m.kind === 'fly' ? Math.sin(Math.PI * m.t) * m.arc : m.kind === 'swim' ? 0 : Math.abs(Math.sin(Math.PI * m.t * m.hops)) * (m.kind === 'hop' ? 13 : 4);
        if (m.t >= 1) { b.el.classList.remove(m.kind); b.zone = m.to.zone; wet(b, true); b.lift = 0; b.move = null; b.next = now + rest(); }
        place(b);
      }
      raf = requestAnimationFrame(frame);
    }
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame((t) => { last = t; frame(t); }); };
    run();
    return {
      sync,
      sleep(on) {
        if (on && !off) { off = performance.now(); cancelAnimationFrame(raf); }
        else if (!on && off) { const d = performance.now() - off; off = 0; for (const b of birds.values()) b.next += d; run(); }
      },
      hold(id, on) { const b = birds.get(id); if (b) b.held = on; },
      at(id) { const b = birds.get(id); return b && { x: b.x / 8, y: (b.y - b.lift) / 6, w: b.w }; },
    };
  }

  const Flock = { create, pick, crowded, moveKind, HABITAT, ZONES };
  if (typeof module !== 'undefined' && module.exports) module.exports = Flock; else root.Flock = Flock;
})(typeof window !== 'undefined' ? window : globalThis);
