/* 庭の鳥の動き。どこへ行くかを決める計算（Node でテストできる）と、画面での移動。 */
(function (root) {
  'use strict';
  // 座標は庭の絵と同じ 800×600。足もとの位置を表す。
  const lineY = (pts) => (x) => {
    let i = 1; while (i < pts.length - 1 && x > pts[i][0]) i++;
    const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  };
  const between = (r, a, b) => a + (b - a) * r();

  /* 行き先と、それぞれの鳥が行くところ。データは areas/ にある */
  const LIST = root.Areas || require('./areas/index.js'), BIRDS = Object.assign({}, ...LIST.map((a) => a.birds));
  const ZONES = Object.assign({}, ...LIST.map((a) => a.zones({ between, lineY }))), GROUND = LIST.flatMap((a) => a.ground), WATER = LIST.flatMap((a) => a.water);
  const HABITAT = Object.fromEntries(Object.entries(BIRDS).map(([id, b]) => [id, b.zones]));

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
  function moveKind(from, to, id) {
    const d = Math.hypot(to.x - from.x, to.y - from.y), g = (z) => GROUND.includes(z);
    if (from.zone === to.zone && WATER.includes(to.zone)) return 'swim';
    if (g(from.zone) && g(to.zone) && (d < 230 || BIRDS[id].runs)) return 'walk';
    if (from.zone === to.zone && d < 130) return 'hop';
    return 'fly';
  }
  /* できごとの場面で、その位置が水の上か。水なら、泳ぐゾーンの名前 */
  const WET = LIST.filter((a) => a.yard && a.yard.water).map((a) => a.yard.water);
  const wetAt = (id, x, y) => (WET.find(([z, l, t, r, b]) => HABITAT[id].includes(z) && x >= l && x <= r && y >= t && y <= b) || [''])[0];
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
    /* できごとの場面。cast: 鳥 -> [x, y, しぐさ, 左を向くか]。全員が着いたら onReady を呼ぶ */
    let ready = null;
    const pose = (b, on) => { b.el.classList.forEach((c) => { if (c.startsWith('do-')) b.el.classList.remove(c); }); if (on) b.el.classList.add('do-' + on); };
    function arrive(b) {
      b.role.here = true; b.next = Infinity; face(b, !!b.role.left); pose(b, b.role.pose);
      if (ready && [...birds.values()].every((o) => !o.role || o.role.here)) { const f = ready; ready = null; f(); }
    }
    function direct(cast, onReady) {
      const now = performance.now(); ready = onReady;
      const stars = Object.entries(cast).map(([id, [x, y, act, left]]) => { const b = birds.get(id); pose(b); b.role = { x, y, pose: act, left, here: false }; b.el.classList.add('star'); return b; });
      host.classList.add('show'); // 主役のほかは、うすくする
      for (const b of birds.values()) if (!b.role && stars.some((o) => crowded(b.move ? b.move.to.x : b.x, b.move ? b.move.to.y : b.y, b.w, { x: o.role.x, y: o.role.y, w: o.w })) && !b.move) b.next = now; // 場所をあける
      for (const b of stars) {
        const to = { zone: wetAt(b.id, b.role.x, b.role.y), x: b.role.x, y: b.role.y };
        if (Math.hypot(to.x - b.x, to.y - b.y) < 4 && !b.move) { arrive(b); continue; }
        start(b, now, to);
      }
    }
    function release() {
      ready = null; const now = performance.now(); host.classList.remove('show');
      for (const b of birds.values()) if (b.role) { b.role = null; b.el.classList.remove('star'); pose(b); b.next = now + 800 + Math.random() * 4000; }
    }
    function start(b, now, go) {
      const to = go || pick(b.id, b.w, others(b.id));
      b.next = now + rest();
      if (b.move) b.el.classList.remove(b.move.kind);
      if (!to) return;
      if (still.matches) { b.move = null; b.lift = 0; Object.assign(b, to); place(b); wet(b, true); if (go) arrive(b); return; }
      const d = Math.hypot(to.x - b.x, to.y - b.y), kind = go ? (b.zone && b.zone === to.zone ? 'swim' : BIRDS[b.id].runs || d < 140 && Math.abs(to.y - b.y) < 20 ? 'walk' : 'fly') : moveKind(b, to, b.id);
      b.move = { kind, to, x: b.x, y: b.y, t: 0, dur: Math.max(kind === 'fly' ? 900 : 400, d / SPEED[kind] / (BIRDS[b.id].runs ? 2 : 1) * 1000), hops: Math.max(1, Math.round(d / 30)), arc: Math.min(90, 25 + d * 0.15) };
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
        if (m.t >= 1) { b.el.classList.remove(m.kind); b.zone = m.to.zone; wet(b, true); b.lift = 0; b.move = null; if (b.role) arrive(b); else b.next = now + rest(); }
        place(b);
      }
      raf = requestAnimationFrame(frame);
    }
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame((t) => { last = t; frame(t); }); };
    run();
    return {
      sync, direct, release,
      sleep(on) {
        if (on && !off) { off = performance.now(); cancelAnimationFrame(raf); }
        else if (!on && off) { const d = performance.now() - off; off = 0; for (const b of birds.values()) b.next += d; run(); }
      },
      hold(id, on) { const b = birds.get(id); if (b) b.held = on; },
      at(id) { const b = birds.get(id); return b && { x: b.x / 8, y: (b.y - b.lift) / 6, w: b.w }; },
    };
  }

  const Flock = { wetAt, create, pick, crowded, moveKind, HABITAT, ZONES };
  if (typeof module !== 'undefined' && module.exports) module.exports = Flock; else root.Flock = Flock;
})(typeof window !== 'undefined' ? window : globalThis);
