/* シマエナガ以外の114種の3Dモデル。体形・くちばし・翼・尾・足・色を指定して組み立てる。 */
(function (root) {
  'use strict';
  const M = root.Models || require('./models.js'), { V, ss, hex, grad, onSurface, KIND } = M;
  const DEG = Math.PI / 180, box = (v, lo, hi, s) => ss(lo - s, lo + s, v) * (1 - ss(hi - s, hi + s, v)), near = (x, y, r) => 1 - ss(r * 0.75, r * 1.25, Math.hypot(x, y));
  const polar = (a, e, r) => [Math.cos(a * DEG) * Math.cos(e * DEG) * r, Math.sin(e * DEG) * r, Math.sin(a * DEG) * Math.cos(e * DEG) * r];
  /* 色を順に塗り重ねる。[色, 濃さ0〜1] の並び */
  const paint = (base, ...layers) => layers.reduce((c, [x, k]) => (k > 0 ? V.mix(c, x, Math.min(1, k)) : c), base);

  function bird(o) {
    const f = M.blobs(o.balls, o.k || 0.28), m = M.solids(), body = o.balls[0], hb = o.balls[o.headBall || 1], hc = hb.slice(0, 3), hr = (hb[3] + hb[4] + hb[5]) / 3;
    const neck = o.neck || [hc[0] - 0.12, hc[1] - 0.24, 0], ax = V.sub(hc, neck), al = V.dot(ax, ax);
    const along = (p) => V.dot(V.sub(p, neck), ax) / al, headOf = (p) => ss(-0.1, 0.6, along(p));
    const [ba, bodyFur, headFur] = [o.beak, ...(o.fur || [0.085, 0.045])];
    const beakAt = onSurface(f, V.add(hc, polar(0, ba.e ?? -10, hr * 1.1))), E = o.eye;
    const eyes = [-1, 1].map((s) => { const q = polar(E.a, E.e, hr); return onSurface(f, V.add(hc, [q[0], q[1], q[2] * s]), E.r * 0.05); });

    eyes.forEach((q) => {
      const n = V.norm(V.add(grad(f, q), [E.front ?? 0.25, 0, 0])); m.eye(q, n, E.r, E.iris);
      if (E.ring) { // 目のまわりの輪
        const x = V.norm(V.cross([0, 1, 0], n)), y = V.cross(n, x);
        for (const k of [1.12, 1.36]) m.tube(Array.from({ length: 25 }, (_, i) => V.add(V.add(V.add(q, x, Math.cos(i / 12 * Math.PI) * E.r * k), y, Math.sin(i / 12 * Math.PI) * E.r * k), n, E.r * 0.34)), () => E.r * 0.2, E.ring, KIND.ring, 1, 6);
      }
    });
    // くちばし
    const dir = V.norm([1, ba.up || 0, 0]), NB = 22;
    m.tube(Array.from({ length: NB + 1 }, (_, i) => { const t = i / NB, p = V.add(beakAt, dir, -0.05 + t * (ba.len + 0.05)); p[1] -= (ba.curve || 0) * t * t + (ba.hook || 0) * t ** 6; return p; }),
      (t, u) => { const r = ba.r * ((1 - t) ** (ba.sharp || 0.65)) + 0.002; return r * Math.hypot(Math.cos(u * 2 * Math.PI) * (ba.wide || 1), Math.sin(u * 2 * Math.PI)); }, ba.c, KIND.beak, 1, 20);

    // 翼。根もと root から先 tip へ、spread の幅で羽を重ねる
    const W = o.wing; let wingMask = () => 0;
    if (W) {
      const L = Math.hypot(W.tip[0] - W.root[0], W.tip[1] - W.root[1]), d = [(W.tip[0] - W.root[0]) / L, (W.tip[1] - W.root[1]) / L], u = [d[1], -d[0]], z0 = body[5] + 0.12, lift = W.lift ?? bodyFur * 0.72, n = W.n || 9;
      const at = (a, b, z) => [W.root[0] + d[0] * L * a + u[0] * b * W.spread, W.root[1] + d[1] * L * a + u[1] * b * W.spread, z];
      const lay = (a, b, off) => (t) => {
        const o1 = off * (0.25 + 0.75 * ss(0, 0.35, t)); let p = V.mix(a, b, t); const q = onSurface(f, p, o1);
        p = f(p) < o1 ? q : V.mix(q, p, ss(0.4, 0.85, t)); return { p, n: grad(f, p) };
      };
      const pick = (c, i) => (Array.isArray(c[0]) ? c[i % c.length] : c);
      for (const s of [-1, 1]) {
        for (let i = 0; i < n; i++) { // 風切羽。下ほど長い
          const k = i / (n - 1), inner = k > 0.45;
          m.feather(lay(at(-0.02 + k * 0.1, k - 0.5, s * z0), at(1 - k * 0.55, k * 0.62 - 0.42, s * ((W.zt ?? 0.2) + k * 0.2)), lift + i * 0.005), (W.width || 0.19) * W.spread, pick(inner && W.inner || W.flight, i),
            { c: inner && W.innerEdge || W.edge || pick(W.flight, i), from: inner ? 0.45 : 0.66, side: -s }, 0, W.flightTip);
        }
        [[-0.08, 0.32, 0], [-0.17, 0.13, 1]].forEach(([a, b, row]) => { // 雨おおい羽
          for (let i = 0; i < 7; i++) { const k = i / 6; m.feather(lay(at(a + 0.12 * (k * 2 - 1) ** 2, k * 0.94 - 0.47, s * z0), at(b, k * 0.94 - 0.5, s * z0), lift + 0.03 + row * 0.01 + i * 0.002), 0.185 * W.spread, pick(W.covert, i), { c: W.covertEdge || pick(W.covert, i), from: 0.55, both: true }, 0, W.bar && (W.bar === 2 || !row) ? { c: W.barColor, from: 0.8 } : null); }
        });
      }
      wingMask = (p) => { const x = p[0] - W.root[0], y = p[1] - W.root[1], a = (x * d[0] + y * d[1]) / L, b = (x * u[0] + y * u[1]) / W.spread; return ss(-0.17, -0.06, a) * ss(1, 0.85, a) * ss(0.62, 0.45, Math.abs(b + a * 0.12) + a * 0.15) * ss(0.1, 0.2, Math.abs(p[2])); };
    }
    // 尾
    const T = o.tail && { n: 7, ...o.tail };
    if (T) {
      const d = V.norm([T.dir[0], T.dir[1], 0]), up = [d[1], -d[0], 0], h = (T.n - 1) / 2;
      for (let i = 0; i < T.n; i++) {
        const k = i - h, a = Math.abs(k) / h, L = T.len * (1 + (T.fork || -0.2) * a ** (T.fork > 0 ? 3 : 1));
        const c = T.c(a, k), w = T.width * (T.fork > 0 ? 1 - 0.5 * a : 1);
        m.feather((t) => { const p = V.add(V.add([T.root[0], T.root[1], k * (0.01 + (T.spread || 0.03) * t)], d, L * t), up, -(T.droop || 0.05) * t * t - a * 0.03); return { p, n: V.norm(V.add(up, [0, 0, k * 0.1])) }; }, w, c[0], { c: c[1] || c[0], from: 0.25, side: Math.sign(k) || 1 }, -1, T.tip);
      }
    }
    if (o.extra) o.extra(m, { f, eyes, beakAt, hc, hr });
    stand(m, o.stand || {});

    // 背と腹の境目は、腰へ向かう体の傾きに合わせる
    const rump = o.balls.reduce((a, b) => (b[0] < a[0] ? b : a)), by = (p) => { const k = ss(body[0], rump[0] - rump[3] * 0.6, p[0]); return (p[1] - body[1] - (rump[1] - body[1]) * k) / (body[4] + (rump[4] - body[4]) * k); };
    const ctx = (p, n) => {
      const q = V.sub(p, hc), z = Math.abs(p[2]), eye = Math.min(...eyes.map((e) => V.len(V.sub(p, e))));
      return { p, n, x: p[0], y: p[1], z, a: Math.atan2(z, q[0]) / DEG, e: Math.atan2(q[1], Math.hypot(q[0], z)) / DEG, H: ss(0.12, 0.42, along(p)), t: along(p), by: by(p), eye, B: Math.max(ss(-0.05, 0.3, by(p) + n[1] * 0.25), ss(rump[0] + 0.3, rump[0] - rump[3] * 0.2, p[0]) * ss(-0.35, 0.05, n[1])) };
    };
    const length = (p) => {
      const e = Math.min(...eyes.map((q) => V.len(V.sub(p, q)))), b = V.len(V.sub(p, beakAt)), br = ba.r * Math.max(1, ba.wide || 1);
      return V.mix([bodyFur], [headFur], headOf(p))[0] * (0.05 + 0.95 * ss(E.r * 1.03, E.r * (E.ring ? 3.2 : 2.6), e)) * (0.1 + 0.9 * ss(br * 0.8, br * 3.2, b)) * (1 - 0.85 * wingMask(p)) * (o.trim ? o.trim(ctx(p, [0, 0, 0])) : 1);
    };
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const b of o.balls) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], b[i] - b[i + 3] - 0.15); hi[i] = Math.max(hi[i], b[i] + b[i + 3] + 0.15); }
    return { sdf: f, box: [lo, hi], cell: o.cell || 0.032, color: (p, n) => o.color(ctx(p, n)), length, flowFrom: V.add(beakAt, [0.15, 0.05, 0]), neck, head: headOf, solid: m, lid: o.lid, zoom: o.zoom, view: o.view, yaw: o.yaw, touch: bodyFur * 0.5 };
  }

  /* 足と、とまる場所（枝か岩） */
  function stand(m, { on = 'branch', y = -0.83, x = 0.06, z = 0.16, hip = [0, -0.42], r = 0.02, c = hex('#5b4a42'), toe = 1, rock = hex('#7f8a78'), thigh = 0, br = 0.085 }) {
    const foot = y + (on === 'branch' ? br : 0.02);
    for (const s of [-1, 1]) {
      const a = [hip[0], hip[1], s * z], b = [x + 0.01, foot, s * z], knee = [x - 0.06, (hip[1] + foot) / 2, s * z];
      const path = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return V.mix(V.mix(a, knee, t), V.mix(knee, b, t), t); });
      m.tube(path, (t) => r * (1 + 0.25 * box(t, 0.45, 0.55, 0.05)) + thigh * (1 - ss(0.1, 0.55, t)), c, KIND.leg, 0);
      for (const [dz, dir] of [[-0.075, 1], [0, 1], [0.075, 1], [0, -1]]) {
        m.tube([0, 1, 2, 3, 4, 5, 6].map((i) => {
          const k = i / 6; if (on !== 'branch') return [x + dir * k * 0.2 * toe * (dir < 0 ? 0.6 : 1), y + 0.018 * toe + Math.sin(k * Math.PI) * 0.015, s * z + dz * 1.5 * toe * k];
          const w = k * 1.75 * dir; return [x + Math.sin(w) * (br + 0.014 * toe), y + Math.cos(w) * (br + 0.014 * toe), s * z + dz * toe * Math.min(1, i / 3)];
        }), (t) => r * 1.1 * (1 - t * 0.5), c, KIND.leg, 0);
      }
    }
    if (on === 'branch') {
      const bend = (q) => [x + Math.sin(q * 1.3) * 0.05, y + (Math.abs(q) > 0.35 ? Math.sin((Math.abs(q) - 0.35) * 1.4) * 0.06 * Math.sign(q) : 0), q];
      m.tube(Array.from({ length: 121 }, (_, i) => bend(-9 + i * 0.15)), (t, u) => br * (1 + 0.035 * Math.sin(Math.round(u * 16) % 16 * 7 + t * 80)) * (1.15 - t * 0.3), hex('#7a5a44'), KIND.bark, 0, 16);
    } else {
      const top = (X, Z) => { const q = Math.hypot(X - x, Z); return y - 0.09 * Math.max(0, q - 0.25) ** 2 - ss(0.4, 1, q) * 0.025 * (Math.sin(X * 7) + Math.sin(Z * 6 + 1)); };
      m.grid(40, 16, (u, t) => { const q = t * 2.8, X = x + Math.cos(u * 2 * Math.PI) * q, Z = Math.sin(u * 2 * Math.PI) * q, e = 0.02; return { p: [X, top(X, Z), Z], n: V.norm([top(X - e, Z) - top(X + e, Z), 2 * e, top(X, Z - e) - top(X, Z + e)]), c: rock, uv: [X, Z], kind: KIND.ground }; });
    }
  }

  const K = hex('#17181b'), WHITE = hex('#f8f6f0');
  const SONG = [[0, -0.06, 0, 0.55, 0.44, 0.43], [0.36, 0.42, 0, 0.34, 0.31, 0.31], [-0.46, -0.16, 0, 0.38, 0.22, 0.22]];
  /* 小鳥の共通の体つき */
  const song = (o) => bird({
    balls: SONG, lid: hex('#cfc6b8'), zoom: 1.1, view: [0.2, 0.06], ...o, eye: { a: 54, e: 8, r: 0.052, ...o.eye }, beak: { len: 0.17, r: 0.045, c: K, ...o.beak },
    wing: { root: [0.14, 0.0], tip: [-0.92, -0.22], spread: 0.36, ...o.wing }, tail: { root: [-0.6, -0.15], dir: [-1, -0.24], len: 0.72, n: 7, width: 0.06, ...o.tail },
  });

  /* 水鳥の共通の体つき */
  const DUCK = [[-0.05, -0.12, 0, 0.7, 0.4, 0.42], [0.42, 0.5, 0, 0.27, 0.24, 0.23], [0.38, 0.16, 0, 0.23, 0.32, 0.21], [-0.62, -0.06, 0, 0.34, 0.2, 0.22]];
  const duck = (o) => bird({
    balls: DUCK, neck: [0.34, 0.12, 0], fur: [0.055, 0.035], zoom: 0.98, view: [0.05, 0.05], ...o, eye: { a: 60, e: 12, r: 0.042, ...o.eye }, beak: { len: 0.3, r: 0.075, wide: 1.2, sharp: 0.4, up: -0.16, e: -14, ...o.beak },
    stand: { on: 'rock', y: -0.84, z: 0.17, hip: [-0.02, -0.45], x: 0.04, r: 0.03, toe: 1.25, ...o.stand }, wing: { root: [0.12, 0.02], tip: [-1.0, 0.0], spread: 0.32, ...o.wing }, tail: o.tail === null ? null : { root: [-0.8, -0.04], dir: [-1, 0.1], len: 0.36, width: 0.075, ...o.tail },
  });

  /* インコ・オウムの共通の体つき。体を立て、くちばしは丸くまがる */
  const parrot = (o) => bird({
    balls: [[0, -0.1, 0, 0.44, 0.49, 0.41], [0.17, 0.46, 0, 0.35, 0.33, 0.33], [-0.28, -0.4, 0, 0.29, 0.3, 0.25]], neck: [0.06, 0.24, 0], fur: [0.08, 0.05], zoom: 0.94, view: [0.1, 0.02], yaw: -0.8, ...o,
    beak: { len: 0.1, r: 0.095, hook: 0.12, curve: 0.04, sharp: 0.42, wide: 0.75, e: -8, ...o.beak }, eye: { a: 54, e: 8, r: 0.05, ...o.eye }, stand: { y: -0.9, hip: [0.02, -0.5], z: 0.15, r: 0.026, toe: 1.15, ...o.stand },
    wing: { root: [0.03, 0.12], tip: [-0.58, -0.82], spread: 0.44, ...o.wing }, tail: { root: [-0.4, -0.54], dir: [-0.55, -0.84], len: 0.6, width: 0.08, spread: 0.02, ...o.tail },
  });

  /* 海にもぐる鳥の共通の体つき。体を立てて、岩にとまる */
  const auk = (o) => bird({
    balls: [[0, -0.1, 0, 0.42, 0.5, 0.39], [0.22, 0.52, 0, 0.28, 0.25, 0.24], [0.1, 0.24, 0, 0.29, 0.3, 0.27], [-0.28, -0.34, 0, 0.3, 0.27, 0.25]], neck: [0.1, 0.28, 0], fur: [0.06, 0.035], zoom: 0.96, view: [0.04, 0.06], yaw: -0.74, lid: hex('#77706a'), ...o,
    eye: { a: 56, e: 10, r: 0.042, ...o.eye }, beak: { e: -10, wide: 0.7, ...o.beak }, stand: { on: 'rock', y: -0.88, hip: [0.02, -0.5], z: 0.16, r: 0.034, toe: 1.3, rock: hex('#7d8288'), ...o.stand },
    wing: { root: [0.06, 0.06], tip: [-0.68, -0.54], spread: 0.38, flight: [hex('#1b1b1e'), hex('#242427')], edge: hex('#3b3b40'), covert: hex('#26262a'), covertEdge: hex('#3b3b40'), ...o.wing }, tail: { root: [-0.46, -0.44], dir: [-0.9, -0.5], len: 0.3, width: 0.07, n: 5, c: () => [hex('#1d1d20')], ...o.tail },
  });

  /* ハヤブサのなかまの共通の体つき */
  const falcon = (o) => bird({
    balls: [[0, -0.06, 0, 0.42, 0.52, 0.42], [0.2, 0.56, 0, 0.29, 0.26, 0.27], [0.07, 0.3, 0, 0.31, 0.3, 0.3], [-0.26, -0.42, 0, 0.27, 0.3, 0.24]], neck: [0.08, 0.3, 0], k: 0.26, fur: [0.075, 0.05], zoom: 0.94, view: [0.02, 0.04], yaw: -0.8, lid: hex('#d9b53a'), ...o,
    beak: { len: 0.12, r: 0.075, hook: 0.1, curve: 0.03, sharp: 0.45, wide: 0.7, c: (t) => (t < 0.35 ? hex('#ecc030') : hex('#48545f')), e: -8, ...o.beak }, eye: { a: 50, e: 8, r: 0.054, iris: hex('#3a2a20'), ring: hex('#ecc030'), ...o.eye },
    stand: { y: -0.94, hip: [0.02, -0.5], z: 0.15, r: 0.034, toe: 1.45, c: hex('#e8b934'), thigh: 0.055 },
    wing: { root: [0.02, 0.18], tip: [-0.56, -1.02], spread: 0.44, zt: 0.16, ...o.wing }, tail: { root: [-0.38, -0.6], dir: [-0.45, -0.9], width: 0.085, ...o.tail },
  });

  /* フクロウのなかまの共通の体つき。顔は丸い円盤。ear: [色, 長さ, 開き] */
  const owl = ({ body, dark, pale, face, rim, iris, ear, streak = 13, horiz = 0, ...o }) => bird({
    balls: [[0, -0.1, 0, 0.46, 0.55, 0.45], [0.08, 0.5, 0, 0.39, 0.34, 0.4], [-0.24, -0.42, 0, 0.29, 0.32, 0.29]], neck: [0.0, 0.29, 0], fur: [0.1, 0.06], yaw: -1.12, zoom: 0.92, view: [0.02, 0.06], lid: body, ...o,
    beak: { len: 0.1, r: 0.05, hook: 0.08, up: -0.5, sharp: 0.55, c: hex('#4b5157'), e: -12, ...o.beak }, eye: { a: 28, e: 5, r: 0.08, front: 0.6, iris },
    stand: { y: -0.92, hip: [0.02, -0.55], z: 0.16, r: 0.04, toe: 1.25, thigh: 0.05, ...o.stand },
    wing: { root: [0.0, 0.12], tip: [-0.52, -0.98], spread: 0.52, zt: 0.23, flight: [dark, V.mix(dark, body, 0.35)], edge: V.mix(body, pale, 0.35), covert: [body, V.mix(dark, body, 0.5)], covertEdge: V.mix(body, pale, 0.5), bar: 1, barColor: pale }, tail: { root: [-0.37, -0.58], dir: [-0.5, -0.86], len: 0.52, width: 0.09, c: () => [dark, body] },
    extra(m, { hc }) { // 頭の羽角
      if (ear) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) m.feather((t) => ({ p: V.add(hc, [0.1 - 0.05 * i - 0.06 * t, 0.2 + ear[1] * (1 - i * 0.12) * t, s * (0.17 + 0.02 * i + ear[2] * t)]), n: V.norm([0.6, 0.2, s * (i - 2) * 0.3]) }), 0.05, ear[0], { c: V.mix(ear[0], pale, 0.4), from: 0.7, both: true }, 1);
    },
    color: (c) => {
      const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.35, 0.8, Math.sin(w * streak)) * ss(-0.5, 0.2, Math.sin(c.y * 14 + 1.4 * Math.cos(w * 6.5))), h = horiz * ss(0.6, 0.9, Math.sin(c.y * 44 + Math.sin(w * 8)));
      const disc = ss(0.35, 0.3, c.eye) * ss(88, 74, c.a);
      return paint(pale, [body, h * 0.5], [dark, s * 0.85], [body, ss(0.06, -0.12, c.x)], [dark, ss(0.06, -0.12, c.x) * s * 0.5], [body, ss(0.0, 0.3, c.t)], [dark, c.H * ss(0.3, 0.8, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.36)) * 0.6], [dark, c.H * ss(0.41, 0.35, c.eye) * ss(100, 82, c.a) * 0.8], [face, c.H * disc], [rim, c.H * ss(0.16, 0.1, c.eye)], [pale, c.H * ss(9, 5, c.a) * box(c.e, 4, 34, 6) * 0.7]);
    },
  });

  const build = {
    suzume() {
      const cap = hex('#7d3f26'), back = hex('#96653f'), buff = hex('#dccfbc'), grey = hex('#e9e2d6');
      return song({
        beak: { len: 0.15, r: 0.066, sharp: 0.8 }, stand: { c: hex('#b58a78') }, lid: hex('#b9a394'),
        wing: { flight: [hex('#4c3425'), hex('#5a3e2b')], edge: hex('#b48a5e'), covert: hex('#6d3f25'), covertEdge: hex('#a3714a'), bar: 2, barColor: hex('#f1e6d2') },
        tail: { c: () => [hex('#59402f'), hex('#8a6a4c')] },
        color: (c) => {
          const line = 17 - 32 * ss(95, 150, c.a), streak = ss(0.35, 0.8, Math.sin(c.z * 42 + Math.sin(c.x * 6)));
          const bodyC = paint(grey, [buff, ss(-0.1, -0.5, c.x) + ss(0.25, 0.38, c.z) * 0.6], [back, c.B], [K, c.B * streak * 0.75 * ss(0.3, 0.1, c.x)]);
          return paint(bodyC, [WHITE, c.H], [cap, c.H * ss(line - 4, line + 4, c.e)], [K, c.H * near((c.a - 90) / 17, (c.e + 14) / 14, 1)], [K, c.H * box(c.a, -9, 47, 5) * box(c.e, -9, 15, 4)], [K, ss(-0.15, 0.1, c.t) * box(c.a, -9, 24, 6) * ss(-8, -16, c.e) * ss(0.1, 0.3, c.x)]);
        },
      });
    },
    mejiro() {
      const g = hex('#98ab35'), y = hex('#e6cf3c'), belly = hex('#eeeae0'), flank = hex('#cbb29a');
      return song({
        balls: [[0, -0.05, 0, 0.53, 0.44, 0.43], [0.32, 0.4, 0, 0.35, 0.32, 0.32], [-0.44, -0.14, 0, 0.36, 0.22, 0.22]],
        eye: { r: 0.05, ring: hex('#ffffff'), iris: hex('#8a5a2c') }, beak: { len: 0.18, r: 0.033, curve: 0.02 }, stand: { c: hex('#6d747c') }, lid: hex('#b9c37a'),
        wing: { flight: [hex('#4b4f26'), hex('#565b2a')], edge: hex('#a9b944'), covert: hex('#8a9c33'), covertEdge: hex('#a3b445') }, tail: { len: 0.55, c: () => [hex('#565b2a'), hex('#8f9f3a')] },
        color: (c) => paint(belly, [flank, ss(0.2, 0.36, c.z) * (1 - c.B) * 0.7], [g, Math.max(c.B, c.H)], [y, ss(-0.35, 0.05, c.t) * ss(-10, -26, c.e) * ss(100, 70, c.a)], [y, 0.5 * c.H * box(c.a, -9, 25, 9) * ss(25, 5, c.e)], [K, 0.55 * c.H * box(c.a, 22, 42, 6) * box(c.e, -3, 9, 4)]),
      });
    },
    shijukara() {
      const olive = hex('#8f9c4c'), slate = hex('#6f8494');
      return song({
        beak: { len: 0.13, r: 0.045 }, stand: { c: hex('#5d6a75') }, lid: hex('#5a5f66'), eye: { e: 10 },
        wing: { flight: [hex('#2f3a44'), hex('#3a4752')], edge: hex('#a9bccb'), covert: slate, covertEdge: hex('#8ca2b3'), bar: 1, barColor: WHITE },
        tail: { len: 0.78, c: (a) => (a > 0.9 ? [WHITE] : [hex('#3b4650'), slate]) },
        color: (c) => {
          const tie = ss(0.1, 0.065, c.z) * ss(-0.05, -0.3, c.by) + ss(0.3, 0.16, c.z) * ss(-0.6, 0.1, c.by) * ss(0.22, 0.4, c.x);
          return paint(WHITE, [hex('#e4ded0'), ss(0.25, 0.4, c.z) * 0.7], [slate, c.B], [olive, c.B * ss(-0.12, 0.12, c.x)], [K, Math.min(1, tie)], [K, Math.max(c.H, ss(-0.05, 0.2, c.t) * ss(110, 90, c.a))], [WHITE, ss(-0.1, 0.12, c.t) * near((c.a - 82) / 33, (c.e + 17) / 18, 1)], [WHITE, 0.7 * ss(0.02, 0.12, c.t) * near((c.a - 178) / 26, (c.e + 22) / 11, 1)]);
        },
      });
    },
    tsubame() {
      const blue = hex('#1c2f5c'), red = hex('#a33a22'), cream = hex('#f6efe4');
      return song({
        balls: [[0, -0.04, 0, 0.54, 0.4, 0.4], [0.38, 0.34, 0, 0.32, 0.28, 0.3], [-0.5, -0.14, 0, 0.38, 0.19, 0.2]], fur: [0.065, 0.035],
        beak: { len: 0.1, r: 0.042, wide: 1.5, sharp: 0.7 }, eye: { a: 56, e: 10 }, lid: hex('#3c4a72'), stand: { hip: [0, -0.38], c: hex('#4a4040') },
        wing: { root: [0.16, 0.0], tip: [-1.35, -0.26], spread: 0.32, zt: 0.12, flight: [hex('#1a2140'), hex('#212a4c')], edge: hex('#33406b'), covert: blue, covertEdge: hex('#2f4a86') },
        tail: { root: [-0.7, -0.16], len: 0.62, fork: 1.35, spread: 0.075, width: 0.055, c: () => [hex('#1a2140'), hex('#2a3763')] },
        color: (c) => paint(cream, [blue, Math.max(c.B, c.H, ss(-0.55, -0.2, c.t) * ss(0.1, 0.25, c.x))], [red, ss(-0.2, 0.05, c.t) * ss(-2, -14, c.e) * ss(72, 52, c.a)], [red, c.H * box(c.a, -9, 26, 6) * box(c.e, 8, 38, 6)]),
      });
    },
    karasu({ more = {} } = {}) {
      const black = hex('#17181e'), blue = hex('#2c3a66'), violet = hex('#3a2f55');
      return bird({
        balls: [[0, -0.08, 0, 0.6, 0.43, 0.42], [0.42, 0.42, 0, 0.3, 0.28, 0.27], [0.3, 0.16, 0, 0.27, 0.28, 0.28], [-0.5, -0.16, 0, 0.38, 0.22, 0.22]], fur: [0.07, 0.045], zoom: 0.94, view: [0.06, 0.06],
        beak: { len: 0.38, r: 0.098, hook: 0.05, curve: 0.05, sharp: 0.5, wide: 0.72, up: 0.02, c: hex('#1b1c20') }, eye: { a: 54, e: 8, r: 0.046, iris: hex('#5a4030') }, lid: hex('#3c3e47'), stand: { c: hex('#1f2024'), r: 0.03, toe: 1.3 },
        wing: { root: [0.12, 0], tip: [-1.02, -0.22], spread: 0.42, flight: [hex('#15161c'), hex('#1b1d26')], edge: hex('#2a3048'), covert: hex('#191b23'), covertEdge: hex('#2b3350') }, tail: { root: [-0.62, -0.16], dir: [-1, -0.2], len: 0.68, width: 0.08, c: () => [hex('#15161c'), hex('#2b3352')] },
        color: (c) => paint(black, [blue, c.B * 0.2], [violet, 0.25 * box(c.t, -0.2, 0.3, 0.15)], [blue, 0.15 * c.H * ss(10, 40, c.e)]),
        ...more,
      });
    },
    dobato() {
      const grey = hex('#8f9bab'), head = hex('#56657e'), green = hex('#2f7d66'), purple = hex('#7a4f8c'), bar = hex('#2e3542');
      return bird({
        balls: [[0, -0.08, 0, 0.62, 0.46, 0.44], [0.42, 0.5, 0, 0.25, 0.23, 0.23], [0.29, 0.2, 0, 0.27, 0.3, 0.27], [-0.52, -0.14, 0, 0.36, 0.22, 0.23]], neck: [0.27, 0.16, 0], fur: [0.055, 0.032], zoom: 0.96, view: [0.12, 0.08],
        beak: { len: 0.17, r: 0.042, hook: 0.02, c: (t) => (t < 0.32 ? hex('#eeece6') : hex('#44474e')) }, eye: { a: 60, e: 8, r: 0.044, iris: hex('#e0702a') }, lid: hex('#a3abb5'), stand: { on: 'rock', y: -0.84, c: hex('#c44a42'), r: 0.028, hip: [0, -0.44], rock: hex('#9a9a94') },
        wing: { root: [0.12, 0.0], tip: [-1.0, -0.14], spread: 0.44, flight: [hex('#66707f'), hex('#727d8d')], edge: hex('#a4aebb'), inner: hex('#b3bdc9'), innerEdge: hex('#c6ced8'), covert: hex('#b0bac6'), covertEdge: hex('#c4ccd6'), bar: 1, barColor: bar }, tail: { root: [-0.66, -0.14], dir: [-1, -0.14], len: 0.5, width: 0.085, c: () => [hex('#6b7687'), hex('#8b96a6')], tip: { c: bar, from: 0.78 } },
        color: (c) => { const n = box(c.t, -0.25, 0.42, 0.12), s = 0.5 + 0.5 * Math.sin(c.t * 9 + c.a * 0.03); return paint(grey, [hex('#a5b0bd'), ss(0, -0.7, c.by) * 0.5], [head, ss(0.2, 0.45, c.t)], [green, n * ss(0.05, 0.35, c.t) * 0.9], [purple, n * ss(0.25, -0.1, c.t) * (0.6 + 0.4 * s)]); },
      });
    },
    kijibato() {
      const wine = hex('#a98a7e'), grey = hex('#8f9098'), dark = hex('#40342d'), rust = hex('#c4713f');
      return bird({
        balls: [[0, -0.08, 0, 0.61, 0.45, 0.43], [0.41, 0.47, 0, 0.25, 0.23, 0.23], [0.28, 0.18, 0, 0.26, 0.29, 0.26], [-0.52, -0.14, 0, 0.36, 0.22, 0.22]], neck: [0.26, 0.15, 0], fur: [0.055, 0.032], zoom: 0.96, view: [0.12, 0.08],
        beak: { len: 0.16, r: 0.036, hook: 0.015, c: hex('#6d7682') }, eye: { a: 60, e: 8, r: 0.043, iris: hex('#d9592a') }, lid: hex('#b3a099'), stand: { c: hex('#ad4540'), r: 0.026, hip: [0, -0.44] },
        wing: { root: [0.12, 0.0], tip: [-0.98, -0.16], spread: 0.43, flight: [hex('#3a332f'), hex('#453c37')], edge: hex('#7b6c62'), inner: dark, innerEdge: rust, covert: dark, covertEdge: rust }, tail: { root: [-0.66, -0.14], dir: [-1, -0.16], len: 0.58, width: 0.08, c: () => [hex('#3d3e46'), hex('#5a5b64')], tip: { c: hex('#c9ccd2'), from: 0.86 } },
        color: (c) => { const patch = near((c.a - 100) / 34, (c.t - 0.12) / 0.17, 1); return paint(wine, [hex('#c2a59a'), ss(0, -0.7, c.by) * 0.7], [hex('#6f5f57'), c.B * 0.8], [grey, ss(-0.35, -0.6, c.x) * c.B], [grey, c.H * ss(18, 34, c.e) * 0.8], [Math.sin(c.t * 58) > 0 ? hex('#223a60') : hex('#dfe7ee'), patch]); },
      });
    },
    onaga() {
      const blue = hex('#5c94cf'), pale = hex('#8fbbe6'), grey = hex('#a8a29d'), white = hex('#f6f4f0');
      return bird({
        balls: [[0, -0.06, 0, 0.53, 0.4, 0.39], [0.36, 0.42, 0, 0.31, 0.28, 0.28], [-0.46, -0.15, 0, 0.36, 0.2, 0.2]], fur: [0.08, 0.045], zoom: 0.8, view: [0.42, 0.12],
        beak: { len: 0.21, r: 0.055, hook: 0.015, sharp: 0.65, c: K }, eye: { a: 54, e: 8, r: 0.047 }, lid: hex('#4b4d54'), stand: { c: hex('#2a2c30'), r: 0.025, toe: 1.1 },
        wing: { root: [0.12, 0], tip: [-0.9, -0.2], spread: 0.36, flight: [hex('#3f78b8'), hex('#4a84c4')], edge: hex('#cfe2f4'), covert: blue, covertEdge: pale }, tail: { root: [-0.6, -0.15], dir: [-1, -0.26], len: 1.5, fork: -0.5, width: 0.07, n: 9, c: () => [blue, pale], tip: { c: white, from: 0.88 } },
        color: (c) => paint(hex('#ebe7e2'), [grey, c.B], [white, ss(-0.15, 0.1, c.t) * ss(4, -8, c.e)], [K, ss(0.05, 0.25, c.t) * ss(-8, -1, c.e + 5 * ss(70, 130, c.a))]),
      });
    },
    uguisu() {
      const up = hex('#85795a'), under = hex('#dcd6c4');
      return song({
        balls: [[0, -0.06, 0, 0.53, 0.41, 0.39], [0.37, 0.38, 0, 0.31, 0.28, 0.28], [-0.46, -0.16, 0, 0.37, 0.2, 0.2]],
        beak: { len: 0.19, r: 0.036, c: hex('#5d4a38') }, eye: { r: 0.047 }, stand: { c: hex('#9a7a62') }, lid: hex('#b5a98a'),
        wing: { flight: [hex('#5c4f38'), hex('#665940')], edge: hex('#94865f'), covert: hex('#7b6e4f'), covertEdge: hex('#8f825f') }, tail: { len: 0.88, width: 0.062, c: () => [hex('#5f533c'), hex('#7d7053')] },
        color: (c) => paint(under, [hex('#b8ad90'), ss(0.18, 0.36, c.z) * 0.6], [up, c.B], [up, c.H * ss(-18, -2, c.e)], [hex('#efe9d3'), c.H * box(c.a, 12, 118, 7) * box(c.e - 4 * ss(60, 20, c.a), 17, 27, 3)], [hex('#4d432f'), c.H * box(c.a, 14, 108, 7) * box(c.e, 2, 13, 4)]),
      });
    },
    yamagara() {
      const rust = hex('#b5592a'), slate = hex('#66758a'), cream = hex('#f3e2bd');
      return song({
        balls: [[0, -0.06, 0, 0.54, 0.45, 0.45], [0.33, 0.41, 0, 0.35, 0.32, 0.33], [-0.44, -0.15, 0, 0.36, 0.22, 0.22]],
        beak: { len: 0.15, r: 0.052 }, stand: { c: hex('#5f6d7d') }, lid: hex('#6a6158'), eye: { e: 8 },
        wing: { flight: [hex('#3d4857'), hex('#475364')], edge: hex('#8494a8'), covert: slate, covertEdge: hex('#7c8ca1') }, tail: { len: 0.62, c: () => [hex('#475364'), slate] },
        color: (c) => paint(rust, [slate, c.B], [rust, c.B * box(c.x, -0.02, 0.2, 0.06)], [K, ss(-0.25, 0, c.t)], [cream, ss(-0.05, 0.15, c.t) * box(c.e, -22 + 14 * ss(70, 20, c.a), 9 + 12 * ss(35, 5, c.a), 4) * ss(125, 105, c.a)], [cream, ss(-0.2, 0, c.t) * ss(166, 174, c.a)], [K, 0.0]),
      });
    },
    sekirei() {
      const grey = hex('#4b545b');
      return song({
        balls: [[0, -0.08, 0, 0.56, 0.36, 0.35], [0.4, 0.32, 0, 0.29, 0.26, 0.27], [-0.5, -0.12, 0, 0.36, 0.18, 0.18]], fur: [0.065, 0.035], zoom: 0.95, view: [0.28, 0.12],
        beak: { len: 0.18, r: 0.034 }, eye: { r: 0.046, e: 10 }, stand: { on: 'rock', y: -0.86, hip: [0.02, -0.34], z: 0.13, r: 0.017, c: hex('#2c2c30') }, lid: hex('#8a8d90'),
        wing: { root: [0.14, -0.02], tip: [-0.95, -0.18], spread: 0.3, flight: [hex('#26292d'), hex('#30353a')], edge: hex('#e8e8e4'), inner: hex('#2c3136'), innerEdge: WHITE, covert: hex('#e9ebea'), covertEdge: hex('#aab2b6') },
        tail: { root: [-0.65, -0.12], dir: [-1, -0.04], len: 1.15, width: 0.05, spread: 0.022, c: (a) => (a > 0.6 ? [WHITE] : [K]) },
        color: (c) => paint(WHITE, [hex('#d5d8d8'), ss(0.2, 0.32, c.z) * 0.7], [grey, c.B], [WHITE, c.H], [K, ss(-0.05, 0.15, c.t) * ss(18, 27, c.e + 45 * ss(95, 130, c.a) - 12 * ss(35, 10, c.a))], [K, c.H * box(c.a, 16, 112, 5) * box(c.e, 5, 14, 3)], [K, box(c.t, -0.75, -0.02, 0.1) * ss(0.12, 0.28, c.x) * (1 - c.B * 0.4)]),
      });
    },
    ruribitaki() {
      const blue = hex('#2a62b4'), orange = hex('#e58a2e');
      return song({
        beak: { len: 0.14, r: 0.036 }, stand: { c: hex('#4a4340') }, lid: hex('#7f98c4'),
        wing: { flight: [hex('#3b4152'), hex('#41485c')], edge: hex('#4d7cc0'), covert: blue, covertEdge: hex('#4d84d0') }, tail: { len: 0.7, c: () => [hex('#26406e'), blue] },
        color: (c) => paint(hex('#f4efe4'), [orange, ss(0.2, 0.31, c.z) * box(c.by, -0.75, 0.25, 0.15) * ss(0.42, 0.25, c.x)], [blue, Math.max(c.B, c.H * ss(-24, -10, c.e - 22 * ss(40, 5, c.a)), ss(-0.2, 0.05, c.t) * ss(95, 120, c.a))], [WHITE, c.H * box(c.a, 4, 66, 6) * box(c.e, 21, 29, 3)], [hex('#3f7fdc'), c.B * ss(-0.35, -0.5, c.x) * 0.7]),
      });
    },
    kawasemi() {
      const teal = hex('#127f8c'), sky = hex('#35c3dd'), orange = hex('#dc7022'), dot = hex('#7fdbe0');
      return song({
        balls: [[0, -0.1, 0, 0.44, 0.45, 0.41], [0.26, 0.42, 0, 0.42, 0.35, 0.35], [-0.32, -0.24, 0, 0.32, 0.25, 0.23]], fur: [0.06, 0.035], view: [-0.02, 0.05],
        beak: { len: 0.66, r: 0.07, sharp: 0.72, c: hex('#26282c'), e: -8 }, eye: { a: 50, e: 6, r: 0.055 }, stand: { z: 0.12, r: 0.022, hip: [0.02, -0.5], c: hex('#d1452c') }, lid: hex('#c98a5a'),
        wing: { root: [0.1, 0.0], tip: [-0.68, -0.42], spread: 0.4, flight: [hex('#0d5a68'), hex('#11697a')], edge: hex('#1e9aa8'), covert: teal, covertEdge: hex('#1a95a0'), bar: 2, barColor: dot },
        tail: { root: [-0.45, -0.32], dir: [-1, -0.5], len: 0.36, n: 5, c: () => [hex('#1569a0'), sky] },
        color: (c) => {
          const scale = ss(0.35, 0.75, Math.sin(c.a * 0.42 + c.e * 0.1) * Math.sin(c.e * 0.42));
          return paint(orange, [teal, c.B], [sky, c.B * ss(0.17, 0.09, c.z) * ss(0.12, 0, c.x)], [teal, c.H], [dot, c.H * ss(12, 20, c.e) * scale * 0.9], [orange, c.H * box(c.a, 6, 98, 6) * box(c.e, -9, 14, 4) * (1 - box(c.a, 28, 40, 4) * ss(2, 8, c.e) * 0.6)], [WHITE, ss(-0.05, 0.12, c.t) * near((c.a - 118) / 19, (c.e + 4) / 13, 1)], [WHITE, ss(-0.15, 0.1, c.t) * ss(-24, -34, c.e) * ss(75, 55, c.a)]);
        },
      });
    },
    oshidori() {
      const gold = hex('#d79a4a'), purple = hex('#4a2350'), orange = hex('#e2792a'), green = hex('#1f6b50'), cream = hex('#f7eedb');
      return bird({
        balls: [[-0.05, -0.12, 0, 0.72, 0.42, 0.44], [0.42, 0.52, 0, 0.3, 0.26, 0.25], [0.4, 0.16, 0, 0.26, 0.32, 0.24], [-0.62, -0.06, 0, 0.36, 0.22, 0.24], [0.22, 0.52, 0, 0.24, 0.19, 0.17]], neck: [0.34, 0.12, 0], fur: [0.06, 0.045], zoom: 0.98, view: [0.05, 0.05],
        beak: { len: 0.27, r: 0.075, wide: 1.15, sharp: 0.42, up: -0.18, c: (t) => (t > 0.88 ? hex('#f3e6da') : hex('#cf3a2c')), e: -14 }, eye: { a: 60, e: 14, r: 0.045 }, lid: cream,
        stand: { on: 'rock', y: -0.84, z: 0.17, hip: [-0.02, -0.45], x: 0.04, r: 0.03, toe: 1.25, c: hex('#d98a35') },
        wing: { root: [0.12, 0.02], tip: [-1.0, 0.02], spread: 0.3, flight: [hex('#4c4038'), hex('#57493f')], edge: hex('#d8dfe2'), covert: hex('#6b5442'), covertEdge: hex('#7d6450'), innerEdge: hex('#2f6f8f') },
        tail: { root: [-0.8, -0.04], dir: [-1, 0.12], len: 0.42, width: 0.075, c: () => [hex('#4a3a2e'), hex('#6d5846')] },
        extra(m, { hc }) {
          for (const s of [-1, 1]) {
            // 銀杏羽
            for (let i = 0; i < 2; i++) m.feather((t) => ({ p: [-0.12 - i * 0.05 - 0.36 * Math.sin(t * 1.5), 0.12 + 0.62 * t - 0.06 * t * t, s * (0.3 + i * 0.02 - 0.06 * t)], n: V.norm([0.15, 0.1, s]) }), 0.135 - i * 0.02, orange, { c: i ? K : hex('#f3c98a'), from: 0.72, side: s }, 0);
            // ほおの長いかざり羽
            for (let i = 0; i < 11; i++) { const k = i / 10; m.feather((t) => ({ p: V.add(hc, [0.06 - 0.06 * k - 0.32 * t - 0.05 * k * t, -0.07 - 0.1 * k - (0.26 + 0.14 * k) * t, s * (0.23 + 0.06 * Math.sin(t * 2.2) - 0.01 * k)]), n: V.norm([0, 0.25, s]) }), 0.028, V.mix(orange, hex('#b5531d'), k), { c: hex('#f0a354'), from: 0.6, both: true }, 1); }
          }
        },
        color: (c) => {
          const chest = ss(0.12, 0.26, c.x) * ss(-0.95, -0.5, c.by), line = box(c.x - c.by * 0.03, 0.05, 0.1, 0.012) + box(c.x - c.by * 0.03, 0.15, 0.2, 0.012);
          const flank = c.z * 1; let b = paint(hex('#f6f2ea'), [gold, ss(-0.8, -0.45, c.by) * ss(0.15, 0.3, flank)], [hex('#574737'), ss(0.35, 0.7, c.by)], [purple, chest], [WHITE, Math.min(1, line) * ss(-0.75, -0.45, c.by) * ss(0.75, 0.5, c.by)]);
          return paint(b, [orange, ss(0.15, 0.4, c.t)], [cream, c.H * ss(-16, -4, c.e)], [orange, c.H * ss(-3, -13, c.e) * ss(20, 40, c.a)], [hex('#b8562a'), c.H * ss(26, 36, c.e) * ss(60, 90, c.a)], [green, c.H * Math.max(ss(27, 37, c.e) * ss(85, 55, c.a), ss(140, 160, c.a) * ss(20, 0, c.e))], [hex('#7a3a63'), c.H * ss(34, 44, c.e) * ss(120, 150, c.a) * 0.7]);
        },
      });
    },
    fukuro() {
      const pale = hex('#e6dfd2'), brown = hex('#6b5643'), dark = hex('#43342a');
      const bars = { c: hex('#c9b79c'), from: 0.55, to: 0.68 };
      return bird({
        balls: [[0, -0.1, 0, 0.47, 0.56, 0.47], [0.08, 0.52, 0, 0.44, 0.39, 0.46], [-0.24, -0.42, 0, 0.3, 0.32, 0.3]], neck: [0.0, 0.3, 0], fur: [0.12, 0.07], yaw: -1.12, zoom: 0.93, view: [0.02, 0.06],
        beak: { len: 0.1, r: 0.05, hook: 0.07, up: -0.55, sharp: 0.55, c: hex('#d6b04c'), e: -12 }, eye: { a: 27, e: 3, r: 0.082, front: 0.6, iris: hex('#3a2214') }, lid: hex('#d9cdbb'),
        stand: { y: -0.92, hip: [0.02, -0.55], z: 0.17, r: 0.04, toe: 1.3, c: hex('#d8cfbe'), thigh: 0.05 },
        wing: { root: [0.0, 0.12], tip: [-0.5, -0.98], spread: 0.56, zt: 0.24, flight: [brown, hex('#5c4938')], edge: hex('#b7a48a'), covert: [brown, hex('#7b6550')], covertEdge: hex('#a8947a'), bar: 2, barColor: pale, flightTip: bars },
        tail: { root: [-0.36, -0.6], dir: [-0.42, -0.9], len: 0.6, width: 0.09, c: () => [brown, hex('#87705a')], tip: bars },
        color: (c) => {
          const streak = ss(0.55, 0.85, Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 13 + Math.sin(c.y * 9) * 0.6)) * ss(-0.1, 0.4, Math.sin(c.y * 21 + c.z * 9));
          const ring = 0.5 + 0.5 * Math.sin(c.eye * 95), disc = ss(0.36, 0.31, c.eye) * ss(88, 74, c.a);
          const b = paint(pale, [brown, ss(0.12, -0.1, c.x) * 0.85], [dark, streak * 0.85]);
          return paint(b, [brown, c.H], [pale, c.H * 0.7 * ss(0.4, 0.8, Math.sin(c.a * 0.33) * Math.sin(c.e * 0.36))], [dark, c.H * ss(0.42, 0.36, c.eye) * ss(100, 82, c.a)], [hex('#f0e9dc'), c.H * disc], [hex('#b5a48d'), c.H * disc * ring * 0.45], [dark, c.H * ss(0.125, 0.09, c.eye) * 0.7], [WHITE, c.H * ss(9, 5, c.a) * box(c.e, 5, 40, 6) * 0.8]);
        },
      });
    },
    raicho() {
      const snow = hex('#fbfbf9');
      return bird({
        balls: [[0, -0.12, 0, 0.6, 0.5, 0.5], [0.38, 0.42, 0, 0.26, 0.25, 0.24], [0.28, 0.16, 0, 0.27, 0.28, 0.26], [-0.46, -0.16, 0, 0.38, 0.28, 0.28]], neck: [0.27, 0.1, 0], k: 0.3, fur: [0.12, 0.06],
        beak: { len: 0.11, r: 0.05, curve: 0.03, c: K }, eye: { a: 58, e: 8, r: 0.043 }, lid: hex('#dcdcd8'), stand: { on: 'rock', y: -0.84, hip: [0.02, -0.5], r: 0.05, toe: 0.95, c: hex('#efeeea'), thigh: 0.04, rock: hex('#dfe6ea') },
        wing: { root: [0.1, -0.06], tip: [-0.82, -0.26], spread: 0.42, flight: [hex('#efefec'), hex('#e6e7e6')], edge: snow, covert: hex('#f4f4f1'), covertEdge: snow }, tail: { root: [-0.68, -0.22], dir: [-1, -0.2], len: 0.44, width: 0.075, c: (a) => (a > 0.3 ? [K, hex('#2b2b2e')] : [snow]) },
        trim: (c) => 1 - 0.6 * c.H * box(c.a, 38, 78, 5) * box(c.e, 24, 38, 3),
        color: (c) => paint(snow, [hex('#dfe5ea'), ss(-0.3, -0.8, c.by) * 0.6], [K, c.H * box(c.a, 10, 56, 5) * box(c.e, -3, 13, 4)], [hex('#d3281f'), c.H * box(c.a, 36, 80, 5) * box(c.e, 25, 39, 3)]),
      });
    },
    tancho() {
      const neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.15 - 0.075 * Math.min(1, t * 1.8); return [0.34 + 0.17 * Math.sin(t * 1.9), 0.24 + 0.66 * t, 0, r, 0.13, r]; });
      return bird({
        balls: [[0, 0.08, 0, 0.46, 0.27, 0.27], [0.55, 0.96, 0, 0.145, 0.105, 0.1], [-0.34, 0.06, 0, 0.26, 0.2, 0.2], ...neckBalls], neck: [0.34, 0.28, 0], k: 0.12, fur: [0.06, 0.028], cell: 0.03, zoom: 0.86, view: [0.02, 0.12], yaw: -0.6,
        beak: { len: 0.4, r: 0.035, sharp: 0.7, c: hex('#8d8a63'), e: -6 }, eye: { a: 58, e: 8, r: 0.022 }, lid: hex('#8f8f8c'), stand: { on: 'rock', y: -1.22, hip: [-0.02, -0.1], z: 0.09, x: 0.02, r: 0.018, toe: 1, c: hex('#33363a'), thigh: 0.03, rock: hex('#7d9468') },
        wing: { root: [0.16, 0.1], tip: [-0.62, 0.04], spread: 0.32, flight: [WHITE, hex('#efefea')], edge: hex('#e3e4e2'), covert: WHITE, covertEdge: hex('#e8e8e4') },
        tail: { root: [-0.45, 0.05], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [WHITE] },
        extra(m) { // 腰にかぶさる黒い羽
          for (let i = 0; i < 15; i++) { const k = i / 7 - 1; m.feather((t) => ({ p: [-0.26 - 0.46 * t - 0.05 * Math.abs(k) * t, 0.29 - 0.05 * Math.abs(k) + 0.07 * Math.sin(t * 2.6) - (0.34 + 0.1 * Math.abs(k)) * t * t, k * (0.17 + 0.05 * t)], n: V.norm([-0.5 * t, 1, k * 0.9]) }), 0.05, i % 2 ? K : hex('#24262a'), { c: hex('#33363b'), from: 0.7, both: true }, 0); }
        },
        trim: (c) => (1 - 0.75 * c.H * ss(28, 38, c.e) * ss(115, 95, c.a)) * (1 - 0.85 * ss(-0.22, -0.32, c.x) * ss(0.1, 0.18, c.y)),
        color: (c) => paint(WHITE, [hex('#e2e4e4'), ss(0, -0.8, c.by) * 0.5], [K, box(c.t, 0.22, 0.93, 0.03) * ss(152, 135, Math.atan2(c.z, c.x - (0.34 + 0.17 * Math.sin((c.y - 0.24) / 0.66 * 1.9))) / DEG + 70 * ss(0.62, 0.9, c.t))], [K, ss(0.85, 0.95, c.t) * ss(100, 80, c.a) * ss(24, 14, c.e)], [hex('#c8261d'), ss(0.95, 1.05, c.t) * ss(30, 40, c.e) * ss(130, 110, c.a)]),
      });
    },
    toki() {
      const pinkW = hex('#fbeae0'), rose = hex('#f0a88e'), red = hex('#c8321f');
      return bird({
        balls: [[0, -0.02, 0, 0.5, 0.33, 0.33], [0.55, 0.58, 0, 0.19, 0.155, 0.15], [-0.4, -0.04, 0, 0.3, 0.22, 0.22], [0.36, 0.2, 0, 0.2, 0.22, 0.18], [0.46, 0.4, 0, 0.14, 0.18, 0.125]], neck: [0.34, 0.16, 0], k: 0.18, fur: [0.07, 0.04], cell: 0.03, zoom: 0.88, view: [-0.1, 0.14], yaw: -0.62,
        beak: { len: 0.66, r: 0.042, curve: 0.3, sharp: 0.42, c: (t) => (t > 0.93 || t < 0.1 ? red : hex('#26262a')), e: -8 }, eye: { a: 62, e: 12, r: 0.03, iris: hex('#e8a020') }, lid: hex('#c8553f'),
        stand: { on: 'rock', y: -0.96, hip: [0.0, -0.25], z: 0.11, x: 0.04, r: 0.024, toe: 1.1, c: hex('#b5402f'), thigh: 0.04, rock: hex('#8a8a63') },
        wing: { root: [0.16, 0.02], tip: [-0.86, -0.12], spread: 0.36, flight: [rose, hex('#f3b49c')], edge: hex('#fbdccd'), covert: hex('#fae2d6'), covertEdge: hex('#f6c9b6') }, tail: { root: [-0.6, -0.08], dir: [-1, -0.3], len: 0.36, width: 0.08, c: () => [rose, hex('#fbdccd')] },
        extra(m, { hc }) { // 後ろ頭の長い冠羽
          for (let i = 0; i < 18; i++) { const k = (i % 6) / 2.5 - 1, r = Math.floor(i / 6); m.feather((t) => ({ p: V.add(hc, [-0.1 - 0.03 * r - (0.3 - 0.04 * r) * t, 0.08 - 0.09 * r - (0.16 + 0.05 * r) * t - 0.16 * t * t, k * (0.09 + 0.05 * t)]), n: V.norm([-0.7, 1, k * 1.2]) }), 0.028, pinkW, { c: hex('#f3d5c7'), from: 0.6, both: true }, 1); }
        },
        trim: (c) => 1 - 0.85 * ss(0.75, 0.9, c.t) * ss(92, 78, c.a),
        color: (c) => paint(pinkW, [rose, ss(-0.2, -0.55, c.x) * 0.55 + ss(-0.4, -0.9, c.by) * 0.3], [red, ss(0.62, 0.78, c.t) * ss(94, 82, c.a - 14 * ss(10, 40, c.e))], [hex('#8f1f14'), ss(0.8, 0.9, c.t) * ss(0.075, 0.045, c.eye) * 0.5]),
      });
    },
    inuwashi({ brown = hex('#4a3325'), dark = hex('#2f2119'), gold = hex('#b8813c'), mid = hex('#6b4c33'), nape = hex('#dba95a'), covertEdge = hex('#8a6846'), crest, more = {} } = {}) {
      return bird({
        balls: [[0, -0.08, 0, 0.44, 0.55, 0.44], [0.24, 0.6, 0, 0.29, 0.25, 0.25], [0.1, 0.34, 0, 0.3, 0.3, 0.3], [-0.26, -0.42, 0, 0.3, 0.34, 0.28]], neck: [0.1, 0.32, 0], k: 0.26, fur: [0.1, 0.075], zoom: 0.92, view: [0.06, 0.06], yaw: -0.8,
        beak: { len: 0.2, r: 0.105, hook: 0.13, curve: 0.05, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.4 ? hex('#e0a92e') : hex('#2c2d31')), e: -8 }, eye: { a: 48, e: 9, r: 0.047, iris: hex('#b06a1e') }, lid: hex('#7d6040'),
        stand: { y: -0.94, br: 0.1, hip: [0.02, -0.5], z: 0.17, r: 0.045, toe: 1.6, c: hex('#e0ae38'), thigh: 0.07 },
        wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [dark, hex('#38281e')], edge: hex('#5a4231'), covert: [brown, hex('#5a402d')], covertEdge },
        tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.66, width: 0.1, c: () => [dark, hex('#53402f')] },
        extra(m, { eyes, f, hc }) { // 目の上のひさし
          eyes.forEach((q, i) => { const s = i ? 1 : -1; m.tube([-3, -2, -1, 0, 1, 2, 3].map((k) => { const p = onSurface(f, V.add(q, [k * 0.024, 0.052 - k * 0.006, -s * k * 0.012]), 0.03); return p; }), (t) => 0.026 * Math.sin(Math.PI * (0.08 + t * 0.84)), hex('#5d3f26'), KIND.ring, 1); });
          if (crest) crest(m, hc);
        },
        color: (c) => { const s = Math.sin(c.y * 34 + Math.sin(c.z * 26) * 2) * Math.sin(c.z * 30 + c.x * 12); return paint(brown, [dark, 0.6 * ss(0, 0.6, s)], [mid, ss(-0.5, -0.9, c.by) * 0.5], [gold, ss(-0.25, 0.35, c.t) * ss(75, 115, c.a)], [nape, ss(-0.1, 0.4, c.t) * ss(80, 120, c.a) * 0.6 * ss(0, 0.5, s)], [hex('#80572f'), c.H * ss(20, 45, c.e) * 0.7]); },
        ...more,
      });
    },
    houou() {
      const red = hex('#cf3a24'), orange = hex('#ec7a24'), gold = hex('#f6c23a'), teal = hex('#1f9a86'), violet = hex('#7a3fa0');
      return bird({
        balls: [[0, -0.08, 0, 0.5, 0.42, 0.4], [0.42, 0.62, 0, 0.25, 0.22, 0.22], [0.3, 0.24, 0, 0.25, 0.32, 0.23], [-0.42, -0.1, 0, 0.36, 0.24, 0.23]], neck: [0.26, 0.12, 0], k: 0.26, fur: [0.085, 0.05], zoom: 0.8, view: [0.36, 0.06], yaw: -0.72,
        beak: { len: 0.19, r: 0.06, hook: 0.05, sharp: 0.55, c: hex('#f0b62c') }, eye: { a: 54, e: 8, r: 0.044, iris: hex('#e8c040') }, lid: hex('#f0a860'), stand: { c: hex('#d99a2a'), r: 0.026, hip: [0, -0.42] },
        wing: { root: [0.12, 0.02], tip: [-0.95, 0.0], spread: 0.44, flight: [red, orange], edge: gold, inner: [teal, hex('#2a7fb0')], innerEdge: gold, covert: [orange, red], covertEdge: gold, bar: 1, barColor: hex('#fff0b0') },
        extra(m, { hc }) {
          // 冠羽
          for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.05 * Math.abs(k) - 0.34 * t * t - 0.04 * t, 0.18 + (0.42 - 0.12 * Math.abs(k)) * t - 0.1 * t * t, k * (0.05 + 0.16 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.034, [red, gold, orange][i % 3], { c: gold, from: 0.55, both: true }, 1, { c: teal, from: 0.82 }); }
          // 長い尾羽。先に目玉もよう
          for (let i = 0; i < 9; i++) {
            const k = i / 4 - 1, a = Math.abs(k), L = 1.75 - a * 0.5, up = 0.55 - a * 0.35;
            m.feather((t) => ({ p: [-0.58 - L * t * 0.82, -0.06 + up * Math.sin(t * 2.5) * 0.75 - 0.42 * t * t - a * 0.05, k * (0.06 + 0.62 * t) + 0.05 * Math.sin(t * 5 + i)], n: V.norm([0.2 - 0.3 * t, 1, k * 0.35]) }), 0.085, [red, orange, violet, teal][i % 4], { c: gold, from: 0.6, both: true }, -1, { c: teal, from: 0.8, to: 0.9 });
          }
        },
        color: (c) => { const s = 0.5 + 0.5 * Math.sin(c.x * 32 + Math.sin(c.z * 28) * 2); return paint(gold, [orange, ss(-0.5, 0.1, c.by) * 0.8], [red, Math.max(c.B, c.H)], [orange, c.B * s * 0.5], [gold, ss(-0.5, 0.1, c.t) * box(c.t, -0.4, 0.28, 0.1) * ss(0.2, 0.7, Math.sin(c.t * 34)) * 0.8], [orange, c.H * ss(5, -20, c.e) * 0.8], [teal, c.H * box(c.a, 60, 115, 8) * box(c.e, 2, 15, 4)]); },
      });
    },

    /* ---- うみべの鳥 ---- */
    umineko({ grey = hex('#65717d'), leg = hex('#e0b32e'), greyEdge = hex('#7b8792'), bill, tail = { c: K, from: 0.66, to: 0.94 } } = {}) {
      return bird({
        balls: [[0, -0.06, 0, 0.6, 0.38, 0.38], [0.42, 0.42, 0, 0.28, 0.25, 0.25], [0.28, 0.16, 0, 0.28, 0.28, 0.27], [-0.54, -0.08, 0, 0.36, 0.19, 0.2]], neck: [0.26, 0.12, 0], fur: [0.06, 0.035], zoom: 0.95, view: [0.16, 0.08],
        beak: { len: 0.3, r: 0.058, hook: 0.035, sharp: 0.42, wide: 0.75, c: bill || ((t) => (t > 0.9 ? hex('#cc2f22') : t > 0.76 ? K : hex('#efc02e'))) }, eye: { a: 56, e: 9, r: 0.044, iris: hex('#e8d67a') }, lid: hex('#e4e2dc'),
        stand: { on: 'rock', y: -0.86, hip: [0, -0.36], z: 0.14, r: 0.025, toe: 1.15, c: leg },
        wing: { root: [0.14, 0.02], tip: [-1.2, -0.06], spread: 0.36, flight: [K, hex('#24262a')], edge: hex('#3a3d42'), inner: grey, innerEdge: WHITE, covert: grey, covertEdge: greyEdge },
        tail: { root: [-0.7, -0.08], dir: [-1, -0.02], len: 0.82, width: 0.085, c: () => [WHITE], tip: tail },
        color: (c) => paint(WHITE, [hex('#dfe3e5'), ss(0, -0.8, c.by) * 0.5], [grey, c.B * ss(0.2, 0, c.x) * ss(-0.82, -0.66, c.x)]),
      });
    },
    chidori() {
      const sand = hex('#9c8061');
      return song({
        balls: [[0, -0.08, 0, 0.52, 0.38, 0.38], [0.36, 0.36, 0, 0.31, 0.29, 0.29], [-0.44, -0.14, 0, 0.34, 0.19, 0.19]], fur: [0.065, 0.035], zoom: 1,
        beak: { len: 0.15, r: 0.038 }, eye: { a: 52, e: 6, r: 0.058, ring: hex('#f3c52c') }, lid: hex('#c9b08c'), stand: { on: 'rock', y: -0.84, hip: [0.02, -0.38], z: 0.12, r: 0.019, c: hex('#d9a878'), rock: hex('#b9a582') },
        wing: { tip: [-0.95, -0.16], spread: 0.32, flight: [hex('#4b3e30'), hex('#574838')], edge: hex('#a58a69'), covert: sand, covertEdge: hex('#b59a78') }, tail: { len: 0.5, c: (a) => (a > 0.8 ? [WHITE] : [hex('#6c5842'), sand]) },
        color: (c) => paint(WHITE, [sand, c.B], [WHITE, box(c.t, -0.05, 0.22, 0.06)], [K, box(c.t, -0.42, -0.08, 0.06)], [sand, c.H * ss(8, 18, c.e + 12 * ss(100, 140, c.a))], [WHITE, c.H * box(c.a, -9, 34, 6) * box(c.e, 2, 22, 4)], [K, c.H * box(c.a, -9, 52, 6) * box(c.e, 22, 36, 4)], [K, c.H * box(c.a, 22, 118, 8) * box(c.e, -10, 10, 4)]),
      });
    },
    isohiyo() {
      const blue = hex('#2f659c'), rust = hex('#9c3f22');
      return song({
        beak: { len: 0.23, r: 0.042, curve: 0.03 }, stand: { on: 'rock', y: -0.86, z: 0.15, c: hex('#2f2d30'), rock: hex('#8c867c') }, lid: hex('#5f86b0'), eye: { r: 0.05 },
        wing: { flight: [hex('#232c3b'), hex('#2b3546')], edge: hex('#4a6f9b'), covert: hex('#2c5583'), covertEdge: hex('#4a7fb5') }, tail: { len: 0.72, c: () => [hex('#24344d'), blue] },
        color: (c) => { const s = ss(0.4, 0.9, Math.sin(c.x * 30 + Math.sin(c.z * 24) * 2)); return paint(rust, [blue, Math.max(c.B, c.H, ss(-0.55, -0.25, c.t) * ss(0, 0.2, c.x))], [hex('#5d93c9'), Math.max(c.B, c.H) * s * 0.4]); },
      });
    },
    aosagi({ grey = hex('#8496a5'), pale = hex('#eef1f1'), slate = hex('#5b6b7a'), dark = K, flight = [hex('#343d48'), hex('#3e4854')], edge = hex('#66747f'), covertEdge = hex('#9dadba'), bill = hex('#d9a441'), leg = hex('#857550') } = {}) {
      const neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.14 - 0.07 * Math.min(1, t * 1.8); return [0.36 + 0.13 * Math.sin(t * 5.2), 0.2 + 0.7 * t, 0, r, 0.12, r]; });
      return bird({
        balls: [[0, 0.04, 0, 0.46, 0.27, 0.26], [0.42, 0.96, 0, 0.16, 0.1, 0.1], [-0.34, 0, 0, 0.27, 0.19, 0.19], ...neckBalls], neck: [0.36, 0.24, 0], k: 0.11, fur: [0.06, 0.026], cell: 0.03, zoom: 0.86, view: [-0.02, 0.1], yaw: -0.62,
        beak: { len: 0.42, r: 0.04, sharp: 0.72, c: bill, e: -6 }, eye: { a: 56, e: 6, r: 0.024, iris: hex('#ecc53a') }, lid: hex('#cdd3d5'), stand: { on: 'rock', y: -1.2, hip: [-0.02, -0.12], z: 0.09, x: 0.02, r: 0.019, toe: 1.1, c: leg, thigh: 0.035, rock: hex('#8c8a80') },
        wing: { root: [0.16, 0.08], tip: [-0.72, -0.08], spread: 0.36, flight, edge, inner: slate, covert: grey, covertEdge },
        tail: { root: [-0.5, -0.04], dir: [-1, -0.35], len: 0.28, width: 0.07, n: 5, c: () => [slate] },
        extra(m, { hc }) { // 後ろ頭の黒いかざり羽と、胸の白いかざり羽
          for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.42 * t, 0.055 - 0.05 * t - 0.16 * t * t, s * (0.045 + 0.02 * t)]), n: V.norm([-0.2, 1, s * 0.6]) }), 0.02, dark, { c: dark, from: 0.9, both: true }, 1);
          for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [0.42 + 0.02 * t - 0.05 * Math.abs(k), 0.16 - 0.36 * t, k * (0.1 + 0.03 * t)], n: V.norm([1, 0.1, k]) }), 0.02, pale, { c: hex('#d6dcdf'), from: 0.6, both: true }, 0); }
        },
        color: (c) => paint(pale, [grey, c.B * (1 - ss(0.05, 0.2, c.t))], [hex('#cdd5da'), box(c.t, 0.1, 0.85, 0.08) * ss(70, 130, c.a) * 0.6], [dark, box(c.t, 0.05, 0.8, 0.05) * ss(0.04, 0.02, Math.abs(c.z - 0.045)) * ss(0.3, 0.42, c.x) * ss(-0.2, 0.3, Math.sin(c.y * 60))], [dark, ss(0.88, 0.98, c.t) * box(c.a, 48, 150, 10) * box(c.e, 22, 52, 5)]),
      });
    },
    umiu({ black = hex('#1b2426'), green = hex('#1f4d45'), face = 1, bill, extra, zoom = 0.92 } = {}) {
      const neckBalls = Array.from({ length: 6 }, (_, i) => { const t = i / 5; return [0.2 + 0.12 * Math.sin(t * 4.4), 0.26 + 0.42 * t, 0, 0.17 - 0.05 * t, 0.14, 0.165 - 0.05 * t]; });
      return bird({
        balls: [[-0.04, -0.12, 0, 0.42, 0.46, 0.36], [0.2, 0.78, 0, 0.2, 0.145, 0.14], [-0.28, -0.4, 0, 0.28, 0.28, 0.24], [0.1, 0.14, 0, 0.26, 0.28, 0.25], ...neckBalls], neck: [0.16, 0.24, 0], k: 0.16, fur: [0.05, 0.028], cell: 0.03, zoom, view: [0.04, 0.1], yaw: -0.72, extra,
        beak: { len: 0.32, r: 0.05, hook: 0.07, sharp: 0.32, wide: 0.75, c: bill || ((t) => (t < 0.25 ? hex('#e6b03a') : hex('#b9ab84'))), e: -10 }, eye: { a: 52, e: 10, r: 0.03, iris: hex('#2f9a6a') }, lid: hex('#6c6a58'),
        stand: { on: 'rock', y: -0.94, hip: [0, -0.5], z: 0.15, r: 0.036, toe: 1.4, c: hex('#2a2d2f'), rock: hex('#7f7a72') },
        wing: { root: [0.06, 0.1], tip: [-0.62, -0.72], spread: 0.46, zt: 0.16, flight: [black, hex('#222c2e')], edge: hex('#33484a'), covert: hex('#24423e'), covertEdge: hex('#101718') },
        tail: { root: [-0.42, -0.56], dir: [-0.6, -0.8], len: 0.52, width: 0.075, c: () => [black, hex('#2a3638')] },
        color: (c) => paint(black, [green, c.B * 0.7], [hex('#28384a'), c.H * 0.35], [WHITE, face * ss(0.8, 0.95, c.t) * box(c.a, 22, 96, 8) * box(c.e, -44, -4, 6)], [face ? hex('#e6ab32') : hex('#8a3c34'), ss(0.8, 0.95, c.t) * box(c.a, -9, 46, 6) * box(c.e, -26, 4, 5)]),
      });
    },
    miyakodori() {
      const red = hex('#d8432a');
      return bird({
        balls: [[0, -0.08, 0, 0.58, 0.41, 0.4], [0.4, 0.42, 0, 0.29, 0.26, 0.26], [0.26, 0.14, 0, 0.28, 0.28, 0.27], [-0.5, -0.12, 0, 0.36, 0.21, 0.21]], neck: [0.25, 0.1, 0], fur: [0.06, 0.035], zoom: 0.92, view: [0, 0.08],
        beak: { len: 0.66, r: 0.055, sharp: 0.45, wide: 0.6, c: (t) => V.mix(red, hex('#e8963a'), ss(0.6, 1, t)) }, eye: { a: 56, e: 9, r: 0.042, iris: hex('#c22a1c'), ring: hex('#e0482e') }, lid: hex('#3a3b3e'),
        stand: { on: 'rock', y: -0.88, hip: [0, -0.4], z: 0.14, r: 0.028, toe: 1.1, c: hex('#dc8f88'), rock: hex('#b9a582') },
        wing: { root: [0.12, 0.0], tip: [-1.0, -0.12], spread: 0.36, flight: [K, hex('#24262a')], edge: hex('#35383d'), covert: hex('#202327'), covertEdge: hex('#34383d'), bar: 1, barColor: WHITE }, tail: { root: [-0.68, -0.12], dir: [-1, -0.14], len: 0.45, width: 0.075, c: () => [K, hex('#2b2d31')], tip: { c: K, from: 0.7 } },
        color: (c) => paint(WHITE, [K, c.B * ss(-0.5, -0.36, c.x)], [K, Math.max(c.H, ss(-0.4, -0.2, c.t) * ss(0, 0.15, c.x))]),
      });
    },
    misago() {
      const brown = hex('#4b3829'), dark = hex('#33261c');
      return bird({
        balls: [[0, -0.08, 0, 0.42, 0.54, 0.41], [0.22, 0.58, 0, 0.28, 0.24, 0.24], [0.09, 0.32, 0, 0.29, 0.3, 0.28], [-0.26, -0.42, 0, 0.29, 0.33, 0.26]], neck: [0.1, 0.32, 0], k: 0.26, fur: [0.085, 0.065], zoom: 0.92, view: [0.06, 0.06], yaw: -0.8,
        beak: { len: 0.17, r: 0.085, hook: 0.13, curve: 0.04, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.25 ? hex('#8c9aa0') : hex('#26282b')), e: -8 }, eye: { a: 48, e: 9, r: 0.05, iris: hex('#f0c22e') }, lid: hex('#6d5a48'),
        stand: { y: -0.94, br: 0.1, hip: [0.02, -0.5], z: 0.16, r: 0.042, toe: 1.6, c: hex('#b4bdbd'), thigh: 0.06 },
        wing: { root: [0.0, 0.2], tip: [-0.6, -1.16], spread: 0.5, zt: 0.18, flight: [dark, hex('#3d2e22')], edge: hex('#6a533f'), covert: [brown, hex('#574232')], covertEdge: hex('#8d745b') },
        tail: { root: [-0.38, -0.62], dir: [-0.45, -0.9], len: 0.52, width: 0.095, c: () => [brown, hex('#8d7863')], tip: { c: dark, from: 0.78, to: 0.92 } },
        color: (c) => {
          const s = ss(0.3, 0.8, Math.sin(c.z * 34 + Math.sin(c.y * 20)) * Math.sin(c.y * 30));
          return paint(WHITE, [brown, ss(0.1, -0.08, c.x) * (1 - c.H)], [hex('#8a6a4c'), box(c.t, -0.65, -0.2, 0.1) * ss(0.1, 0.2, c.x) * (0.3 + 0.5 * s)], [brown, ss(-0.2, 0.2, c.t) * ss(140, 158, c.a)], [dark, ss(0.1, 0.4, c.t) * box(c.a, 26, 170, 7) * box(c.e, -8 - 14 * ss(80, 130, c.a), 15, 5)], [brown, c.H * s * ss(30, 45, c.e) * 0.5]);
        },
      });
    },
    etopirika() {
      const black = hex('#1f2125'), tuft = hex('#efd27a');
      return bird({
        balls: [[0, -0.1, 0, 0.46, 0.5, 0.42], [0.24, 0.5, 0, 0.32, 0.3, 0.28], [-0.28, -0.32, 0, 0.32, 0.28, 0.27]], neck: [0.12, 0.26, 0], fur: [0.065, 0.04], zoom: 0.98, view: [0.02, 0.06], yaw: -0.78,
        beak: { len: 0.32, r: 0.165, hook: 0.06, curve: 0.06, sharp: 0.42, wide: 0.42, c: (t) => (t < 0.3 ? hex('#b9ab58') : Math.abs(t - 0.58) < 0.035 || Math.abs(t - 0.74) < 0.03 ? hex('#a93a1c') : hex('#e2552a')), e: -10 }, eye: { a: 58, e: 10, r: 0.042, iris: hex('#efe4c4'), ring: hex('#e0502c') }, lid: hex('#e4ded0'),
        stand: { on: 'rock', y: -0.88, hip: [0.02, -0.5], z: 0.17, r: 0.036, toe: 1.35, c: hex('#e2642e'), rock: hex('#7f8a70') },
        wing: { root: [0.06, 0.04], tip: [-0.66, -0.5], spread: 0.4, flight: [hex('#17181b'), hex('#1f2125')], edge: hex('#33363b'), covert: black, covertEdge: hex('#33363b') }, tail: { root: [-0.46, -0.42], dir: [-0.9, -0.45], len: 0.3, width: 0.07, n: 5, c: () => [black] },
        extra(m, { hc }) { // 目の後ろから流れる、うす黄色のかざり羽
          for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const k = i / 11; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.05 * k - 0.4 * t, 0.17 - 0.05 * k + 0.1 * Math.sin(t * 2) - (0.34 + 0.12 * k) * t * t, s * (0.235 + 0.03 * k + 0.09 * Math.sin(t * 2.4))]), n: V.norm([-0.2, 0.7, s]) }), 0.026, tuft, { c: hex('#fbeeb8'), from: 0.5, both: true }, 1); }
        },
        color: (c) => paint(black, [hex('#3a3a3d'), ss(0.1, -0.7, c.by) * 0.5], [WHITE, ss(0.35, 0.55, c.t) * ss(108, 92, c.a) * box(c.e, -34, 27, 5)]),
      });
    },

    /* ---- しつげんの鳥 ---- */
    magamo() {
      const green = hex('#17684a'), grey = hex('#c3c6c6'), brown = hex('#5e3524');
      return duck({
        beak: { c: (t) => (t > 0.93 ? K : hex('#dcb52f')) }, lid: hex('#3f7a62'), stand: { c: hex('#e0782e') },
        wing: { flight: [hex('#6b625a'), hex('#776d63')], edge: hex('#b9b3aa'), inner: hex('#2b56a4'), innerEdge: WHITE, covert: hex('#9b948a'), covertEdge: hex('#b7b0a6') }, tail: { n: 7, root: [-0.82, -0.02], dir: [-1, 0.16], len: 0.44, width: 0.085, spread: 0.055, c: (a) => (a > 0.2 ? [hex('#eceae4'), hex('#cfcac0')] : [hex('#8d877e'), hex('#c4beb4')]) },
        color: (c) => { const s = 0.5 + 0.5 * Math.sin(c.y * 70 + Math.sin(c.x * 30) * 2); return paint(grey, [hex('#a3a6a6'), s * 0.35], [hex('#77706a'), c.B * 0.7], [K, ss(-0.74, -0.82, c.x)], [brown, ss(0.2, 0.32, c.x) * ss(-0.95, -0.6, c.by)], [WHITE, box(c.t, 0.16, 0.34, 0.05)], [green, ss(0.3, 0.4, c.t)], [hex('#2c8a78'), ss(0.3, 0.4, c.t) * ss(0.3, 0.9, Math.sin(c.a * 0.05 + 1)) * 0.5]); },
      });
    },
    kaitsuburi() {
      const brown = hex('#5b473a'), rust = hex('#8e3a22'), cap = hex('#2c221d');
      return duck({
        balls: [[-0.04, -0.12, 0, 0.6, 0.42, 0.42], [0.36, 0.42, 0, 0.26, 0.24, 0.24], [0.3, 0.12, 0, 0.23, 0.3, 0.22], [-0.52, -0.08, 0, 0.3, 0.25, 0.25]], neck: [0.28, 0.08, 0], fur: [0.085, 0.045], zoom: 1.04,
        beak: { len: 0.2, r: 0.048, wide: 0.8, sharp: 0.7, up: -0.05, c: (t) => (t > 0.85 ? hex('#efe6c0') : K), e: -10 }, eye: { iris: hex('#e9df8c'), r: 0.044 }, lid: hex('#9a5a44'), stand: { c: hex('#4b5150'), toe: 1.4 },
        wing: { tip: [-0.72, -0.08], spread: 0.3, flight: [hex('#46372d'), hex('#4f3f34')], edge: hex('#6d594a'), covert: brown, covertEdge: hex('#6f5a4b') }, tail: null,
        color: (c) => paint(hex('#a58c74'), [brown, ss(-0.5, 0.1, c.by)], [hex('#d8c7ae'), ss(-0.66, -0.8, c.x) * 0.7], [rust, ss(0.0, 0.25, c.t)], [cap, c.H * ss(6, 18, c.e + 10 * ss(100, 150, c.a))], [hex('#f0e58a'), ss(0.13, 0.08, V.len(V.sub(c.p, [0.61, 0.36, Math.sign(c.p[2]) * 0.09])))]),
      });
    },
    yoshikiri() {
      const up = hex('#93805c'), under = hex('#eee4cc');
      return song({
        balls: [[0, -0.06, 0, 0.55, 0.42, 0.4], [0.38, 0.4, 0, 0.32, 0.29, 0.28], [-0.48, -0.16, 0, 0.38, 0.2, 0.2]],
        beak: { len: 0.24, r: 0.045, c: (t) => (t < 0.35 ? hex('#c08a6a') : hex('#5a4a3c')) }, stand: { c: hex('#8a8f94') }, lid: hex('#bfae8a'),
        wing: { flight: [hex('#655539'), hex('#705f42')], edge: hex('#a6936a'), covert: hex('#86734f'), covertEdge: hex('#a08c64') }, tail: { len: 0.82, width: 0.065, c: () => [hex('#695a3e'), hex('#8c7a55')] },
        color: (c) => paint(under, [hex('#d9c49a'), ss(0.2, 0.36, c.z) * 0.6], [up, c.B], [up, c.H * ss(-14, 0, c.e)], [hex('#f0e6c8'), c.H * box(c.a, 12, 100, 7) * box(c.e, 16, 25, 3)]),
      });
    },
    ooban() {
      const slate = hex('#34393d'), head = hex('#17191b');
      return duck({
        beak: { len: 0.22, r: 0.062, wide: 0.75, sharp: 0.6, c: hex('#f5ece2') }, eye: { iris: hex('#b3261c') }, lid: hex('#3a3d40'), stand: { c: hex('#8a9a86'), toe: 1.7 },
        wing: { tip: [-0.95, -0.06], flight: [hex('#24282b'), hex('#2b3033')], edge: hex('#444a4e'), covert: slate, covertEdge: hex('#474d52') }, tail: { len: 0.32, c: () => [hex('#22262a')] },
        extra(m, { f, hc }) { m.tube(Array.from({ length: 9 }, (_, i) => onSurface(f, V.add(hc, polar(0, -6 + i * 6.5, 0.27)), 0.024)), (t) => 0.052 * Math.sin(Math.PI * (0.16 + t * 0.8)), hex('#f7f0e8'), KIND.beak, 1, 12); }, // ひたいの白い板
        color: (c) => paint(slate, [hex('#444a4e'), ss(0, -0.7, c.by) * 0.4], [head, ss(-0.1, 0.35, c.t)]),
      });
    },
    ohakucho() {
      const neckBalls = Array.from({ length: 9 }, (_, i) => { const t = i / 8, r = 0.155 - 0.06 * Math.min(1, t * 1.6); return [0.42 + 0.13 * Math.sin(t * 5), 0.08 + 0.88 * t, 0, r, 0.13, r]; }), yel = hex('#f0be2c');
      return bird({
        balls: [[-0.05, -0.16, 0, 0.68, 0.38, 0.4], [0.42, 1.0, 0, 0.18, 0.13, 0.125], [-0.58, -0.08, 0, 0.34, 0.2, 0.22], ...neckBalls], neck: [0.42, 0.2, 0], k: 0.13, fur: [0.06, 0.028], zoom: 0.84, view: [0.02, 0.14], yaw: -0.62,
        beak: { len: 0.32, r: 0.066, wide: 1.05, sharp: 0.42, up: -0.22, c: (t) => (t < 0.5 ? yel : K), e: -12 }, eye: { a: 56, e: 8, r: 0.024 }, lid: hex('#e4e4e0'), stand: { on: 'rock', y: -0.86, z: 0.17, hip: [-0.05, -0.45], r: 0.034, toe: 1.6, c: hex('#26282b') },
        wing: { root: [0.16, 0.0], tip: [-0.98, 0.06], spread: 0.4, flight: [WHITE, hex('#f0f1ef')], edge: hex('#e0e4e6'), covert: WHITE, covertEdge: hex('#e6e9ea') }, tail: { root: [-0.76, -0.04], dir: [-1, 0.05], len: 0.3, width: 0.08, n: 5, c: () => [WHITE] },
        color: (c) => paint(WHITE, [hex('#dfe5e9'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.95, 1.02, c.t) * ss(48, 36, c.a) * box(c.e, -30, 14, 6)]),
      });
    },
    kounotori() {
      const neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.16 - 0.06 * Math.min(1, t * 1.6); return [0.36 + 0.12 * Math.sin(t * 2.4), 0.22 + 0.62 * t, 0, r, 0.13, r]; }), red = hex('#c33a2c');
      return bird({
        balls: [[0, 0.06, 0, 0.48, 0.29, 0.28], [0.5, 0.92, 0, 0.17, 0.125, 0.12], [-0.34, 0.03, 0, 0.27, 0.2, 0.2], ...neckBalls], neck: [0.36, 0.26, 0], k: 0.13, fur: [0.06, 0.03], cell: 0.03, zoom: 0.86, view: [0.04, 0.12], yaw: -0.6,
        beak: { len: 0.52, r: 0.056, sharp: 0.75, c: hex('#2b2d30'), e: -6 }, eye: { a: 58, e: 6, r: 0.025, iris: hex('#f1ecd6'), ring: red }, lid: red, stand: { on: 'rock', y: -1.2, hip: [-0.02, -0.12], z: 0.1, x: 0.02, r: 0.021, toe: 1, c: hex('#cf4a3a'), thigh: 0.035, rock: hex('#7d9468') },
        wing: { root: [0.16, 0.1], tip: [-0.84, -0.06], spread: 0.36, flight: [K, hex('#24272b')], edge: hex('#3b4046'), covert: WHITE, covertEdge: hex('#e4e6e6') }, tail: { root: [-0.5, 0.0], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [WHITE] },
        color: (c) => paint(WHITE, [hex('#e2e4e4'), ss(0, -0.8, c.by) * 0.5], [red, ss(0.85, 0.95, c.t) * near((c.a - 45) / 24, (c.e - 2) / 16, 1) * 0.8]),
      });
    },

    /* ---- ゆきやまの鳥 ---- */
    uso() {
      const grey = hex('#8a95a0'), rose = hex('#dc6b74');
      return song({
        balls: [[0, -0.06, 0, 0.54, 0.47, 0.46], [0.32, 0.4, 0, 0.34, 0.31, 0.32], [-0.44, -0.15, 0, 0.36, 0.23, 0.23]], fur: [0.1, 0.05],
        beak: { len: 0.12, r: 0.085, sharp: 0.5, hook: 0.03, e: -10 }, stand: { c: hex('#6b5048') }, lid: hex('#3a3c40'), eye: { r: 0.05, e: 10 },
        wing: { flight: [hex('#1d2026'), hex('#262a31')], edge: hex('#3d434c'), covert: hex('#2a2e35'), covertEdge: hex('#4a515b'), bar: 1, barColor: hex('#cfd5da') }, tail: { len: 0.68, c: () => [hex('#1b1e24')] },
        color: (c) => paint(hex('#a9a9ad'), [grey, c.B], [WHITE, ss(-0.45, -0.6, c.x)], [rose, ss(-0.15, 0.1, c.t) * ss(8, -4, c.e) * ss(128, 110, c.a)], [K, c.H * ss(6, 14, c.e + 6 * ss(40, 10, c.a))], [K, ss(0.3, 0.5, c.t) * ss(34, 24, c.a)]),
      });
    },
    hoshigarasu() {
      const brown = hex('#5c4030'), cap = hex('#2a1d17');
      return bird({
        balls: [[0, -0.08, 0, 0.56, 0.43, 0.42], [0.4, 0.42, 0, 0.31, 0.27, 0.27], [-0.48, -0.16, 0, 0.36, 0.22, 0.22]], k: 0.28, fur: [0.08, 0.045], zoom: 1, view: [0.12, 0.08],
        beak: { len: 0.36, r: 0.065, sharp: 0.7, c: K }, eye: { a: 56, e: 8, r: 0.047 }, lid: hex('#8a7466'), stand: { c: hex('#26282b'), r: 0.028, toe: 1.2 },
        wing: { root: [0.12, 0], tip: [-0.95, -0.22], spread: 0.4, flight: [hex('#1a1d22'), hex('#22262c')], edge: hex('#3a4048'), covert: hex('#2a2524'), covertEdge: hex('#4b4440'), bar: 1, barColor: WHITE }, tail: { root: [-0.62, -0.16], dir: [-1, -0.22], len: 0.66, n: 7, width: 0.075, c: () => [hex('#1b1e23')], tip: { c: WHITE, from: 0.82 } },
        color: (c) => { const u = Math.sin(c.x * 26 + Math.sin(c.y * 13) * 1.2) * Math.sin(c.y * 27 + c.z * 15); return paint(brown, [WHITE, ss(0.42, 0.62, u) * ss(1.1, 0.7, c.t)], [cap, c.H * ss(14, 22, c.e)]); },
      });
    },
    kikuitadaki() {
      const olive = hex('#8b9454'), pale = hex('#e4e0cd'), yel = hex('#f5c81f');
      return song({
        balls: [[0, -0.05, 0, 0.5, 0.46, 0.45], [0.27, 0.38, 0, 0.38, 0.35, 0.35], [-0.4, -0.14, 0, 0.32, 0.22, 0.22]], fur: [0.12, 0.06], zoom: 1.14,
        beak: { len: 0.13, r: 0.026 }, eye: { a: 52, e: 4, r: 0.06 }, stand: { c: hex('#9a7a5c') }, lid: hex('#c9c7ae'),
        wing: { tip: [-0.82, -0.2], flight: [hex('#3f4330'), hex('#4a4e38')], edge: hex('#a7ae62'), covert: hex('#6d7446'), covertEdge: hex('#98a05c'), bar: 1, barColor: hex('#f3efd8') }, tail: { len: 0.5, c: () => [hex('#4d5238'), hex('#8b9454')] },
        color: (c) => paint(pale, [olive, c.B], [hex('#a3a886'), c.H * ss(80, 130, c.a)], [olive, c.H * ss(18, 28, c.e)], [K, c.H * ss(150, 130, c.a) * ss(0.23, 0.2, c.z) * ss(26, 36, c.e)], [yel, c.H * ss(145, 125, c.a) * ss(0.14, 0.11, c.z) * ss(30, 40, c.e)]),
      });
    },
    ginzanmashiko() {
      const red = hex('#c23a45'), grey = hex('#a39da0');
      return song({
        balls: [[0, -0.06, 0, 0.57, 0.46, 0.45], [0.35, 0.41, 0, 0.33, 0.3, 0.31], [-0.48, -0.16, 0, 0.38, 0.23, 0.23]], fur: [0.1, 0.055],
        beak: { len: 0.16, r: 0.08, hook: 0.05, sharp: 0.5, c: hex('#3b3a3e') }, stand: { c: hex('#3f3533') }, lid: hex('#9c4a50'), eye: { r: 0.047 },
        wing: { flight: [hex('#29262a'), hex('#322e33')], edge: hex('#8d7f82'), covert: hex('#4a3d42'), covertEdge: hex('#c98a8e'), bar: 2, barColor: hex('#f4e9e8') }, tail: { len: 0.74, c: () => [hex('#2d2a2e'), hex('#7d5257')] },
        color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.x * 26 + Math.sin(c.z * 22) * 2)); return paint(red, [hex('#d9616a'), s * 0.45], [hex('#5d3a40'), c.B * s * 0.6], [grey, ss(-0.35, -0.75, c.by) * ss(0.25, 0, c.x)], [hex('#6d2029'), c.H * box(c.a, 22, 54, 7) * box(c.e, 0, 10, 4) * 0.8]); },
      });
    },
    kumagera() {
      const black = hex('#1c1f22'), red = hex('#cf2a22');
      return bird({
        balls: [[0, -0.08, 0, 0.5, 0.48, 0.41], [0.3, 0.52, 0, 0.32, 0.26, 0.26], [0.15, 0.22, 0, 0.27, 0.3, 0.27], [-0.34, -0.34, 0, 0.32, 0.26, 0.24]], neck: [0.16, 0.26, 0], fur: [0.065, 0.045], zoom: 0.94, view: [0.12, 0.06],
        beak: { len: 0.44, r: 0.068, sharp: 0.7, c: (t) => (t > 0.8 ? hex('#5b5f63') : hex('#dcd5bd')) }, eye: { a: 54, e: 8, r: 0.042, iris: hex('#f3ecc8') }, lid: hex('#45484b'), stand: { y: -0.88, c: hex('#73797d'), r: 0.03, toe: 1.3, hip: [0, -0.48] },
        wing: { root: [0.06, 0.08], tip: [-0.78, -0.62], spread: 0.42, flight: [hex('#131517'), hex('#1b1e20')], edge: hex('#34393c'), covert: black, covertEdge: hex('#383d41') }, tail: { root: [-0.48, -0.46], dir: [-0.75, -0.72], len: 0.7, width: 0.075, c: () => [hex('#141618'), hex('#2b2f32')] },
        color: (c) => paint(black, [hex('#33383b'), ss(0, -0.8, c.by) * 0.4], [red, ss(0.5, 0.7, c.t) * ss(20, 30, c.e + 14 * ss(110, 160, c.a))]),
      });
    },
    shirofukuro() {
      const snow = hex('#fafbfa'), bar = hex('#7b7f86'), T = { c: bar, from: 0.62, to: 0.72 };
      return bird({
        balls: [[0, -0.1, 0, 0.49, 0.58, 0.48], [0.1, 0.52, 0, 0.4, 0.36, 0.41], [-0.24, -0.42, 0, 0.3, 0.32, 0.3]], neck: [0.0, 0.3, 0], fur: [0.12, 0.07], yaw: -1.12, zoom: 0.93, view: [0.02, 0.06],
        beak: { len: 0.09, r: 0.048, hook: 0.07, up: -0.55, sharp: 0.55, c: hex('#2d3034'), e: -12 }, eye: { a: 27, e: 5, r: 0.078, front: 0.6, iris: hex('#f0b91e') }, lid: hex('#dfe2e4'),
        stand: { on: 'rock', y: -0.92, hip: [0.02, -0.55], z: 0.17, r: 0.055, toe: 1.2, c: hex('#f1f2f0'), thigh: 0.05, rock: hex('#e4ecf2') },
        wing: { root: [0.0, 0.12], tip: [-0.5, -0.98], spread: 0.56, zt: 0.24, flight: [snow, hex('#eff1f1')], edge: hex('#dde1e3'), covert: snow, covertEdge: hex('#e2e6e8'), bar: 1, barColor: hex('#b9bec4'), flightTip: T }, tail: { root: [-0.4, -0.52], dir: [-0.85, -0.42], len: 0.5, width: 0.09, c: () => [snow], tip: T },
        color: (c) => { const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.75, 0.92, Math.sin(c.y * 30 + 0.8 * Math.cos(w * 16))) * ss(-0.1, 0.5, Math.sin(w * 16)); return paint(snow, [bar, s * 0.75 * ss(0.5, 0.1, c.t)], [bar, c.H * ss(30, 45, c.e) * ss(0.7, 0.95, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.4)) * 0.7], [K, c.H * ss(0.1, 0.085, c.eye) * 0.8]); },
      });
    },

    /* ---- みなみのしまの鳥 ---- */
    shirogashira() {
      const grey = hex('#8d937e'), olive = hex('#8d9a45');
      return song({
        beak: { len: 0.17, r: 0.042 }, stand: { c: hex('#33312f') }, lid: hex('#4a4a4a'),
        wing: { flight: [hex('#5d6432'), hex('#697038')], edge: hex('#aab552'), covert: hex('#838b62'), covertEdge: hex('#9ba473') }, tail: { len: 0.76, c: () => [hex('#5f6634'), olive] },
        color: (c) => paint(hex('#f3f1e8'), [hex('#cfccba'), box(c.t, -0.5, -0.1, 0.12) * 0.8], [grey, c.B], [WHITE, ss(-0.1, 0.1, c.t) * ss(-8, -16, c.e)], [K, c.H * ss(-10, -2, c.e)], [hex('#e6e4da'), c.H * near((c.a - 92) / 14, (c.e + 5) / 9, 1)], [WHITE, ss(0.1, 0.3, c.t) * ss(88, 104, c.a) * ss(2, 12, c.e)]),
      });
    },
    kinbato() {
      const wine = hex('#a4695c'), green = hex('#178a4e'), grey = hex('#8b97a6');
      return bird({
        balls: [[0, -0.08, 0, 0.6, 0.45, 0.43], [0.4, 0.44, 0, 0.26, 0.24, 0.24], [0.27, 0.17, 0, 0.26, 0.28, 0.26], [-0.5, -0.14, 0, 0.36, 0.22, 0.22]], neck: [0.26, 0.14, 0], fur: [0.06, 0.035], zoom: 1, view: [0.12, 0.06],
        beak: { len: 0.17, r: 0.038, hook: 0.015, c: hex('#d8402c') }, eye: { a: 60, e: 8, r: 0.044 }, lid: hex('#b98a80'), stand: { c: hex('#b34a42'), r: 0.026, hip: [0, -0.44] },
        wing: { root: [0.12, 0.0], tip: [-0.95, -0.16], spread: 0.42, flight: [hex('#3c2d28'), hex('#47362f')], edge: hex('#6b5248'), inner: green, innerEdge: hex('#43b877'), covert: green, covertEdge: hex('#3fb574') }, tail: { root: [-0.66, -0.14], dir: [-1, -0.16], len: 0.55, width: 0.08, c: () => [hex('#2f2a2d'), hex('#5b5257')] },
        color: (c) => paint(wine, [hex('#bb877a'), ss(0, -0.7, c.by) * 0.6], [hex('#6f6470'), c.B * ss(0.1, -0.2, c.x)], [grey, c.H * ss(26, 36, c.e + 14 * ss(100, 150, c.a))], [WHITE, c.H * box(c.e, 15, 27, 4) * ss(110, 90, c.a)]),
      });
    },
    akahige() {
      const rust = hex('#cc5a20');
      return song({
        beak: { len: 0.16, r: 0.036 }, stand: { c: hex('#cfa08c'), r: 0.022 }, lid: hex('#6a5148'), eye: { r: 0.055 },
        wing: { flight: [hex('#6b3a1c'), hex('#784220')], edge: hex('#c0632c'), covert: hex('#b9501d'), covertEdge: hex('#d8703a') }, tail: { len: 0.66, c: () => [hex('#a8481a'), rust] },
        color: (c) => paint(hex('#f3f1ec'), [hex('#54575c'), near((c.x - 0.08) / 0.2, (c.by + 0.3) / 0.36, 1) * ss(0.2, 0.32, c.z)], [rust, c.B], [rust, c.H], [K, ss(-0.55, -0.4, c.t) * ss(0.18, 0.3, c.x) * ss(-4, -14, c.e)], [K, c.H * ss(88, 74, c.a) * ss(16, 8, c.e)]),
      });
    },
    akashobin() {
      const red = hex('#c9431f'), pale = hex('#ef9a4c'), bill = hex('#dd2f1a');
      return song({
        balls: [[0, -0.1, 0, 0.47, 0.46, 0.42], [0.26, 0.42, 0, 0.41, 0.35, 0.35], [-0.34, -0.24, 0, 0.32, 0.25, 0.23]], fur: [0.065, 0.04], view: [0, 0.05],
        beak: { len: 0.62, r: 0.088, sharp: 0.68, c: bill, e: -8 }, eye: { a: 52, e: 7, r: 0.056 }, stand: { z: 0.12, r: 0.024, hip: [0.02, -0.5], c: bill }, lid: hex('#d98a5a'),
        wing: { root: [0.1, 0], tip: [-0.74, -0.42], spread: 0.4, flight: [hex('#8a3018'), hex('#97371c')], edge: hex('#cf5a30'), covert: hex('#b83e22'), covertEdge: hex('#d8623a') }, tail: { root: [-0.46, -0.32], dir: [-1, -0.5], len: 0.5, n: 5, c: () => [hex('#a5391d'), red] },
        color: (c) => paint(pale, [red, c.B], [red, c.H * ss(-16, -4, c.e)], [hex('#f9e0bf'), ss(0, 0.2, c.t) * ss(-20, -30, c.e) * ss(80, 60, c.a)], [hex('#7fd0ea'), c.B * ss(0.13, 0.08, c.z) * ss(-0.1, -0.25, c.x)], [hex('#a84a8a'), c.B * 0.04]),
      });
    },
    rurikakesu() {
      const blue = hex('#233a94'), chest = hex('#8d3827');
      return bird({
        balls: [[0, -0.08, 0, 0.56, 0.43, 0.42], [0.38, 0.42, 0, 0.32, 0.29, 0.29], [-0.48, -0.16, 0, 0.36, 0.22, 0.22]], fur: [0.085, 0.05], zoom: 0.96, view: [0.18, 0.06],
        beak: { len: 0.27, r: 0.075, hook: 0.03, sharp: 0.6, c: hex('#e4e2d0') }, eye: { a: 54, e: 8, r: 0.048 }, lid: hex('#3d4a86'), stand: { c: hex('#6b7078'), r: 0.028, toe: 1.2 },
        wing: { root: [0.12, 0], tip: [-0.9, -0.22], spread: 0.4, flight: [hex('#1d2f7c'), hex('#243a90')], edge: hex('#4a66c4'), covert: hex('#2a429f'), covertEdge: hex('#4f6ccb'), flightTip: { c: WHITE, from: 0.93 } }, tail: { root: [-0.62, -0.16], dir: [-1, -0.22], len: 0.92, width: 0.075, c: () => [hex('#1d2f7c'), hex('#3a55b4')], tip: { c: WHITE, from: 0.93 } },
        color: (c) => { const s = ss(0.86, 0.96, Math.sin(c.z * 40) * Math.sin(c.y * 34)); return paint(chest, [hex('#a8503a'), ss(0, -0.7, c.by) * 0.5], [blue, ss(-0.45, -0.1, c.t)], [K, c.H * ss(38, 24, c.a) * ss(14, 2, c.e)], [hex('#c9d2f0'), box(c.t, -0.3, 0.3, 0.1) * ss(80, 50, c.a) * s]); },
      });
    },
    yanbarukuina() {
      const olive = hex('#6b6340'), red = hex('#d6301f');
      return bird({
        balls: [[0, -0.08, 0, 0.56, 0.41, 0.38], [0.42, 0.46, 0, 0.27, 0.24, 0.23], [0.3, 0.18, 0, 0.25, 0.29, 0.24], [-0.46, -0.1, 0, 0.32, 0.24, 0.24]], neck: [0.28, 0.12, 0], fur: [0.06, 0.035], zoom: 0.94, view: [0.06, 0.08],
        beak: { len: 0.38, r: 0.066, sharp: 0.6, c: (t) => (t > 0.85 ? hex('#f0e4d0') : red) }, eye: { a: 56, e: 9, r: 0.042, iris: hex('#c4281c') }, lid: hex('#4a4a48'), stand: { on: 'rock', y: -0.94, hip: [0.02, -0.42], z: 0.14, r: 0.034, toe: 1.5, c: red, thigh: 0.02, rock: hex('#6f8a58') },
        wing: { root: [0.1, 0.0], tip: [-0.68, -0.14], spread: 0.36, flight: [hex('#4f482e'), hex('#5a5336')], edge: hex('#7d7450'), covert: olive, covertEdge: hex('#827952') }, tail: { root: [-0.6, -0.06], dir: [-1, -0.2], len: 0.24, width: 0.07, n: 5, c: () => [hex('#4f482e')] },
        color: (c) => { const bars = ss(-0.15, 0.25, Math.sin(c.y * 46 + c.x * 6)); return paint(WHITE, [K, bars], [olive, c.B * ss(1, 0.6, c.t)], [K, c.H * ss(26, 14, c.e)], [olive, c.H * ss(20, 28, c.e)], [WHITE, ss(-0.1, 0.1, c.t) * ss(52, 62, c.a) * box(c.e, -12 - 12 * ss(70, 130, c.a), 3 - 12 * ss(70, 130, c.a), 3)]); },
      });
    },

    /* ---- 庭以外に、あとから加えた鳥 ---- */
    yurikamome() {
      const grey = hex('#a9b6c2'), red = hex('#cf3a28');
      return bird({
        balls: [[0, -0.07, 0, 0.56, 0.38, 0.38], [0.38, 0.4, 0, 0.29, 0.27, 0.27], [0.25, 0.15, 0, 0.28, 0.28, 0.27], [-0.5, -0.09, 0, 0.34, 0.19, 0.2]], neck: [0.24, 0.12, 0], fur: [0.065, 0.038], zoom: 1, view: [0.14, 0.08],
        beak: { len: 0.24, r: 0.038, c: (t) => (t > 0.85 ? hex('#5b1c18') : red) }, eye: { a: 56, e: 8, r: 0.046 }, lid: hex('#e4e4e0'), stand: { on: 'rock', y: -0.86, hip: [0, -0.38], z: 0.13, r: 0.022, toe: 1.1, c: red },
        wing: { root: [0.13, 0.02], tip: [-1.12, -0.06], spread: 0.35, flight: [K, WHITE], edge: hex('#d5dce2'), inner: grey, innerEdge: WHITE, covert: grey, covertEdge: hex('#c0cad3') }, tail: { root: [-0.66, -0.08], dir: [-1, -0.03], len: 0.6, width: 0.08, c: () => [WHITE] },
        color: (c) => paint(WHITE, [hex('#dfe4e8'), ss(0, -0.8, c.by) * 0.5], [grey, c.B * ss(0.2, 0, c.x) * ss(-0.78, -0.62, c.x)], [hex('#3f454b'), c.H * near((c.a - 104) / 13, (c.e + 2) / 13, 1)], [hex('#8d949b'), c.H * ss(62, 78, c.a) * box(c.e, 26, 40, 6) * 0.35]),
      });
    },
    koajisashi() {
      const grey = hex('#a7b4bf');
      return song({
        balls: [[0, -0.06, 0, 0.54, 0.37, 0.36], [0.38, 0.32, 0, 0.3, 0.27, 0.27], [-0.48, -0.12, 0, 0.36, 0.18, 0.18]], fur: [0.055, 0.032], zoom: 0.98,
        beak: { len: 0.34, r: 0.04, c: (t) => (t > 0.8 ? K : hex('#eebc28')) }, eye: { a: 56, e: 6 }, lid: hex('#4b4e52'), stand: { on: 'rock', y: -0.8, hip: [0.02, -0.34], z: 0.11, r: 0.02, toe: 0.9, c: hex('#ee9428'), rock: hex('#b9a582') },
        wing: { root: [0.15, 0.0], tip: [-1.25, -0.12], spread: 0.3, flight: [hex('#5b6670'), hex('#8c99a5')], edge: hex('#c4ced6'), covert: grey, covertEdge: hex('#bfc9d2') }, tail: { root: [-0.66, -0.13], len: 0.6, fork: 0.95, spread: 0.06, width: 0.055, c: () => [WHITE, hex('#d9e0e6')] },
        color: (c) => paint(WHITE, [grey, c.B], [WHITE, c.H], [K, c.H * ss(9, 17, c.e) * (1 - ss(40, 28, c.a) * ss(44, 34, c.e))], [K, c.H * box(c.a, 6, 60, 6) * box(c.e, 2, 11, 3)]),
      });
    },
    ahoudori() {
      const yel = hex('#f0c869'), dark = hex('#2f3438');
      return bird({
        balls: [[-0.04, -0.12, 0, 0.66, 0.43, 0.43], [0.44, 0.56, 0, 0.29, 0.26, 0.25], [0.34, 0.2, 0, 0.26, 0.34, 0.24], [-0.56, -0.1, 0, 0.34, 0.22, 0.23]], neck: [0.32, 0.14, 0], fur: [0.07, 0.045], zoom: 0.88, view: [-0.04, 0.08],
        beak: { len: 0.52, r: 0.082, hook: 0.08, sharp: 0.36, wide: 0.8, c: (t) => (t > 0.86 ? hex('#8fb0c8') : hex('#eeaaa6')), e: -10 }, eye: { a: 56, e: 10, r: 0.042 }, lid: hex('#f3e2ae'), stand: { on: 'rock', y: -0.88, z: 0.17, hip: [-0.02, -0.48], r: 0.034, toe: 1.5, c: hex('#8ca3bb') },
        wing: { root: [0.12, 0.0], tip: [-1.15, -0.02], spread: 0.38, flight: [dark, hex('#3b4146')], edge: hex('#555c62'), inner: hex('#444b51'), innerEdge: WHITE, covert: WHITE, covertEdge: hex('#dfe4e7') }, tail: { root: [-0.74, -0.08], dir: [-1, -0.05], len: 0.4, width: 0.08, c: () => [dark] },
        color: (c) => paint(WHITE, [hex('#e0e5e8'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.1, 0.55, c.t) * ss(20, 75, c.a) * 0.95], [yel, c.H * ss(10, 40, c.e) * 0.7]),
      });
    },
    tageri() {
      const green = hex('#23604a'), violet = hex('#6f4590'), buff = hex('#f4efe2');
      return bird({
        balls: [[0, -0.06, 0, 0.57, 0.41, 0.4], [0.38, 0.42, 0, 0.29, 0.26, 0.26], [0.26, 0.15, 0, 0.27, 0.28, 0.26], [-0.48, -0.12, 0, 0.35, 0.21, 0.21]], neck: [0.25, 0.12, 0], fur: [0.06, 0.036], zoom: 0.94, view: [0.06, 0.12],
        beak: { len: 0.17, r: 0.036, c: K }, eye: { a: 56, e: 7, r: 0.05 }, lid: hex('#d8d0be'), stand: { on: 'rock', y: -0.92, hip: [0.02, -0.4], z: 0.13, r: 0.024, toe: 1.1, c: hex('#a4483e'), rock: hex('#7d9468') },
        wing: { root: [0.12, 0.0], tip: [-0.98, -0.16], spread: 0.4, flight: [K, hex('#23272a')], edge: hex('#3b4a46'), inner: green, innerEdge: hex('#3f9a78'), covert: [green, hex('#2c6f58')], covertEdge: violet }, tail: { root: [-0.64, -0.12], dir: [-1, -0.14], len: 0.42, width: 0.08, c: () => [WHITE], tip: { c: K, from: 0.62 } },
        extra(m, { hc }) { for (let i = 0; i < 5; i++) { const k = i / 2 - 1; m.feather((t) => ({ p: V.add(hc, [-0.06 - 0.46 * t, 0.2 + 0.1 * t + 0.34 * t * t, k * (0.03 + 0.03 * t)]), n: V.norm([-0.7, 1, k]) }), 0.022, K, { c: green, from: 0.7, both: true }, 1); } },
        color: (c) => paint(WHITE, [hex('#c87a34'), ss(-0.52, -0.66, c.x) * ss(0.1, -0.2, c.by)], [green, c.B], [violet, c.B * near((c.x - 0.02) / 0.22, (c.z - 0.24) / 0.18, 1) * 0.7], [buff, c.H], [K, box(c.t, -0.5, 0.08, 0.08) * ss(0, 0.16, c.x)], [K, c.H * ss(18, 26, c.e)], [K, c.H * ss(30, 18, c.a) * ss(26, 10, c.e)], [hex('#4a4740'), c.H * box(c.a, 50, 125, 8) * box(c.e, -12, -4, 3) * 0.8]),
      });
    },
    seitakashigi() {
      const pink = hex('#e8808e'), neckBalls = Array.from({ length: 6 }, (_, i) => { const t = i / 5, r = 0.13 - 0.055 * Math.min(1, t * 1.6); return [0.32 + 0.1 * Math.sin(t * 2.6), 0.28 + 0.42 * t, 0, r, 0.12, r]; });
      return bird({
        balls: [[0, 0.14, 0, 0.42, 0.23, 0.22], [0.42, 0.78, 0, 0.165, 0.135, 0.13], [-0.32, 0.12, 0, 0.25, 0.14, 0.14], ...neckBalls], neck: [0.32, 0.3, 0], k: 0.12, fur: [0.05, 0.03], cell: 0.03, zoom: 0.86, view: [0.02, 0.1], yaw: -0.62,
        beak: { len: 0.46, r: 0.024, sharp: 0.5, c: K, e: -5 }, eye: { a: 58, e: 6, r: 0.032, iris: hex('#c8281c') }, lid: hex('#dcdcd8'), stand: { on: 'rock', y: -1.24, hip: [0, -0.02], z: 0.075, x: 0.03, r: 0.017, toe: 0.9, c: pink, thigh: 0.02, rock: hex('#7d9468') },
        wing: { root: [0.14, 0.16], tip: [-0.95, 0.06], spread: 0.26, flight: [K, hex('#222628')], edge: hex('#33403e'), covert: hex('#1f2628'), covertEdge: hex('#35504a') }, tail: { root: [-0.46, 0.11], dir: [-1, -0.1], len: 0.26, width: 0.06, n: 5, c: () => [WHITE, hex('#d6dadc')] },
        color: (c) => paint(WHITE, [hex('#1f2628'), c.B * (1 - ss(-0.1, 0.1, c.t)) * ss(0.24, 0.1, c.x)], [hex('#4c5257'), c.H * ss(16, 28, c.e) * ss(40, 65, c.a)], [hex('#6b7176'), box(c.t, 0.3, 0.95, 0.1) * ss(120, 150, c.a) * 0.8]),
      });
    },
    manazuru() {
      const grey = hex('#74818e'), pale = hex('#b3bec8'), red = hex('#cb3426'), neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.15 - 0.075 * Math.min(1, t * 1.8); return [0.34 + 0.17 * Math.sin(t * 1.9), 0.24 + 0.66 * t, 0, r, 0.13, r]; });
      return bird({
        balls: [[0, 0.08, 0, 0.46, 0.27, 0.27], [0.55, 0.96, 0, 0.145, 0.105, 0.1], [-0.34, 0.06, 0, 0.26, 0.2, 0.2], ...neckBalls], neck: [0.34, 0.28, 0], k: 0.12, fur: [0.06, 0.028], cell: 0.03, zoom: 0.86, view: [0.02, 0.12], yaw: -0.6,
        beak: { len: 0.4, r: 0.035, sharp: 0.7, c: hex('#a9a878'), e: -6 }, eye: { a: 58, e: 8, r: 0.023, iris: hex('#e8902a') }, lid: red, stand: { on: 'rock', y: -1.22, hip: [-0.02, -0.1], z: 0.09, x: 0.02, r: 0.018, c: hex('#c07f7c'), thigh: 0.03, rock: hex('#7d9468') },
        wing: { root: [0.16, 0.1], tip: [-0.66, 0.02], spread: 0.32, flight: [hex('#cdd6dd'), WHITE], edge: WHITE, covert: pale, covertEdge: hex('#dbe2e8') }, tail: { root: [-0.45, 0.05], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [hex('#4a535c')] },
        extra(m) { for (let i = 0; i < 13; i++) { const k = i / 6 - 1; m.feather((t) => ({ p: [-0.26 - 0.46 * t - 0.05 * Math.abs(k) * t, 0.29 - 0.05 * Math.abs(k) + 0.07 * Math.sin(t * 2.6) - (0.34 + 0.1 * Math.abs(k)) * t * t, k * (0.17 + 0.05 * t)], n: V.norm([-0.5 * t, 1, k * 0.9]) }), 0.05, i % 2 ? pale : hex('#dfe6eb'), { c: WHITE, from: 0.6, both: true }, 0); } },
        trim: (c) => 1 - 0.75 * ss(0.88, 0.98, c.t) * ss(95, 75, c.a),
        color: (c) => paint(WHITE, [grey, 1 - ss(-0.05, 0.12, c.t)], [grey, box(c.t, -0.1, 0.62, 0.06) * ss(95, 65, Math.atan2(c.z, c.x - (0.34 + 0.17 * Math.sin((c.y - 0.24) / 0.66 * 1.9))) / DEG)], [red, ss(0.88, 0.97, c.t) * ss(92, 78, c.a) * ss(48, 36, c.e)]),
      });
    },
    iwahibari() {
      const grey = hex('#8b8983'), rust = hex('#9c4c2f');
      return song({
        beak: { len: 0.16, r: 0.04, c: (t) => (t < 0.45 ? hex('#e2b23a') : K) }, stand: { on: 'rock', y: -0.85, c: hex('#a8705a'), rock: hex('#dfe8ee') }, lid: hex('#a5a39c'),
        wing: { flight: [hex('#4a3527'), hex('#5a4130')], edge: hex('#a06c4a'), covert: hex('#5b4637'), covertEdge: hex('#8a6a50'), bar: 2, barColor: hex('#f1ece2') }, tail: { len: 0.66, c: () => [hex('#4a382c'), hex('#7a5a45')], tip: { c: WHITE, from: 0.9 } },
        color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.z * 36 + c.y * 8)); return paint(grey, [rust, ss(0.1, 0.24, c.z) * box(c.by, -0.9, 0.2, 0.15) * ss(0.38, 0.2, c.x)], [hex('#e2d3c2'), ss(0.14, 0.26, c.z) * box(c.by, -0.9, 0.15, 0.15) * ss(0.34, 0.16, c.x) * s * 0.5], [hex('#5d4635'), c.B * s * ss(0.2, 0, c.x) * 0.8], [WHITE, ss(0, 0.2, c.t) * box(c.e, -44, -20, 6) * ss(70, 50, c.a) * ss(0, 0.5, Math.sin(c.a * 0.7) * Math.sin(c.e * 0.7)) * 0.9]); },
      });
    },
    benihiwa() {
      const brown = hex('#9a8069'), red = hex('#cc2533'), pink = hex('#e8808c');
      return song({
        balls: [[0, -0.05, 0, 0.51, 0.45, 0.44], [0.3, 0.39, 0, 0.34, 0.31, 0.31], [-0.42, -0.14, 0, 0.35, 0.21, 0.21]], fur: [0.1, 0.05], zoom: 1.1,
        beak: { len: 0.12, r: 0.045, c: (t) => (t > 0.8 ? K : hex('#eabf4c')) }, stand: { c: hex('#3d342e') }, lid: hex('#b59f89'),
        wing: { flight: [hex('#40342b'), hex('#4d3f34')], edge: hex('#b39c84'), covert: hex('#6b5747'), covertEdge: hex('#a58c75'), bar: 2, barColor: hex('#f3e8da') }, tail: { len: 0.62, fork: 0.18, c: () => [hex('#44372d'), hex('#a08a74')] },
        color: (c) => { const s = ss(0.35, 0.8, Math.sin(c.z * 40 + Math.sin(c.x * 7))); return paint(hex('#faf3ee'), [brown, ss(0.24, 0.36, c.z) * s * (1 - c.B) * 0.8], [pink, box(c.t, -0.75, 0.05, 0.15) * ss(0.05, 0.25, c.x)], [brown, c.B], [hex('#5b4a3c'), c.B * s * 0.7], [hex('#b39a83'), c.H * ss(60, 95, c.a)], [red, c.H * ss(16, 24, c.e) * ss(88, 74, c.a)], [hex('#f3e6dc'), ss(-0.35, -0.05, c.t) * ss(62, 44, c.a) * ss(10, 0, c.e)], [pink, box(c.t, -0.75, 0.0, 0.15) * ss(0.05, 0.25, c.x) * 0.8], [K, c.H * ss(26, 16, c.a) * ss(8, 0, c.e) * ss(-38, -28, c.e)]); },
      });
    },
    oowashi: () => build.inuwashi({ brown: hex('#33291f'), dark: hex('#1f1915'), gold: hex('#5a4a3e'), mid: hex('#4b3c31'), nape: hex('#7a6857'), covertEdge: hex('#4f4035'),
      more: { zoom: 0.86, beak: { len: 0.3, r: 0.14, hook: 0.16, curve: 0.06, sharp: 0.42, wide: 0.6, c: hex('#f2b01c'), e: -8 }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.66, width: 0.1, n: 7, c: () => [WHITE, hex('#e6e6e2')] },
        wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [hex('#1f1915'), hex('#2a211b')], edge: hex('#463930'), covert: WHITE, covertEdge: hex('#e2e2de') } } }),
    shiroharakuina() {
      const slate = hex('#444e54'), yel = hex('#b7b23f');
      return bird({
        balls: [[0, -0.08, 0, 0.53, 0.4, 0.36], [0.4, 0.44, 0, 0.27, 0.24, 0.23], [0.28, 0.17, 0, 0.25, 0.29, 0.24], [-0.44, -0.08, 0, 0.33, 0.23, 0.22]], neck: [0.27, 0.12, 0], fur: [0.06, 0.036], zoom: 0.94, view: [0.04, 0.1],
        beak: { len: 0.27, r: 0.055, sharp: 0.6, c: (t) => (t < 0.28 ? hex('#cf4430') : yel) }, eye: { a: 56, e: 9, r: 0.045, iris: hex('#8f2a1e') }, lid: hex('#c4c8ca'), stand: { on: 'rock', y: -0.96, hip: [0.02, -0.4], z: 0.12, r: 0.028, toe: 1.7, c: yel, rock: hex('#6f8a58') },
        wing: { root: [0.1, 0.0], tip: [-0.76, -0.1], spread: 0.35, flight: [hex('#2f373c'), hex('#384146')], edge: hex('#566268'), covert: slate, covertEdge: hex('#5b676d') }, tail: { root: [-0.6, -0.02], dir: [-1, 0.25], len: 0.28, width: 0.07, n: 5, c: () => [hex('#363f44')] },
        color: (c) => paint(WHITE, [hex('#b0592a'), ss(-0.35, -0.55, c.x) * ss(0.2, -0.1, c.by)], [slate, c.B], [slate, ss(0.24, 0.33, c.z) * ss(-0.5, -0.2, c.by) * (1 - c.H)], [WHITE, ss(-0.75, -0.45, c.t) * ss(96, 80, c.a) * ss(34, 22, c.e)]),
      });
    },
    sankocho() {
      const night = hex('#262238'), back = hex('#54333f'), blue = hex('#3fa6e2');
      return song({
        balls: [[0, -0.05, 0, 0.5, 0.42, 0.41], [0.3, 0.4, 0, 0.34, 0.31, 0.31], [-0.42, -0.14, 0, 0.34, 0.2, 0.2]], zoom: 0.84, view: [0.4, -0.06],
        beak: { len: 0.2, r: 0.055, wide: 1.4, c: blue }, eye: { r: 0.06, ring: blue }, stand: { c: hex('#4b5a74') }, lid: hex('#3f7fae'),
        wing: { flight: [hex('#33222b'), hex('#3e2a34')], edge: hex('#6d4854'), covert: back, covertEdge: hex('#7a525f') }, tail: { len: 0.6, c: () => [hex('#2a2029')] },
        extra(m, { hc }) {
          for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.6 - 1.7 * t, -0.15 + 0.1 * Math.sin(t * 3) - 0.85 * t * t, s * (0.02 + 0.1 * t)], n: V.norm([0.4, 1, s * 0.3]) }), 0.06, hex('#231c26'), { c: hex('#4a3a4c'), from: 0.6, both: true }, -1); // とても長い尾
          for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.26 * t, 0.23 - 0.05 * Math.abs(k) + 0.1 * t, k * (0.12 + 0.03 * t)]), n: V.norm([-0.7, 1, k]) }), 0.04, night, { c: hex('#3d3958'), from: 0.6, both: true }, 1); }
        },
        color: (c) => paint(WHITE, [back, c.B], [night, Math.max(c.H, ss(-0.6, -0.4, c.t) * ss(0, 0.15, c.x))]),
      });
    },
    kanmuriwashi() {
      const brown = hex('#5f4634'), dark = hex('#30241b');
      return build.inuwashi({ brown, dark, gold: hex('#4a3729'), mid: hex('#7d6049'), nape: hex('#6e5442'), covertEdge: hex('#d9c8b0'),
        crest(m, hc) { for (let i = 0; i < 13; i++) { const k = i / 6 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.1 - 0.03 * a - 0.3 * t, 0.2 - 0.09 * a + (0.12 - 0.1 * a) * t - 0.16 * t * t, k * (0.17 + 0.08 * t)]), n: V.norm([-0.7, 1, k]) }), 0.05, K, { c: WHITE, from: 0.3, to: 0.6, both: true }, 1); } },
        more: { zoom: 0.94, beak: { len: 0.18, r: 0.095, hook: 0.13, curve: 0.05, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.4 ? hex('#f0c22c') : hex('#33363a')), e: -8 }, eye: { a: 48, e: 9, r: 0.05, iris: hex('#f2c21e'), ring: hex('#efc02c') },
          color: (c) => paint(brown, [hex('#8a6a50'), ss(-0.05, 0.15, c.x) * (1 - c.H) * 0.8], [WHITE, ss(0.72, 0.86, Math.sin(c.y * 26) * Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 11)) * (1 - ss(-0.1, 0.2, c.t))], [dark, c.H * ss(16, 28, c.e)]) } });
    },

    /* ---- ことりのへやの鳥 ---- */
    sekisei() {
      const green = hex('#58b335'), yel = hex('#f3da35'), dark = hex('#33351f');
      return parrot({
        beak: { c: (t) => (t < 0.22 ? hex('#3f73cc') : hex('#d9b256')) }, stand: { c: hex('#8d98ad') }, lid: hex('#e3d06a'),
        wing: { flight: [hex('#2f4a2c'), hex('#3a5a33')], edge: hex('#d8d25a'), covert: dark, covertEdge: hex('#e8d948') }, tail: { len: 0.95, width: 0.06, n: 7, c: (a) => (a < 0.4 ? [hex('#1f4c8c'), hex('#2f6aad')] : [hex('#3f8f5a'), hex('#d8d25a')]) },
        color: (c) => { const bars = ss(-0.1, 0.35, Math.sin(c.y * 62 + c.z * 8)); return paint(green, [yel, c.B * ss(1.2, 0.6, c.t) * ss(-0.45, -0.2, c.x)], [dark, c.B * bars * ss(-0.35, -0.1, c.x)], [yel, c.H], [dark, ss(0.05, 0.3, c.t) * bars * ss(82, 104, c.a)], [hex('#4a4fb8'), ss(-0.05, 0.1, c.t) * near((c.a - 44) / 13, (c.e + 34) / 9, 1)], [K, ss(-0.2, 0, c.t) * near((c.a - 20) / 7, (c.e + 47) / 6, 1)]); },
      });
    },
    buncho() {
      const grey = hex('#7f8c99'), wine = hex('#cf9a94'), pink = hex('#e0564f');
      return song({
        balls: [[0, -0.06, 0, 0.54, 0.45, 0.44], [0.33, 0.41, 0, 0.35, 0.32, 0.33], [-0.46, -0.16, 0, 0.37, 0.22, 0.22]],
        beak: { len: 0.22, r: 0.115, sharp: 0.72, curve: 0.02, c: (t) => V.mix(pink, hex('#f3b9ad'), ss(0.5, 1, t)), e: -8 }, eye: { r: 0.05, iris: hex('#5a1f18'), ring: hex('#e0564a') }, stand: { c: hex('#e79a92') }, lid: hex('#4a4a4e'),
        wing: { flight: [hex('#525d67'), hex('#5d6973')], edge: hex('#8d9aa6'), covert: grey, covertEdge: hex('#93a0ac') }, tail: { len: 0.62, c: () => [K] },
        color: (c) => paint(wine, [hex('#f3ece6'), ss(-0.35, -0.6, c.x)], [grey, c.B], [grey, ss(-0.55, -0.3, c.t) * ss(0.1, 0.25, c.x)], [K, ss(-0.05, 0.12, c.t)], [WHITE, ss(-0.05, 0.1, c.t) * near((c.a - 74) / 32, (c.e + 20) / 16, 1)]),
      });
    },
    jushimatsu() {
      const brown = hex('#7d5238'), cream = hex('#fbf5e9');
      return song({
        balls: [[0, -0.05, 0, 0.53, 0.44, 0.43], [0.32, 0.38, 0, 0.33, 0.3, 0.31], [-0.45, -0.15, 0, 0.36, 0.21, 0.21]], beak: { len: 0.16, r: 0.085, sharp: 0.7, c: hex('#b9acb4') }, stand: { c: hex('#d39a8c') }, lid: hex('#c9ab92'),
        wing: { flight: [hex('#5d3c29'), hex('#6b4630')], edge: hex('#a57e60'), covert: brown, covertEdge: hex('#a57e60') }, tail: { len: 0.66, c: () => [hex('#4d3223'), brown] },
        color: (c) => { const u = Math.sin(c.p[0] * 7 + c.p[2] * 5 + 1) + Math.sin(c.p[1] * 8 - c.p[2] * 6); return paint(cream, [brown, c.B * ss(0.1, 0.5, u + 0.5)], [hex('#b58a6a'), (1 - c.B) * ss(0.9, 1.3, u) * 0.8], [brown, c.H * ss(6, 16, c.e) * ss(150, 120, c.a)], [cream, c.H * ss(125, 150, c.a)]); },
      });
    },
    kinkacho() {
      const grey = hex('#8d959b'), orange = hex('#df7424'), rust = hex('#a4502a');
      return song({
        balls: [[0, -0.05, 0, 0.51, 0.44, 0.43], [0.31, 0.39, 0, 0.34, 0.31, 0.32], [-0.42, -0.14, 0, 0.35, 0.21, 0.21]], zoom: 1.12, beak: { len: 0.19, r: 0.1, sharp: 0.72, c: hex('#dc3f26') }, eye: { r: 0.05, iris: hex('#8a2a1c') }, stand: { c: hex('#e5823c') }, lid: hex('#a5abb0'),
        wing: { flight: [hex('#57524d'), hex('#645e58')], edge: hex('#918a82'), covert: hex('#77716b'), covertEdge: hex('#948d85') }, tail: { len: 0.55, c: () => [K], tip: { c: WHITE, from: 0.5, to: 0.62 } },
        color: (c) => { const chest = box(c.t, -0.62, 0, 0.06) * ss(0.05, 0.2, c.x), dots = ss(0.55, 0.75, Math.sin(c.x * 30) * Math.sin(c.y * 34)); return paint(hex('#f7f2e8'), [rust, ss(0.22, 0.32, c.z) * box(c.by, -0.85, 0.15, 0.12) * ss(0.22, 0.06, c.x)], [WHITE, dots * ss(0.22, 0.32, c.z) * box(c.by, -0.85, 0.15, 0.12) * ss(0.22, 0.06, c.x)], [grey, c.B], [hex('#c2c7ca'), chest], [K, chest * ss(0.1, 0.5, Math.sin(c.y * 70)) * 0.85], [K, box(c.t, -0.66, -0.5, 0.05) * ss(0.12, 0.26, c.x)], [grey, c.H], [orange, ss(-0.05, 0.1, c.t) * near((c.a - 82) / 28, (c.e + 16) / 19, 1)], [WHITE, c.H * box(c.a, 27, 42, 2.5) * box(c.e, -46, 2, 4)], [K, c.H * (box(c.a, 21, 27, 2) + box(c.a, 42, 48, 2)) * box(c.e, -46, 2, 4)]); },
      });
    },
    kanaria() {
      const yel = hex('#f3c51f'), pale = hex('#fbe37a');
      return song({
        beak: { len: 0.15, r: 0.062, sharp: 0.75, c: hex('#eab898') }, stand: { c: hex('#dd9c8c') }, lid: hex('#f3dc84'), eye: { r: 0.05 },
        wing: { flight: [hex('#dfa91a'), hex('#e8b827')], edge: hex('#fdf0b4'), covert: hex('#eebd22'), covertEdge: hex('#fbe282') }, tail: { len: 0.74, fork: 0.15, c: () => [hex('#dca61a'), hex('#fbe282')] },
        color: (c) => paint(yel, [pale, ss(-0.2, -0.8, c.by) * 0.8], [hex('#e9b71e'), c.B * 0.6], [hex('#f8d02c'), c.H]),
      });
    },
    kozakura() {
      const green = hex('#4fa336'), pink = hex('#ee8570'), red = hex('#da3a28');
      return parrot({
        balls: [[0, -0.1, 0, 0.46, 0.47, 0.43], [0.18, 0.42, 0, 0.38, 0.35, 0.35], [-0.28, -0.36, 0, 0.3, 0.27, 0.26]], beak: { len: 0.14, r: 0.13, hook: 0.13, c: hex('#e6d3a0') }, eye: { r: 0.056, ring: hex('#f7ebe0') }, stand: { c: hex('#9a9da0') }, lid: hex('#e9a08c'),
        wing: { flight: [hex('#2f4a34'), hex('#365a3a')], edge: hex('#4f9a44'), covert: hex('#439038'), covertEdge: hex('#6cb84a') }, tail: { len: 0.4, width: 0.08, c: (a) => (a > 0.5 ? [hex('#3f9a4a')] : [hex('#2f86bd')]), tip: { c: hex('#58b0dc'), from: 0.8 } },
        color: (c) => paint(hex('#86c44c'), [green, c.B], [hex('#3f9fd4'), c.B * ss(-0.28, -0.4, c.x)], [green, c.H], [pink, ss(-0.3, -0.05, c.t) * ss(100, 78, c.a)], [red, c.H * ss(14, 26, c.e) * ss(104, 84, c.a)]),
      });
    },
    okame() {
      const grey = hex('#92989c'), yel = hex('#f3df5c');
      return parrot({
        zoom: 0.86, view: [0.12, 0.02], beak: { c: hex('#85868a') }, stand: { c: hex('#77706e') }, lid: hex('#e6dc9a'),
        wing: { flight: [hex('#5d6367'), hex('#686f73')], edge: hex('#8a9195'), covert: [WHITE, hex('#eceeee')], covertEdge: hex('#d3d7d9') }, tail: { len: 1.05, width: 0.065, c: () => [hex('#5f666a'), hex('#8d9498')] },
        extra(m, { hc }) { for (let i = 0; i < 9; i++) { const k = i / 8, s = (i % 3 - 1) * 0.03; m.feather((t) => ({ p: V.add(hc, [0.16 - 0.26 * k - (0.3 - 0.06 * k) * t * t - 0.05 * t, 0.27 - 0.03 * k + (0.44 - 0.2 * k) * t - 0.04 * t * t, s * (1 + t)]), n: V.norm([-1, 0.3, s * 9]) }), 0.046, yel, { c: hex('#cfc67c'), from: 0.6, both: true }, 1); } },
        color: (c) => paint(grey, [hex('#a9aeb1'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.02, 0.25, c.t) * ss(122, 96, c.a)], [hex('#e8692a'), ss(-0.05, 0.1, c.t) * near((c.a - 76) / 22, (c.e + 16) / 17, 1)]),
      });
    },
    kyukancho() {
      const black = hex('#1a1926'), violet = hex('#3f2f6d'), yel = hex('#f0ba26');
      return bird({
        balls: [[0, -0.08, 0, 0.57, 0.45, 0.43], [0.38, 0.42, 0, 0.32, 0.29, 0.3], [-0.46, -0.16, 0, 0.35, 0.22, 0.22]], fur: [0.06, 0.035], zoom: 1, view: [0.04, 0.06],
        beak: { len: 0.32, r: 0.1, sharp: 0.62, curve: 0.05, c: (t) => V.mix(hex('#e2601e'), hex('#f3b63a'), ss(0.45, 1, t)) }, eye: { a: 54, e: 9, r: 0.047 }, lid: hex('#3a3850'), stand: { c: yel, r: 0.03, toe: 1.25 },
        wing: { root: [0.12, 0], tip: [-0.88, -0.2], spread: 0.4, flight: [hex('#15151d'), hex('#1d1d28')], edge: hex('#343447'), covert: hex('#1f1d30'), covertEdge: hex('#3d3a60'), flightTip: { c: WHITE, from: 0.5, to: 0.62 } }, tail: { root: [-0.62, -0.16], dir: [-1, -0.22], len: 0.42, width: 0.08, c: () => [black] },
        extra(m, { f, hc }) { // 目の下から後ろ頭への、黄色い肉のひだ
          for (const s of [-1, 1]) { m.tube(Array.from({ length: 15 }, (_, i) => { const k = i / 14, q = polar(62 + 88 * k, -20 + 34 * k, 0.32); return onSurface(f, V.add(hc, [q[0], q[1], q[2] * s]), 0.015); }), (t) => 0.042 * Math.sin(Math.PI * (0.1 + t * 0.8)), yel, KIND.ring, 1, 10);
            m.tube(Array.from({ length: 9 }, (_, i) => { const k = i / 8, q = polar(104 + 14 * k, -6 - 26 * k, 0.32); return onSurface(f, V.add(hc, [q[0], q[1], q[2] * s]), 0.015); }), (t) => 0.04 * Math.sin(Math.PI * (0.2 + t * 0.7)), yel, KIND.ring, 1, 10); }
        },
        color: (c) => { const s = 0.5 + 0.5 * Math.sin(c.a * 0.05 + c.y * 5); return paint(black, [violet, Math.max(c.H, ss(-0.6, -0.1, c.t)) * s * 0.8], [hex('#1f4a52'), c.B * 0.35]); },
      });
    },
    koganemekishiko() {
      const yellow = hex('#f3bd22'), orange = hex('#ee7a1c'), green = hex('#3f8f38'), blue = hex('#274f9c');
      return parrot({
        beak: { len: 0.12, r: 0.108, hook: 0.13, c: hex('#262527') }, eye: { r: 0.048, iris: hex('#3b2a20'), ring: hex('#f6f1e6') }, stand: { c: hex('#8f8680') }, lid: hex('#f2ede2'), zoom: 0.86, view: [0.0, -0.06],
        wing: { flight: [blue, hex('#33609f')], edge: green, covert: [yellow, hex('#eab01c')], covertEdge: hex('#fbdc62'), inner: green, innerEdge: hex('#8cc04a') }, tail: { len: 0.98, width: 0.07, spread: 0.014, c: (a) => (a < 0.35 ? [hex('#5f8f34'), hex('#8aa83c')] : [hex('#3f6f9a')]), tip: { c: blue, from: 0.75 } },
        color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.z * 22) * Math.sin(c.y * 20 + c.x * 8)); return paint(yellow, [orange, ss(0.0, 0.12, c.x) * ss(0.25, -0.1, c.t) * (0.55 + 0.45 * s)], [hex('#fbd23c'), c.H * 0.8], [orange, ss(0.15, 0.4, c.t) * near((c.a - 48) / 50, (c.e + 4) / 30, 1) * 0.95]); },
      });
    },
    shiroharainko() {
      const green = hex('#3f9434'), white = hex('#fbf5e6'), yellow = hex('#f7cb3c'), orange = hex('#ee8730');
      return parrot({
        beak: { len: 0.12, r: 0.105, hook: 0.12, c: hex('#e4c8ae') }, eye: { r: 0.05, iris: hex('#a8452c'), ring: hex('#f0cdb8') }, stand: { c: hex('#d9a78f') }, lid: hex('#f3b98e'),
        wing: { flight: [hex('#2a4f86'), hex('#336092')], edge: green, covert: green, covertEdge: hex('#7cc05a') }, tail: { len: 0.42, width: 0.08, c: () => [green, hex('#6fb552')] },
        color: (c) => paint(white, [yellow, ss(-0.35, -0.6, c.y)], [green, ss(0.02, -0.12, c.x) * ss(0.3, 0.12, c.t)], [yellow, ss(0.12, 0.3, c.t)], [orange, ss(0.2, 0.42, c.t) * ss(-2, 12, c.e + 24 * ss(80, 130, c.a))]),
      });
    },
    haiiroeboshi() {
      const grey = hex('#8b9194'), dark = hex('#6d7478'), pale = hex('#b3b8b8');
      return song({
        balls: [[0, -0.08, 0, 0.54, 0.4, 0.38], [0.38, 0.5, 0, 0.27, 0.25, 0.25], [0.26, 0.2, 0, 0.27, 0.32, 0.26], [-0.46, -0.16, 0, 0.36, 0.22, 0.21]], neck: [0.26, 0.16, 0], zoom: 0.84, view: [-0.02, 0.12],
        beak: { len: 0.16, r: 0.075, hook: 0.06, curve: 0.03, sharp: 0.5, c: hex('#232528') }, eye: { iris: hex('#3a2f28') }, stand: { c: hex('#3d4043'), r: 0.03 }, lid: hex('#a5abab'),
        wing: { flight: [hex('#5f666a'), hex('#697074')], edge: hex('#9aa1a3'), covert: hex('#7e8589'), covertEdge: hex('#a8aeb0') }, tail: { len: 1.15, width: 0.085, c: () => [hex('#646b6f'), hex('#899093')] },
        extra(m, { hc }) { for (let i = 0; i < 21; i++) { const k = (i % 7) / 3 - 1, r = Math.floor(i / 7); m.feather((t) => ({ p: V.add(hc, [0.06 - 0.11 * r - 0.26 * t, 0.2 - 0.035 * r - 0.05 * k * k + (0.46 - 0.07 * r) * t - 0.12 * t * t, k * (0.09 + 0.12 * t)]), n: V.norm([-0.7, 0.6, k]) }), 0.042, i % 2 ? grey : dark, { c: pale, from: 0.6, both: true }, 1); } }, // ぼさぼさの長いかんむり
        color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.z * 24) * Math.sin(c.y * 22 + c.x * 9)); return paint(pale, [grey, Math.max(c.B, ss(0.1, 0.35, c.t))], [dark, s * 0.35 * c.B], [hex('#9aa08c'), c.H * ss(-8, -26, c.e) * ss(80, 40, c.a) * 0.6]); },
      });
    },
    yomu() {
      const grey = hex('#7d868e'), pale = hex('#c9ced1'), red = hex('#cf2a22');
      return parrot({
        zoom: 0.96, beak: { len: 0.18, r: 0.14, hook: 0.17, curve: 0.06, c: hex('#26282b') }, eye: { r: 0.046, iris: hex('#ece09a') }, stand: { c: hex('#5f6468'), r: 0.034, toe: 1.4 }, lid: hex('#d9dcdc'),
        wing: { flight: [hex('#454c52'), hex('#50585e')], edge: hex('#6d767d'), covert: [hex('#737c84'), grey], covertEdge: hex('#a3abb1') }, tail: { len: 0.46, width: 0.1, c: () => [red, hex('#e0483c')] },
        color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.y * 34 + Math.sin(c.a * 0.2)) * Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 12)); return paint(grey, [hex('#aab1b5'), ss(0, -0.8, c.by) * 0.6], [pale, s * 0.55 * ss(-0.8, -0.2, c.t)], [red, ss(-0.44, -0.54, c.x)], [hex('#f1f1ee'), ss(0.1, 0.3, c.t) * near((c.a - 38) / 34, (c.e - 2) / 24, 1)]); },
      });
    },
    kibatan() {
      const yel = hex('#f3c820'), snow = hex('#fbfbf8');
      return parrot({
        zoom: 0.84, view: [0.06, 0.12], fur: [0.1, 0.06], beak: { len: 0.19, r: 0.15, hook: 0.18, curve: 0.06, c: hex('#2c2f32') }, eye: { r: 0.05, iris: hex('#2a1a14'), ring: hex('#e8eaea') }, stand: { c: hex('#5a5f63'), r: 0.036, toe: 1.45 }, lid: hex('#e6e8e8'),
        wing: { flight: [snow, hex('#f1f2ee')], edge: hex('#e0e4e4'), covert: snow, covertEdge: hex('#e6e9e8') }, tail: { len: 0.46, width: 0.1, c: () => [snow, hex('#f8efbc')] },
        extra(m, { hc }) { for (let i = 0; i < 11; i++) { const k = i / 10, s = (i % 3 - 1) * 0.04; m.feather((t) => ({ p: V.add(hc, [0.16 - 0.34 * k - (0.12 + 0.26 * k) * t - 0.16 * t * t, 0.28 - 0.06 * k + (0.56 - 0.32 * k) * t + 0.06 * t * t, s * (1 + t)]), n: V.norm([-1, 0.4, s * 8]) }), 0.075, yel, { c: hex('#fbe37a'), from: 0.6, both: true }, 1); } },
        color: (c) => paint(snow, [hex('#dfe4e6'), ss(0, -0.8, c.by) * 0.5], [hex('#f8eca8'), ss(0, 0.15, c.t) * near((c.a - 92) / 22, (c.e + 14) / 16, 1) * 0.8]),
      });
    },

    /* ---- 伝説の鳥 ---- */
    seiei() {
      const blue = hex('#24568a'), teal = hex('#1b8f98'), gold = hex('#f0c04a'), foam = hex('#e3f1f3');
      return song({
        beak: { len: 0.24, r: 0.05, c: hex('#f7f5ee') }, stand: { on: 'rock', y: -0.86, c: hex('#d8402c'), r: 0.024, rock: hex('#8c867c') }, lid: hex('#6fa3c4'), eye: { iris: hex('#e8b53a') }, zoom: 0.92, view: [0.18, 0.08],
        wing: { flight: [hex('#17496e'), hex('#1c5880')], edge: hex('#4fc0c8'), covert: teal, covertEdge: hex('#5fd0d2'), bar: 1, barColor: gold }, tail: { len: 0.7, c: () => [hex('#1c5880'), teal] },
        extra(m, { hc, beakAt }) {
          m.tube(Array.from({ length: 15 }, (_, i) => V.add(beakAt, [0.15 + 0.02 * Math.sin(i), -0.035 + 0.008 * Math.sin(i * 1.7), (i - 7) * 0.045])), (t) => 0.02 * (1 - t * 0.4), hex('#7a5534'), KIND.bark, 1, 8); // くわえた小枝
          for (const s of [-1, 1]) m.tube([0, 1, 2, 3, 4].map((i) => V.add(beakAt, [0.15 + 0.03 * i, -0.03 + 0.025 * i, s * (0.14 + 0.02 * i)])), (t) => 0.011 * (1 - t * 0.6), hex('#7a5534'), KIND.bark, 1, 6);
          for (let i = 0; i < 5; i++) { const k = i / 2 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.3 * t * t - 0.06 * t, 0.25 + (0.3 - 0.08 * Math.abs(k)) * t - 0.06 * t * t, k * (0.04 + 0.12 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.034, [teal, gold][i % 2], { c: gold, from: 0.6, both: true }, 1); }
          for (let i = 0; i < 3; i++) { const k = i - 1; m.feather((t) => ({ p: [-0.62 - 1.0 * t, -0.13 + 0.34 * Math.sin(t * 2.3) - 0.4 * t * t, k * (0.05 + 0.3 * t)], n: V.norm([0.2, 1, k * 0.3]) }), 0.07, [teal, blue][i % 2], { c: hex('#5fd0d2'), from: 0.6, both: true }, -1, { c: gold, from: 0.84 }); }
        },
        color: (c) => { const w = ss(0.55, 0.85, Math.sin(c.y * 34 + Math.sin(c.z * 14 + c.x * 8) * 1.4)); return paint(foam, [hex('#6fbccb'), w * 0.6 * ss(0.1, -0.2, c.t)], [blue, Math.max(c.B, c.H)], [gold, c.H * ss(0.6, 0.85, Math.sin(c.e * 0.3 + c.a * 0.03)) * ss(24, 44, c.a) * 0.9]); },
      });
    },
    aosagibi: () => build.aosagi({ grey: hex('#74ccf0'), pale: hex('#effdff'), slate: hex('#4aa6e2'), dark: hex('#2f7fd6'), flight: [hex('#3f97dc'), hex('#55abea')], edge: hex('#c4f3ff'), covertEdge: hex('#d6f8ff'), bill: hex('#ffe08a'), leg: hex('#5f94c8') }),
    kankucho() {
      const ice = hex('#8dbde8'), snow = hex('#f6fbff'), deep = hex('#4f84c8'), lilac = hex('#a9a6e6');
      return song({
        balls: [[0, -0.05, 0, 0.54, 0.47, 0.46], [0.3, 0.4, 0, 0.36, 0.33, 0.33], [-0.44, -0.14, 0, 0.36, 0.23, 0.23]], fur: [0.14, 0.075], zoom: 0.94, view: [0.22, 0.04],
        beak: { len: 0.13, r: 0.042, c: hex('#4c5f94') }, eye: { r: 0.054, iris: hex('#5f8fe0') }, stand: { c: hex('#7685b4') }, lid: hex('#cfe4f6'),
        wing: { flight: [deep, hex('#5b92d6')], edge: hex('#d4ecff'), covert: ice, covertEdge: snow, bar: 2, barColor: snow }, tail: { len: 0.9, width: 0.065, c: () => [deep, hex('#a8d0f2')], tip: { c: snow, from: 0.86 } },
        extra(m, { hc }) {
          for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.05 * Math.abs(k) - 0.2 * t, 0.26 - 0.03 * Math.abs(k) + (0.32 - 0.12 * Math.abs(k)) * t, k * (0.1 + 0.12 * t)]), n: V.norm([-1, 0.3, k * 0.6]) }), 0.036, i % 2 ? hex('#cfeaff') : ice, { c: snow, from: 0.4, both: true }, 1); } // つららのような冠羽
          for (let i = 0; i < 4; i++) { const k = i / 1.5 - 1; m.feather((t) => ({ p: [-0.6 - 1.15 * t, -0.1 + 0.4 * Math.sin(t * 2.2) - 0.5 * t * t, k * (0.05 + 0.32 * t)], n: V.norm([0.2, 1, k * 0.3]) }), 0.06, i % 2 ? lilac : ice, { c: snow, from: 0.5, both: true }, -1, { c: snow, from: 0.86 }); }
        },
        color: (c) => paint(snow, [ice, c.B], [ice, c.H * ss(14, 30, c.e)], [lilac, box(c.t, -0.35, 0.02, 0.1) * 0.55], [hex('#cfe4f8'), ss(0, -0.8, c.by) * 0.6]),
      });
    },
    aoitori() {
      const blue = hex('#2470d8'), sky = hex('#6db4f7'), pale = hex('#dcefff'), gold = hex('#f7d35a');
      return song({
        beak: { len: 0.16, r: 0.045, c: hex('#eeb032') }, eye: { r: 0.054 }, stand: { c: hex('#6b77a3') }, lid: hex('#8fc2f3'), fur: [0.105, 0.055], zoom: 0.92, view: [0.24, 0.06],
        wing: { flight: [hex('#174fae'), hex('#1f5dc2')], edge: hex('#8fcaff'), covert: hex('#2f7de0'), covertEdge: hex('#8fcaff'), bar: 1, barColor: hex('#fff1ae') }, tail: { len: 0.7, c: () => [hex('#174fae'), hex('#4a98ee')] },
        extra(m, { hc }) {
          for (let i = 0; i < 5; i++) { const k = i / 2 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.34 * t * t - 0.04 * t, 0.25 + (0.32 - 0.08 * Math.abs(k)) * t - 0.08 * t * t, k * (0.04 + 0.12 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.034, i % 2 ? sky : blue, { c: sky, from: 0.6, both: true }, 1, { c: gold, from: 0.86 }); }
          for (let i = 0; i < 4; i++) { const k = i / 1.5 - 1; m.feather((t) => ({ p: [-0.62 - 1.0 * Math.sin(t * 1.9), -0.12 + 0.62 * t * t, k * (0.05 + 0.34 * t)], n: V.norm([-0.5 * t, 1, k * 0.3]) }), 0.055, i % 2 ? sky : blue, { c: hex('#bfe2ff'), from: 0.55, both: true }, -1, { c: gold, from: 0.88 }); } // くるりと巻く尾
        },
        color: (c) => { const s = ss(0.5, 0.9, Math.sin(c.x * 28 + Math.sin(c.z * 22) * 2)); return paint(pale, [sky, ss(-0.8, -0.1, c.by) * 0.55], [blue, Math.max(c.B, c.H)], [sky, Math.max(c.B, c.H) * s * 0.5], [pale, ss(-0.2, 0.1, c.t) * ss(-14, -26, c.e) * ss(85, 60, c.a)]); },
      });
    },
    /* きたのうみ */
    oosegro: () => build.umineko({ grey: hex('#3f4a55'), greyEdge: hex('#586570'), leg: hex('#e2939f'), tail: null, bill: (t) => (t > 0.7 && t < 0.88 ? hex('#e07a2c') : hex('#efc235')) }),
    hojirogamo() {
      const green = hex('#173f33');
      return duck({
        beak: { len: 0.24, c: hex('#25282b') }, eye: { iris: hex('#f3c22a') }, lid: hex('#2f5a4a'), stand: { c: hex('#e8992e') },
        wing: { flight: [K, hex('#24282b')], edge: hex('#4a4f53'), covert: WHITE, covertEdge: hex('#2a2e31') }, tail: { c: () => [hex('#2b2f33')] },
        color: (c) => paint(WHITE, [K, c.B * ss(0.16, 0.0, c.z) * ss(0.2, 0.05, c.x)], [K, ss(-0.74, -0.82, c.x)], [green, ss(0.34, 0.44, c.t)], [hex('#2b7a60'), ss(0.34, 0.44, c.t) * 0.4 * ss(0.2, 0.9, Math.sin(c.a * 0.05))], [WHITE, ss(0.6, 0.8, c.t) * near((c.a - 38) / 15, (c.e + 22) / 14, 1)]),
      });
    },
    shinorigamo() {
      const slate = hex('#3d5276'), deep = hex('#2b3c5c'), rust = hex('#9c4a2b');
      return duck({
        beak: { len: 0.2, r: 0.062, c: hex('#93a0ae') }, lid: hex('#5a6f94'), stand: { c: hex('#7b8794') },
        wing: { flight: [hex('#262f42'), hex('#2f3a50')], edge: hex('#4c5f80'), covert: deep, covertEdge: hex('#e4e8ec') }, tail: { len: 0.44, c: () => [hex('#232c3e')] },
        color: (c) => paint(slate, [deep, c.B * 0.6], [rust, box(c.x, -0.66, -0.12, 0.1) * box(c.by, -0.9, -0.05, 0.12)], [K, box(c.t, 0.02, 0.3, 0.03)], [WHITE, box(c.t, 0.09, 0.21, 0.03)], [WHITE, ss(0.5, 0.7, c.t) * box(c.a, 17, 38, 4) * box(c.e, -40, 30, 6)], [WHITE, c.H * near((c.a - 98) / 11, (c.e + 4) / 13, 1)], [rust, c.H * box(c.a, 44, 150, 8) * box(c.e, 34, 48, 4)]),
      });
    },
    himeu: () => build.umiu({ black: hex('#171c22'), green: hex('#1d3f4a'), face: 0, zoom: 0.96, bill: () => hex('#8d8570'),
      extra(m, { hc }) { for (const [x, h] of [[-0.02, 0.2], [-0.12, 0.17]]) for (let i = 0; i < 5; i++) m.feather((t) => ({ p: V.add(hc, [x - 0.16 * t, 0.11 + h * t - 0.08 * t * t, (i - 2) * 0.018]), n: V.norm([-0.5, 0.6, i - 2]) }), 0.03, hex('#1b2229'), { c: hex('#2c4a55'), from: 0.5, both: true }, 1); } }),
    koorigamo() {
      const choco = hex('#3a2c25'), cheek = hex('#6a5244');
      return duck({
        beak: { len: 0.2, r: 0.066, c: (t) => (t > 0.45 && t < 0.86 ? hex('#ea929b') : hex('#25272a')) }, lid: hex('#d9d2c6'), stand: { c: hex('#8b97a0') },
        wing: { flight: [hex('#33271f'), hex('#3d2f27')], edge: hex('#5d4a3d'), covert: hex('#46362d'), covertEdge: hex('#6a5444') }, tail: { root: [-0.76, -0.02], dir: [-1, 0.34], len: 1.05, n: 5, width: 0.055, spread: 0.015, c: () => [hex('#231c18'), hex('#4a3b31')] }, zoom: 0.86, view: [-0.14, 0.05],
        color: (c) => paint(hex('#f3f1ec'), [choco, c.B * ss(0.3, 0.14, c.z) * ss(0.24, 0.1, c.x)], [choco, box(c.t, -0.55, 0.02, 0.1)], [cheek, ss(0.3, 0.45, c.t) * near((c.a - 82) / 30, (c.e + 26) / 26, 1)], [hex('#c9bcae'), c.H * near((c.a - 50) / 18, (c.e - 6) / 16, 1) * 0.7]),
      });
    },
    keimafuri: () => auk({
      beak: { len: 0.27, r: 0.05, sharp: 0.7, c: K }, stand: { c: hex('#d8332a') }, eye: { iris: hex('#3a2a22') },
      color: (c) => paint(hex('#222428'), [hex('#34363b'), ss(0, -0.8, c.by) * 0.6], [WHITE, ss(0.3, 0.5, c.t) * near((c.a - 66) / 34, (c.e - 6) / 20, 1)], [WHITE, c.H * box(c.a, 88, 142, 8) * box(c.e, -6, 1, 3)]),
    }),
    umigarasu: () => auk({
      beak: { len: 0.36, r: 0.052, sharp: 0.75, c: hex('#1c1d1f') }, stand: { c: hex('#4a453f') }, wing: { edge: hex('#e9e6df'), covertEdge: hex('#40363a') },
      color: (c) => paint(WHITE, [hex('#2f2827'), Math.max(c.B, ss(-0.25, 0.1, c.t))], [hex('#2f2827'), ss(0.05, -0.12, c.x) * ss(0.1, 0.25, c.z)], [hex('#564844'), c.H * box(c.a, 62, 118, 6) * box(c.e, -10, -5, 2.5)]),
    }),
    ojirowashi: () => build.inuwashi({ brown: hex('#6d5642'), dark: hex('#43342a'), gold: hex('#c4ad8c'), mid: hex('#8a725b'), nape: hex('#d9c6a6'), covertEdge: hex('#a08a70'),
      more: { zoom: 0.88, eye: { a: 48, e: 9, r: 0.047, iris: hex('#ecd05c') }, beak: { len: 0.26, r: 0.122, hook: 0.14, curve: 0.05, sharp: 0.43, wide: 0.62, c: hex('#efcb52'), e: -8 }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.52, width: 0.1, n: 7, c: () => [WHITE, hex('#e6e6e2')] },
        color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.y * 34 + Math.sin(c.z * 26) * 2) * Math.sin(c.z * 30 + c.x * 12)); return paint(hex('#6d5642'), [hex('#4b3a2e'), 0.6 * s], [hex('#cdb898'), ss(-0.5, 0.3, c.t) * (0.92 - 0.3 * s)]); } } }),
    furi() {
      const teal = hex('#74cdbb'), violet = hex('#8480d0'), pale = hex('#dcecf3');
      return build.inuwashi({ brown: hex('#2c4666'), dark: hex('#1a2b44'), gold: hex('#6f93b8'), mid: hex('#7fa3bf'), nape: pale, covertEdge: teal,
        crest(m, hc) { for (let i = 0; i < 9; i++) { const k = i / 4 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.04 - 0.05 * a - 0.46 * t, 0.2 - 0.06 * a + (0.24 - 0.08 * a) * t - 0.24 * t * t, k * (0.13 + 0.14 * t)]), n: V.norm([-0.6, 1, k]) }), 0.05, [teal, pale, violet][i % 3], { c: pale, from: 0.6, both: true }, 1); } },
        more: { zoom: 0.84, eye: { a: 48, e: 9, r: 0.049, iris: hex('#f2c94a') }, beak: { len: 0.24, r: 0.115, hook: 0.14, curve: 0.05, sharp: 0.45, wide: 0.66, c: hex('#ecb93a'), e: -8 },
          wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [hex('#1a2b44'), hex('#22365a')], edge: violet, covert: [hex('#2c4666'), hex('#35557a')], covertEdge: teal }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.72, width: 0.1, c: (a) => [hex('#1a2b44'), a > 0.5 ? violet : teal] },
          color: (c) => { const s = Math.sin(c.y * 30 + 1.6 * Math.sin(c.z * 16)); return paint(hex('#2c4666'), [pale, ss(-0.02, 0.14, c.x) * ss(0.3, 0.05, c.t) * 0.95], [hex('#6f9dbd'), ss(0.35, 0.8, s) * ss(-0.02, 0.14, c.x) * ss(0.3, 0.05, c.t)], [hex('#6f93b8'), ss(0, 0.4, c.t) * ss(70, 115, c.a) * 0.8], [pale, ss(0, 0.4, c.t) * ss(100, 140, c.a) * ss(0, 0.6, s) * 0.6]); } } });
    },
    ootaka() {
      const slate = hex('#4f5e6d'), cap = hex('#303b47');
      return falcon({
        beak: { len: 0.13, r: 0.08, hook: 0.11 }, eye: { iris: hex('#f0901f'), ring: hex('#d9c04a') }, lid: hex('#5c6b7a'), zoom: 0.92,
        wing: { tip: [-0.54, -0.9], flight: [hex('#36424f'), hex('#404d5b')], edge: hex('#6d7d8c'), covert: slate, covertEdge: hex('#7b8b9a') }, tail: { len: 0.72, width: 0.095, c: () => [slate, hex('#7b8a98')], tip: { c: hex('#dfe3e4'), from: 0.93 } },
        color: (c) => { const bars = ss(0.5, 0.85, Math.sin(c.y * 56 + Math.sin(c.z * 10))); return paint(hex('#f6f4ee'), [hex('#828d97'), bars * 0.75], [slate, ss(0.06, -0.1, c.x)], [cap, ss(0, 0.3, c.t) * ss(-4, 6, c.e + 30 * ss(100, 130, c.a))], [cap, c.H * box(c.a, 40, 130, 8) * box(c.e, -12, 12, 5)], [WHITE, c.H * box(c.a, 26, 128, 8) * box(c.e, 19, 28, 3)]); },
      });
    },
    konohazuku: () => owl({ body: hex('#955d38'), dark: hex('#5f3b24'), pale: hex('#c9966c'), face: hex('#b67b50'), rim: hex('#6b442b'), iris: hex('#f3c622'), ear: [hex('#82502f'), 0.22, 0.09], horiz: 0.8, stand: { c: hex('#c2a88e') }, zoom: 0.96 }),
    /* のはら */
    hibari() {
      const brown = hex('#a07d54'), dark = hex('#5b4430'), buff = hex('#f0e2c6');
      return song({
        beak: { len: 0.18, r: 0.045, c: hex('#96765c') }, stand: { c: hex('#c99678') }, lid: hex('#d8c19a'),
        wing: { flight: [hex('#5f4833'), hex('#6d543c')], edge: hex('#c9a97c'), covert: hex('#86684a'), covertEdge: hex('#d2b58a') }, tail: { len: 0.62, c: (a) => (a > 0.7 ? [WHITE] : [hex('#4f3c2b'), hex('#9a7a56')]) },
        extra(m, { hc }) { for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.2 * t, 0.25 - 0.04 * k * k + 0.12 * t - 0.03 * t * t, k * (0.12 + 0.03 * t)]), n: V.norm([-0.4, 1, k]) }), 0.045, dark, { c: buff, from: 0.75, both: true }, 1); } },
        color: (c) => { const s = ss(0.45, 0.8, Math.sin(c.z * 30) * Math.sin(c.y * 15 + c.x * 12)); return paint(buff, [dark, s * box(c.y, -0.05, 0.3, 0.08) * 0.8], [brown, Math.max(c.B, c.H * 0.8)], [dark, s * c.B * 0.8], [buff, c.H * box(c.a, 25, 140, 10) * box(c.e, 17, 27, 4)], [hex('#8a6641'), c.H * near((c.a - 88) / 26, (c.e + 8) / 13, 1)], [dark, c.H * ss(30, 44, c.e) * s]); },
      });
    },
    hoojiro() {
      const rust = hex('#b57440'), brown = hex('#8d552f'), dark = hex('#4a2f20');
      return song({
        beak: { len: 0.15, r: 0.062, sharp: 0.85, c: hex('#4a5058') }, stand: { c: hex('#c78f78') }, lid: hex('#4a3a30'),
        wing: { flight: [hex('#4b3425'), hex('#573d2c')], edge: hex('#b98a5e'), covert: hex('#7a4c2d'), covertEdge: hex('#c49468') }, tail: { len: 0.82, c: (a) => (a > 0.7 ? [WHITE] : [hex('#4a3325'), hex('#8d6443')]) },
        color: (c) => { const s = ss(0.4, 0.8, Math.sin(c.z * 26) * Math.sin(c.x * 9 + 1)); return paint(hex('#c48a58'), [rust, ss(0.0, 0.3, c.y)], [brown, c.B], [dark, c.B * s * (1 - c.H)], [WHITE, ss(0.18, 0.36, c.t)], [brown, c.H * ss(28, 36, c.e)], [K, c.H * box(c.a, 24, 140, 8) * box(c.e, -7, 11, 4)], [K, c.H * box(c.a, 24, 110, 8) * box(c.e, -37, -29, 3)]); },
      });
    },
    mozu() {
      const rust = hex('#b0602f'), grey = hex('#7f868c');
      return song({
        balls: [[0, -0.06, 0, 0.5, 0.42, 0.4], [0.32, 0.42, 0, 0.36, 0.33, 0.33], [-0.42, -0.16, 0, 0.35, 0.21, 0.21]], beak: { len: 0.18, r: 0.062, hook: 0.07, curve: 0.02, sharp: 0.55, c: hex('#33383d') }, stand: { c: hex('#3f3936') }, lid: hex('#2a2422'),
        wing: { flight: [hex('#262322'), hex('#302c2a')], edge: hex('#7a6a5c'), covert: hex('#3a3432'), covertEdge: hex('#8a7867'), inner: hex('#efe9dd'), innerEdge: hex('#3a3432') }, tail: { len: 0.95, c: () => [hex('#2c2826'), hex('#5d5550')] },
        color: (c) => paint(hex('#f0dcc0'), [hex('#dd9c65'), box(c.z, 0.16, 0.6, 0.1) * (1 - c.B)], [grey, c.B * ss(0.2, -0.05, c.x)], [rust, ss(0.05, 0.3, c.t) * ss(-2, 14, c.e + 34 * ss(95, 130, c.a))], [WHITE, c.H * ss(-14, -24, c.e) * ss(130, 90, c.a)], [WHITE, c.H * box(c.a, 20, 105, 8) * box(c.e, 17, 23, 3)], [K, c.H * box(c.a, 14, 128, 8) * box(c.e, -9, 14, 4)]),
      });
    },
    tsugumi() {
      const brown = hex('#6f563f'), cream = hex('#f7eeda'), dark = hex('#362c25');
      return song({
        beak: { len: 0.22, r: 0.046, c: (t) => (t < 0.45 ? hex('#c0a04c') : hex('#4a4034')) }, stand: { c: hex('#b08065') }, lid: hex('#5a4736'),
        wing: { flight: [hex('#7b4a2c'), hex('#8c5533')], edge: hex('#c98d5a'), covert: hex('#9b5f39'), covertEdge: hex('#d8a878') }, tail: { len: 0.66, c: () => [hex('#4a392b'), hex('#7a5f49')] },
        color: (c) => { const s = ss(0.15, 0.5, Math.sin(c.z * 27 + 0.6) * Math.sin(c.y * 25 + c.x * 6)); return paint(cream, [dark, s * box(c.y, -0.42, 0.32, 0.08)], [brown, Math.max(c.B, ss(0.12, 0.35, c.t) * ss(-20, -8, c.e))], [cream, c.H * box(c.a, 16, 142, 8) * box(c.e, 18, 30, 4)], [cream, c.H * ss(-14, -24, c.e)], [dark, c.H * box(c.a, 20, 60, 8) * box(c.e, -34, -27, 3)]); },
      });
    },
    kiji() {
      const green = hex('#1c5a40'), blue = hex('#24407e'), teal = hex('#14494f'), gold = hex('#b39a62');
      return bird({
        balls: [[0, -0.1, 0, 0.6, 0.43, 0.42], [0.46, 0.56, 0, 0.22, 0.2, 0.2], [0.36, 0.22, 0, 0.22, 0.36, 0.21], [-0.52, -0.1, 0, 0.36, 0.23, 0.23]], neck: [0.34, 0.14, 0], fur: [0.05, 0.03], zoom: 0.78, view: [-0.16, 0.06],
        beak: { len: 0.15, r: 0.05, hook: 0.03, c: hex('#d6cba6') }, eye: { a: 60, e: 8, r: 0.04, iris: hex('#e3b72f') }, lid: hex('#b52a26'), stand: { on: 'rock', y: -0.88, c: hex('#8a8175'), r: 0.032, hip: [0, -0.45] },
        wing: { root: [0.14, 0.0], tip: [-0.86, -0.14], spread: 0.42, flight: [hex('#6b5738'), hex('#7d6744')], edge: hex('#c6b183'), covert: hex('#8a9482'), covertEdge: hex('#c3c8ae') }, tail: { root: [-0.7, -0.04], dir: [-1, 0.06], len: 1.5, width: 0.075, n: 7, spread: 0.02, c: () => [gold, hex('#d3bf8a')] },
        extra(m, { hc }) { for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [-0.06 - 0.2 * t, 0.12 + 0.12 * t, s * (0.09 + 0.05 * t)]), n: V.norm([-0.3, 1, s]) }), 0.035, teal, { c: hex('#2f8f7a'), from: 0.6, both: true }, 1); },
        color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.a * 0.3 + c.y * 30) * Math.sin(c.z * 26)); return paint(green, [hex('#3a9468'), s * 0.55], [hex('#7d6238'), c.B * ss(0.2, -0.05, c.x)], [hex('#d9c288'), c.B * ss(0.2, -0.05, c.x) * s * 0.8], [hex('#8a9a86'), ss(-0.36, -0.55, c.x) * c.B], [blue, box(c.t, 0.02, 0.4, 0.1)], [teal, ss(0.36, 0.5, c.t)], [hex('#cf2b27'), ss(0.5, 0.7, c.t) * near((c.a - 58) / 36, (c.e - 2) / 34, 1)]); },
      });
    },
    kakkou() {
      const grey = hex('#7b8892');
      return song({
        balls: [[0, -0.06, 0, 0.56, 0.38, 0.36], [0.4, 0.34, 0, 0.29, 0.27, 0.27], [-0.5, -0.12, 0, 0.38, 0.2, 0.2]], zoom: 0.96, beak: { len: 0.19, r: 0.045, curve: 0.03, c: (t) => (t < 0.4 ? hex('#d9b63c') : hex('#33393f')) }, eye: { iris: hex('#eec22c'), ring: hex('#eec22c') }, stand: { c: hex('#e6b934') }, lid: hex('#a9b4bb'),
        wing: { tip: [-1.06, -0.16], flight: [hex('#4a545d'), hex('#56616b')], edge: hex('#8b98a2'), covert: hex('#66737d'), covertEdge: hex('#8f9ca5') }, tail: { len: 0.98, width: 0.07, c: () => [hex('#3f484f'), hex('#6d7880')], tip: { c: WHITE, from: 0.93 } },
        color: (c) => { const bars = ss(0.35, 0.7, Math.sin(c.y * 48 + Math.sin(c.z * 8))); return paint(hex('#f8f6ee'), [hex('#505a62'), bars * 0.85], [grey, Math.max(c.B, ss(0.05, 0.28, c.t))]); },
      });
    },
    komimizuku: () => owl({ body: hex('#a98254'), dark: hex('#60452d'), pale: hex('#efdfbf'), face: hex('#e8d4ae'), rim: hex('#3d2c20'), iris: hex('#f3cf2a'), ear: [hex('#7b5a3a'), 0.09, 0.0], streak: 15, stand: { c: hex('#e6d6b6') }, beak: { c: hex('#2f2c2b') } }),
    shimaaoji() {
      const chest = hex('#6f3320'), yellow = hex('#f0c52c');
      return song({
        beak: { len: 0.15, r: 0.062, sharp: 0.85, c: hex('#bd9086') }, stand: { c: hex('#c7937e') }, lid: hex('#2c2524'),
        wing: { flight: [hex('#3c2a21'), hex('#483228')], edge: hex('#a8805c'), covert: [WHITE, hex('#5b3525')], covertEdge: hex('#b58d68') }, tail: { len: 0.62, c: (a) => (a > 0.75 ? [WHITE] : [hex('#3f2c22'), hex('#7b5a44')]) },
        color: (c) => paint(yellow, [chest, c.B], [hex('#4b2418'), c.B * 0.7 * ss(0.4, 0.8, Math.sin(c.z * 26) * Math.sin(c.x * 11))], [chest, box(c.y, 0.14, 0.24, 0.03) * (1 - c.H)], [chest, c.H * ss(26, 36, c.e)], [chest, ss(0.1, 0.3, c.t) * ss(100, 125, c.a)], [K, ss(0.3, 0.45, c.t) * ss(112, 94, c.a) * ss(34, 26, c.e)]),
      });
    },
    kinkei() {
      const gold = hex('#eeb024'), amber = hex('#d07a1a'), light = hex('#ffe58a'), red = hex('#d8322a');
      return bird({
        balls: [[0, -0.08, 0, 0.55, 0.47, 0.43], [0.42, 0.58, 0, 0.23, 0.21, 0.2], [0.32, 0.26, 0, 0.27, 0.38, 0.26], [-0.44, 0.02, 0, 0.32, 0.3, 0.25]], neck: [0.3, 0.16, 0], fur: [0.08, 0.05], zoom: 0.82, view: [-0.1, 0.12],
        beak: { len: 0.15, r: 0.055, hook: 0.04, c: hex('#f3e2a6') }, eye: { a: 60, e: 8, r: 0.042, iris: hex('#e8622a') }, lid: red, stand: { on: 'rock', y: -0.9, c: hex('#d9a23a'), r: 0.038, hip: [0, -0.48], rock: hex('#8f8672') },
        wing: { root: [0.12, 0.04], tip: [-0.74, -0.14], spread: 0.46, flight: [amber, hex('#e0932a')], edge: light, covert: gold, covertEdge: light }, tail: { root: [-0.6, 0.1], dir: [-0.8, 0.8], len: 0.8, width: 0.1, n: 7, c: () => [gold, light] },
        extra(m, { hc }) {
          for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [-0.5 - (0.55 + 0.05 * i) * t - 0.25 * t * t, 0.1 + (2.1 - 0.06 * i) * t - (1.5 + 0.1 * i) * t * t, k * (0.12 + 0.12 * t)], n: V.norm([-0.25, 0.25, k < 0 ? -1 : 1]) }), 0.11, [gold, amber, light][i % 3], { c: hex('#fff3b8'), from: 0.7, both: true }, 1); }
          for (let i = 0; i < 6; i++) m.feather((t) => ({ p: V.add(hc, [0.16 - 0.07 * i - 0.05 * t, 0.14 - 0.012 * (i - 2) * (i - 2) + (0.27 + 0.05 * Math.sin(i * 1.3)) * t, 0]), n: [0, 0, 1] }), 0.06, red, { c: hex('#f0594a'), from: 0.6, both: true }, 1);
          for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [0.17, -0.12 - 0.2 * t, s * (0.045 + 0.01 * t)]), n: [0, 0, s] }), 0.05, red, { c: hex('#f0594a'), from: 0.6, both: true }, 1);
        },
        color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.a * 0.34 + c.y * 24) * Math.sin(c.z * 24 + 1)); return paint(gold, [light, s * 0.6], [amber, c.B * s * 0.7], [hex('#f59a24'), box(c.t, 0.05, 0.55, 0.1) * 0.6], [hex('#e2492f'), ss(0.5, 0.7, c.t) * near((c.a - 55) / 38, (c.e - 0) / 30, 1)]); },
      });
    },
    /* たにがわ */
    kisekirei() {
      const grey = hex('#74828c'), yellow = hex('#f2cf2c');
      return song({
        balls: [[0, -0.06, 0, 0.52, 0.36, 0.34], [0.38, 0.36, 0, 0.27, 0.25, 0.25], [-0.48, -0.1, 0, 0.36, 0.18, 0.18]], zoom: 0.94, view: [-0.04, 0.05], beak: { len: 0.2, r: 0.036, c: K }, stand: { on: 'rock', c: hex('#c39280'), r: 0.02 }, lid: hex('#8b98a1'),
        wing: { flight: [hex('#24282b'), hex('#2f3437')], edge: hex('#d9dcd8'), covert: hex('#3a4145'), covertEdge: hex('#a5adb0') }, tail: { len: 1.15, width: 0.05, n: 7, c: (a) => (a > 0.7 ? [WHITE] : [hex('#22272a')]) },
        color: (c) => paint(yellow, [grey, Math.max(c.B, ss(0.1, 0.3, c.t) * ss(-16, -6, c.e))], [hex('#a9b13c'), c.B * ss(-0.4, -0.6, c.x)], [K, ss(0.1, 0.24, c.t) * ss(-20, -30, c.e) * ss(88, 66, c.a)], [WHITE, c.H * box(c.a, 24, 140, 8) * box(c.e, 18, 25, 3)], [WHITE, c.H * box(c.a, 22, 112, 8) * box(c.e, -21, -14, 3)]),
      });
    },
    kawagarasu() {
      const choco = hex('#46301f'), light = hex('#5f4431');
      return song({
        balls: [[0, -0.08, 0, 0.52, 0.44, 0.43], [0.34, 0.36, 0, 0.31, 0.28, 0.29], [-0.4, -0.12, 0, 0.32, 0.23, 0.23]], beak: { len: 0.19, r: 0.04, c: hex('#241d1a') }, eye: { iris: hex('#5b4030') }, stand: { on: 'rock', c: hex('#8f959a'), r: 0.03 }, lid: hex('#d8d2ca'),
        wing: { tip: [-0.74, -0.18], flight: [hex('#2f2018'), hex('#39281d')], edge: hex('#6b4e3a'), covert: hex('#3f2b1f'), covertEdge: hex('#6b4e3a') }, tail: { len: 0.38, dir: [-1, 0.12], c: () => [hex('#34241a')] },
        color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.z * 24) * Math.sin(c.y * 28 + c.x * 8)); return paint(choco, [light, s * 0.6 * (1 - c.B)], [hex('#6e4f39'), c.H * 0.4]); },
      });
    },
    misosazai() {
      const brown = hex('#74502f'), dark = hex('#432c1a'), buff = hex('#c39a6e');
      return song({
        balls: [[0, -0.06, 0, 0.47, 0.42, 0.4], [0.3, 0.32, 0, 0.32, 0.29, 0.29], [-0.36, -0.06, 0, 0.29, 0.24, 0.24]], zoom: 1.12, view: [0.06, 0.08], beak: { len: 0.2, r: 0.034, curve: 0.02, c: hex('#4b392c') }, stand: { c: hex('#b98a70'), r: 0.022 }, lid: buff,
        wing: { tip: [-0.62, -0.1], flight: [hex('#553821'), hex('#64442a')], edge: hex('#a37a52'), covert: hex('#6b4a2d'), covertEdge: hex('#a98058'), bar: 3, barColor: hex('#a98058') }, tail: { root: [-0.5, 0.06], dir: [-0.45, 0.9], len: 0.42, width: 0.055, c: () => [hex('#5d3f26'), hex('#8d6743')] },
        color: (c) => { const s = ss(0.3, 0.7, Math.sin(c.y * 36 + Math.sin(c.z * 14) * 1.4) * Math.sin(c.x * 20 + c.z * 9)); return paint(hex('#9a734c'), [brown, Math.max(c.B, c.H * 0.7)], [dark, s * 0.7], [buff, c.H * box(c.a, 22, 138, 8) * box(c.e, 17, 25, 4)], [buff, ss(0.0, 0.2, c.t) * ss(-14, -30, c.e) * 0.6]); },
      });
    },
    ooruri() {
      const blue = hex('#1d56b4'), bright = hex('#3f8fee');
      return song({
        beak: { len: 0.16, r: 0.044, c: K }, stand: { c: hex('#2b2729') }, lid: hex('#28304a'),
        wing: { flight: [hex('#1b2338'), hex('#212c47')], edge: hex('#2f6fd0'), covert: hex('#1c4f9f'), covertEdge: bright }, tail: { len: 0.66, c: () => [hex('#1a3f86'), hex('#2f6fd0')] },
        color: (c) => paint(WHITE, [hex('#19233c'), ss(0.02, 0.18, c.y) * ss(-0.1, 0.1, c.x)], [blue, c.B], [blue, c.H], [bright, c.H * ss(24, 42, c.e) * 0.9], [K, ss(0.2, 0.4, c.t) * ss(100, 84, c.a) * ss(16, 6, c.e)]),
      });
    },
    komadori() {
      const orange = hex('#e26a22'), rust = hex('#a34e25'), grey = hex('#83898d');
      return song({
        beak: { len: 0.16, r: 0.04, c: hex('#2a292b') }, stand: { c: hex('#d09884'), r: 0.024 }, lid: hex('#c9632a'),
        wing: { flight: [hex('#6f3a20'), hex('#7f4426')], edge: hex('#bd7345'), covert: hex('#94491f'), covertEdge: hex('#c47a4a') }, tail: { len: 0.56, c: () => [hex('#b04f22'), hex('#d97a3f')] },
        color: (c) => paint(grey, [WHITE, ss(-0.2, -0.45, c.y)], [hex('#33383c'), box(c.y, 0.08, 0.2, 0.05)], [rust, c.B], [orange, ss(0.12, 0.28, c.t)], [rust, c.H * ss(30, 48, c.e) * 0.6]),
      });
    },
    yamasemi() {
      const slate = hex('#46505a'), pale = hex('#f4f5f2');
      return song({
        balls: [[0, -0.1, 0, 0.45, 0.47, 0.42], [0.26, 0.44, 0, 0.4, 0.34, 0.34], [-0.32, -0.26, 0, 0.33, 0.27, 0.25]], fur: [0.08, 0.05], zoom: 0.92, view: [0.06, 0.12], beak: { len: 0.56, r: 0.078, sharp: 0.72, c: (t) => (t > 0.88 ? hex('#c9ccc8') : hex('#363e45')), e: -8 }, eye: { a: 50, e: 6, r: 0.052 }, stand: { z: 0.12, r: 0.026, hip: [0.02, -0.5], c: hex('#86837e') }, lid: slate,
        wing: { root: [0.1, 0.0], tip: [-0.74, -0.46], spread: 0.42, flight: [hex('#3a434b'), hex('#454f58')], edge: pale, covert: slate, covertEdge: pale, bar: 3, barColor: pale }, tail: { root: [-0.45, -0.34], dir: [-1, -0.5], len: 0.52, width: 0.075, c: () => [slate, pale] },
        extra(m, { hc }) { for (let i = 0; i < 18; i++) { const k = (i % 6) / 2.5 - 1, r = Math.floor(i / 6); m.feather((t) => ({ p: V.add(hc, [0.06 - 0.15 * r - 0.16 * t, 0.29 - 0.07 * r - 0.05 * k * k + (0.3 - 0.04 * r) * t - 0.1 * t * t, k * (0.12 + 0.14 * t)]), n: V.norm([-0.7, 0.7, k]) }), 0.05, i % 2 ? slate : pale, { c: i % 2 ? pale : slate, from: 0.55, both: true }, 1); } },
        color: (c) => { const s = ss(0.0, 0.35, Math.sin(c.y * 30 + 0.5) * Math.sin(c.z * 24 + c.x * 16)); return paint(pale, [slate, c.B], [pale, c.B * s], [slate, c.H * ss(8, 18, c.e)], [pale, c.H * ss(8, 18, c.e) * s * 0.8], [slate, box(c.t, 0.04, 0.2, 0.05) * (0.3 + 0.7 * s) * (1 - c.B)], [slate, c.H * box(c.a, 24, 100, 8) * box(c.e, -26, -19, 3)]); },
      });
    },
    kumataka: () => { const dark = hex('#4a382c'); return build.inuwashi({ brown: hex('#5d4636'), dark: hex('#3d2d23'), covertEdge: hex('#92765d'),
      crest(m, hc) { for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [-0.14 - 0.26 * t, 0.17 - 0.04 * k * k + 0.13 * t, k * (0.09 + 0.04 * t)]), n: V.norm([-0.5, 1, k]) }), 0.045, hex('#33251c'), { c: hex('#7d614c'), from: 0.6, both: true }, 1); } },
      more: { eye: { a: 48, e: 9, r: 0.048, iris: hex('#eeb02c') }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.78, width: 0.105, c: () => [hex('#6f5846'), hex('#a58c74')], tip: { c: hex('#33261d'), from: 0.78, to: 0.92 } },
        color: (c) => { const bars = ss(0.5, 0.85, Math.sin(c.y * 40 + Math.sin(c.z * 9))), f = ss(0.02, 0.16, c.x); return paint(hex('#5d4636'), [hex('#efe0c6'), f * ss(0.35, 0.1, c.t)], [hex('#8d6a4e'), f * bars * ss(0.35, 0.1, c.t) * 0.85], [dark, ss(0.1, 0.4, c.t) * ss(-18, -6, c.e)], [hex('#efe0c6'), c.H * ss(-18, -28, c.e) * ss(80, 60, c.a)], [dark, ss(0, 0.4, c.t) * ss(7, 4, c.a) * ss(-20, -30, c.e)]); } } }); },
    shimafukuro: () => owl({ body: hex('#7a6046'), dark: hex('#453426'), pale: hex('#c9ae88'), face: hex('#a18462'), rim: hex('#5a4532'), iris: hex('#f5c81e'), ear: [hex('#5d4733'), 0.26, 0.2], horiz: 0.7, stand: { c: hex('#aaa59b'), r: 0.05, toe: 1.5 }, beak: { len: 0.13, r: 0.062, c: hex('#87909a') }, zoom: 0.84 }),
    nue() {
      const gold = hex('#b98a38'), cream = hex('#efddb2'), ink = hex('#231a2b'), snake = hex('#48664a');
      return song({
        zoom: 0.92, view: [0.0, 0.1], beak: { len: 0.24, r: 0.048, c: hex('#3f352f') }, eye: { r: 0.058, iris: hex('#a98cff'), ring: hex('#5a4a8c') }, stand: { c: hex('#b08474'), r: 0.028 }, lid: hex('#8d6c34'),
        wing: { flight: [hex('#3a2a35'), hex('#463341')], edge: gold, covert: hex('#6b4a2c'), covertEdge: hex('#e4b856') }, tail: { len: 0.5, c: () => [hex('#4a3524'), hex('#9a7434')] },
        extra(m) { // へびのような尾
          const at = (t) => [-0.7 - 0.62 * Math.sin(t * 2.3), -0.1 + 0.95 * t * t + 0.05 * Math.sin(t * 14), 0.16 * Math.sin(t * 5)];
          m.tube(Array.from({ length: 22 }, (_, i) => at(i / 21)), (t) => 0.062 * (1 - 0.45 * t) + (t > 0.88 ? 0.03 : 0), (t) => (Math.sin(t * 70) > 0.3 ? hex('#d4bd58') : snake), KIND.ring, 1);
        },
        color: (c) => { const u = c.a * 0.2, v = c.y * 24 + c.x * 6, s = ss(0.55, 0.85, Math.sin(v + 1.2 * Math.abs(Math.sin(c.z * 15 + u)))); return paint(cream, [gold, Math.max(c.B, c.H * 0.75)], [hex('#c79a45'), box(c.y, 0.0, 0.3, 0.1) * 0.7], [ink, s * 0.9], [hex('#6a56a8'), c.H * ss(34, 55, c.e) * 0.45]); },
      });
    },
    /* まち */
    mukudori() {
      const dark = hex('#2f2a27'), brown = hex('#655a4f');
      return song({
        beak: { len: 0.25, r: 0.05, sharp: 0.75, c: hex('#ee8f2b') }, eye: { iris: hex('#6b5a4c') }, stand: { c: hex('#e8952f'), r: 0.025 }, lid: hex('#6a5f55'),
        wing: { flight: [hex('#3b332d'), hex('#463d36')], edge: hex('#b7ab9c'), covert: hex('#574d44'), covertEdge: hex('#7b6f63') }, tail: { len: 0.5, c: () => [hex('#3b332d')], tip: { c: WHITE, from: 0.86 } },
        color: (c) => { const s = ss(0.1, 0.6, Math.sin(c.a * 0.5 + c.e * 0.22) * Math.cos(c.e * 0.36)); return paint(hex('#9a8f83'), [brown, c.B], [WHITE, ss(-0.4, -0.55, c.x) * ss(-0.05, -0.3, c.by) * 0.8], [dark, ss(-0.3, 0.1, c.t)], [WHITE, c.H * near((c.a - 72) / 34, (c.e + 12) / 17, 1) * (0.45 + 0.55 * s)], [WHITE, c.H * ss(26, 12, c.a) * ss(10, 24, c.e) * s]); },
      });
    },
    hiyodori() {
      const grey = hex('#848d95'), pale = hex('#cdd3d6');
      return song({
        balls: [[0, -0.06, 0, 0.54, 0.41, 0.4], [0.36, 0.41, 0, 0.31, 0.29, 0.29], [-0.47, -0.16, 0, 0.37, 0.2, 0.2]], zoom: 1, view: [0.24, 0.06],
        beak: { len: 0.25, r: 0.042, sharp: 0.75, curve: 0.02, c: hex('#26282a') }, stand: { c: hex('#4a403c') }, lid: hex('#9aa2a8'),
        wing: { flight: [hex('#555c62'), hex('#5f666c')], edge: hex('#8f979d'), covert: hex('#727a81'), covertEdge: hex('#929aa0') }, tail: { len: 0.95, width: 0.066, c: () => [hex('#5a6167'), hex('#7b838a')] },
        extra(m, { hc }) { for (let i = 0; i < 14; i++) { const k = (i % 7) / 3 - 1, r = i > 6 ? 1 : 0; m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.09 * r - 0.24 * t, 0.24 - 0.05 * r - 0.05 * k * k + 0.09 * t - 0.05 * t * t, k * (0.13 + 0.05 * t)]), n: V.norm([-0.3, 1, k]) }), 0.03, grey, { c: pale, from: 0.5, both: true }, 1); } },
        color: (c) => { const s = ss(0.3, 0.8, Math.sin(c.z * 32 + Math.sin(c.y * 9)) * Math.sin(c.y * 24 + c.x * 14)); return paint(hex('#a7aeb2'), [pale, s * 0.75 * (1 - c.B)], [grey, c.B], [grey, c.H], [pale, c.H * s * 0.6 * ss(0, 20, c.e)], [hex('#96512f'), ss(0.1, 0.4, c.t) * near((c.a - 92) / 28, (c.e + 14) / 17, 1)]); },
      });
    },
    jobitaki() {
      const orange = hex('#dd7429'), silver = hex('#c3c8cc'), slate = hex('#57585d');
      return song({
        beak: { len: 0.14, r: 0.036, c: K }, stand: { c: hex('#26262a') }, lid: hex('#3a3a3e'),
        wing: { flight: [hex('#2b2829'), hex('#343032')], edge: hex('#5a5354'), inner: hex('#f4f1ea'), innerEdge: hex('#3a3536'), covert: hex('#2e2b2c'), covertEdge: hex('#4a4546') }, tail: { len: 0.66, c: (a) => (a < 0.2 ? [hex('#3a302c')] : [orange, hex('#ec9a55')]) },
        color: (c) => paint(orange, [slate, c.B * ss(-0.36, -0.2, c.x)], [silver, ss(-0.2, 0.15, c.t) * ss(6, 18, c.e + 26 * ss(70, 130, c.a))], [K, ss(-0.05, 0.2, c.t) * ss(112, 92, c.a) * ss(20, 10, c.e)]),
      });
    },
    kawarahiwa() {
      const olive = hex('#75814f'), brown = hex('#80704a'), yellow = hex('#f2c92f');
      return song({
        beak: { len: 0.16, r: 0.075, sharp: 0.85, c: hex('#e3b8a2') }, stand: { c: hex('#c58c7c') }, lid: hex('#a3a87c'),
        wing: { flight: [hex('#2c2820'), hex('#38332a')], edge: yellow, covert: hex('#6b5d3f'), covertEdge: hex('#8f8058'), inner: hex('#4d4534'), innerEdge: hex('#b8ab88') }, tail: { len: 0.56, fork: 0.2, c: () => [hex('#2c2820'), yellow] },
        color: (c) => paint(hex('#a8985e'), [brown, c.B], [hex('#ece3b4'), ss(-0.35, -0.55, c.x) * ss(-0.1, -0.4, c.by)], [olive, ss(-0.3, 0.1, c.t)], [hex('#8d8f76'), c.H * ss(80, 120, c.a) * 0.7], [hex('#566234'), c.H * ss(48, 30, c.a) * box(c.e, -26, 14, 7)]),
      });
    },
    wakake() {
      const green = hex('#55a836'), pink = hex('#e97f93');
      return parrot({
        beak: { len: 0.13, r: 0.115, hook: 0.13, c: hex('#d0332c') }, eye: { r: 0.048, iris: hex('#e9dfc4'), ring: hex('#eeb9a0') }, stand: { c: hex('#8b8d88') }, lid: hex('#8fcf72'), zoom: 0.8, view: [-0.02, -0.12],
        wing: { flight: [hex('#3c7f34'), hex('#458c3a')], edge: hex('#7cc45a'), covert: hex('#4f9f36'), covertEdge: hex('#79c052') }, tail: { len: 1.05, width: 0.066, n: 5, spread: 0.012, c: (a) => (a < 0.3 ? [hex('#3f93a0'), hex('#58a9a0')] : [hex('#5aa83e')]) },
        color: (c) => paint(hex('#86c955'), [green, c.B], [green, c.H], [hex('#7fc4a4'), c.H * ss(80, 120, c.a) * ss(-10, 20, c.e) * 0.6], [K, box(c.t, 0.2, 0.32, 0.04) * ss(118, 96, c.a)], [pink, box(c.t, 0.17, 0.31, 0.04) * ss(92, 112, c.a)], [K, ss(0.3, 0.42, c.t) * ss(56, 38, c.a) * ss(-26, -36, c.e)]),
      });
    },
    aobazuku() {
      const brown = hex('#4d392d'), cream = hex('#f1ebdf');
      return bird({
        balls: [[0, -0.1, 0, 0.43, 0.54, 0.41], [0.08, 0.5, 0, 0.35, 0.31, 0.35], [-0.24, -0.4, 0, 0.27, 0.32, 0.26]], neck: [0.0, 0.28, 0], fur: [0.09, 0.055], yaw: -1.12, zoom: 0.95, view: [0.02, 0.04],
        beak: { len: 0.1, r: 0.045, hook: 0.07, up: -0.5, sharp: 0.55, c: hex('#4b5660'), e: -12 }, eye: { a: 30, e: 5, r: 0.082, front: 0.6, iris: hex('#f3c622') }, lid: hex('#6d5545'),
        stand: { y: -0.92, hip: [0.02, -0.55], z: 0.15, r: 0.034, toe: 1.25, c: hex('#e3b83a'), thigh: 0.05 },
        wing: { root: [0.0, 0.12], tip: [-0.52, -0.98], spread: 0.46, zt: 0.2, flight: [hex('#3a2b22'), hex('#463429')], edge: hex('#6b5342'), covert: brown, covertEdge: hex('#6b5342') }, tail: { root: [-0.38, -0.54], dir: [-0.6, -0.8], len: 0.62, width: 0.085, c: () => [hex('#4d392d'), hex('#7b6350')], tip: { c: hex('#2f231b'), from: 0.7, to: 0.86 } },
        color: (c) => { const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.0, 0.5, Math.sin(w * 13)) * ss(-0.5, 0.1, Math.sin(c.y * 15 + 1.4 * Math.cos(w * 6.5))); return paint(cream, [hex('#6b4a35'), s * 0.92], [brown, ss(0.02, -0.14, c.x)], [brown, ss(0.12, 0.4, c.t)], [cream, c.H * ss(10, 5, c.a) * box(c.e, -20, 12, 6) * 0.6]); },
      });
    },
    chogenbo() {
      const rust = hex('#b0623a'), grey = hex('#8794a4'), buff = hex('#efd9b2');
      return falcon({
        balls: [[0, -0.08, 0, 0.38, 0.5, 0.37], [0.18, 0.52, 0, 0.29, 0.27, 0.27], [-0.24, -0.4, 0, 0.26, 0.3, 0.23]], zoom: 0.92, view: [-0.02, 0.0],
        wing: { flight: [hex('#2e2a2a'), hex('#383233')], edge: hex('#6d5f58'), covert: rust, covertEdge: hex('#3a2a22') }, tail: { len: 0.72, c: () => [grey, hex('#a3afbc')], tip: { c: K, from: 0.76, to: 0.93 } },
        color: (c) => { const d = ss(0.35, 0.7, Math.sin(c.z * 30 + 1) * Math.sin(c.y * 21)); return paint(buff, [hex('#6d4028'), d * box(c.by, -0.85, 0.7, 0.15) * (1 - c.B)], [rust, ss(0.06, -0.1, c.x)], [K, d * c.B * 0.8], [grey, ss(-0.05, 0.2, c.t)], [hex('#f3e6cf'), ss(0, 0.2, c.t) * ss(100, 78, c.a) * ss(-6, -20, c.e)], [hex('#3a3f47'), ss(0, 0.2, c.t) * box(c.a, 42, 62, 6) * ss(2, -6, c.e)]); },
      });
    },
    hayabusa() {
      const slate = hex('#4c5a6e'), cap = hex('#232b38');
      return falcon({
        wing: { flight: [hex('#323c4c'), hex('#3b4657')], edge: hex('#64738a'), covert: slate, covertEdge: hex('#76869c') }, tail: { len: 0.5, c: () => [slate, hex('#77869a')], tip: { c: hex('#2a3340'), from: 0.76, to: 0.92 } },
        color: (c) => { const bars = ss(0.45, 0.8, Math.sin(c.y * 46 + Math.sin(c.z * 9))) * ss(0.28, 0.05, c.y); return paint(hex('#f8f3e8'), [hex('#4f5a68'), bars * 0.8], [slate, ss(0.06, -0.1, c.x)], [cap, ss(0, 0.3, c.t) * ss(-6, 6, c.e + 20 * ss(110, 140, c.a))], [cap, ss(-0.05, 0.15, c.t) * box(c.a, 44, 84, 7) * ss(4, -4, c.e)]); },
      });
    },
    yatagarasu: () => { const gold = hex('#e6b03a'); return build.karasu({ more: { eye: { a: 54, e: 8, r: 0.046, iris: hex('#f0c040') }, stand: { c: gold, r: 0.03, toe: 1.1, z: 0.2 },
      wing: { root: [0.12, 0], tip: [-1.02, -0.22], spread: 0.42, flight: [hex('#131219'), hex('#1b1a24')], edge: gold, covert: hex('#1b1a26'), covertEdge: hex('#4a3f6b') }, tail: { root: [-0.62, -0.16], dir: [-1, -0.2], len: 0.72, width: 0.08, c: () => [hex('#15141c')], tip: { c: gold, from: 0.88 } },
      extra(m, { hc }) { // 3本目の足と、金色のかんむり
        stand(m, { c: gold, r: 0.03, toe: 1.1, z: 0 });
        for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [-0.02 - 0.2 * t, 0.24 - 0.04 * k * k + 0.26 * t, k * (0.09 + 0.12 * t)]), n: V.norm([-1, 0.4, k]) }), 0.034, gold, { c: hex('#fbe08a'), from: 0.5, both: true }, 1); }
      } } }); },
    rokku() {
      const red = hex('#a8402a'), gold = hex('#eeb23c');
      return build.inuwashi({ brown: hex('#86341f'), dark: hex('#4d1f17'), gold, mid: hex('#c9803c'), nape: hex('#ffd56a'), covertEdge: gold,
        crest(m, hc) { for (let i = 0; i < 9; i++) { const k = i / 4 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.04 - 0.05 * a - 0.46 * t, 0.2 - 0.06 * a + (0.24 - 0.08 * a) * t - 0.24 * t * t, k * (0.13 + 0.14 * t)]), n: V.norm([-0.6, 1, k]) }), 0.05, i % 2 ? red : gold, { c: gold, from: 0.6, both: true }, 1); } },
        more: { zoom: 0.84 } });
    },
  };
  Object.assign(M.build, build);
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
