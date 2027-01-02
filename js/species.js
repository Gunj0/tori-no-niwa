/* 3Dの鳥の共通の体つき。体形・くちばし・翼・尾・足・色を指定して組み立てる。それぞれの鳥は areas/ にある（シマエナガは models.js） */
(function (root) {
  'use strict';
  const M = root.Models || require('./models.js'), { V, ss, hex, grad, onSurface, KIND } = M;
  const DEG = Math.PI / 180, box = (v, lo, hi, s) => ss(lo - s, lo + s, v) * (1 - ss(hi - s, hi + s, v)), near = (x, y, r) => 1 - ss(r * 0.75, r * 1.25, Math.hypot(x, y));
  const polar = (a, e, r) => [Math.cos(a * DEG) * Math.cos(e * DEG) * r, Math.sin(e * DEG) * r, Math.sin(a * DEG) * Math.cos(e * DEG) * r];
  /* 色を順に塗り重ねる。[色, 濃さ0〜1] の並び */
  const paint = (base, ...layers) => layers.reduce((c, [x, k]) => (k > 0 ? V.mix(c, x, Math.min(1, k)) : c), base);

  const EYE = { flat: 0.4, sink: 0.16, front: 0.12 }; // 目。玉のまま飛び出さないよう、平たくして羽毛の中へ沈める
  function bird(o) {
    const f = M.blobs(o.balls, o.k || 0.28), m = M.solids(), body = o.balls[0], hb = o.balls[o.headBall || 1], hc = hb.slice(0, 3), hr = (hb[3] + hb[4] + hb[5]) / 3;
    const neck = o.neck || [hc[0] - 0.12, hc[1] - 0.24, 0], ax = V.sub(hc, neck), al = V.dot(ax, ax);
    const along = (p) => V.dot(V.sub(p, neck), ax) / al, headOf = (p) => ss(-0.1, 0.6, along(p));
    const [ba, bodyFur, headFur] = [o.beak, ...(o.fur || [0.085, 0.045])];
    const beakAt = onSurface(f, V.add(hc, polar(0, ba.e ?? -10, hr * 1.1))), E = { ...EYE, ...o.eye };
    const eyes = [-1, 1].map((s) => { const q = polar(E.a, E.e, hr); return onSurface(f, V.add(hc, [q[0], q[1], q[2] * s]), E.r * 0.05); });

    eyes.forEach((q) => {
      const n = V.norm(V.add(grad(f, q), [E.front, 0, 0])); m.eye(V.add(q, n, -E.r * E.sink), n, E.r, E.iris, E.flat);
      if (E.ring) { // 目のまわりの輪
        const x = V.norm(V.cross([0, 1, 0], n)), y = V.cross(n, x);
        for (const k of [1.12, 1.36]) m.tube(Array.from({ length: 25 }, (_, i) => V.add(V.add(V.add(q, x, Math.cos(i / 12 * Math.PI) * E.r * k), y, Math.sin(i / 12 * Math.PI) * E.r * k), n, E.r * 0.04)), () => E.r * 0.2, E.ring, KIND.ring, 1, 6);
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

  /* ペンギンの共通の体つき。体を立てて、翼は平たいひれ。color(c, front): front は前がわ（白いおなか）の濃さ、c.w は体のまわりの向き（0 が前） */
  const penguin = ({ flip = {}, more, color, ...o }) => bird({
    balls: [[0, -0.2, 0, 0.42, 0.54, 0.4], [0.13, 0.6, 0, 0.255, 0.24, 0.23], [0.06, 0.26, 0, 0.3, 0.34, 0.28], [-0.1, -0.5, 0, 0.34, 0.24, 0.34]], neck: [0.09, 0.36, 0], k: 0.24, fur: [0.045, 0.028], zoom: 0.94, view: [0.02, 0.04], yaw: -0.8, lid: hex('#5a5d64'), ...o,
    eye: { a: 56, e: 10, r: 0.04, ...o.eye }, beak: { e: -10, sharp: 0.6, ...o.beak }, stand: { on: 'rock', y: -0.88, hip: [0.02, -0.6], z: 0.17, x: 0.08, r: 0.048, toe: 1.3, rock: hex('#dbeaf2'), ...o.stand }, tail: { root: [-0.34, -0.58], dir: [-0.8, -0.5], len: 0.36, width: 0.06, n: 5, c: () => [hex('#22262e')], ...o.tail },
    extra(m, q) {
      const { dark = hex('#1d2129'), pale = WHITE, y = 0.18, len = 0.66, z = 0 } = flip;
      for (const s of [-1, 1]) m.grid(18, 24, (u, t) => {
        const w = u * Math.PI * 2, r = 0.115 * Math.min(1, 0.55 + t * 1.8) * Math.sqrt(Math.max(0, 1 - t ** 5)), out = Math.sin(w) * s;
        return { p: [0.0 - 0.2 * t + Math.cos(w) * r, y - len * t, s * (0.3 + z + 0.27 * Math.sin(t * 1.9)) + Math.sin(w) * 0.03 * (1 - 0.6 * t)], n: V.norm([Math.cos(w) * 0.35, 0.12, Math.sin(w)]), c: V.mix(pale, dark, ss(-0.25, -0.05, out)), uv: [u, t], kind: KIND.ring };
      });
      if (more) more(m, q);
    },
    color: (c) => { c.w = Math.atan2(c.z, c.x + 0.06) / DEG; return color(c, ss(92, 80, c.w) * ss(-0.76, -0.68, c.y + Math.max(0, c.x) * 0.4)); },
  });
  /* 背の高いペンギン（オウサマ、コウテイ） */
  const tall = { balls: [[0, -0.18, 0, 0.42, 0.58, 0.39], [0.14, 0.76, 0, 0.225, 0.21, 0.2], [0.07, 0.4, 0, 0.27, 0.36, 0.25], [-0.1, -0.52, 0, 0.34, 0.24, 0.34]], neck: [0.1, 0.52, 0], zoom: 0.84, view: [-0.02, 0.0], stand: { y: -0.92, hip: [0.02, -0.64] } };

  /* ハヤブサのなかまの共通の体つき */
  const falcon = (o) => bird({
    balls: [[0, -0.06, 0, 0.42, 0.52, 0.42], [0.2, 0.56, 0, 0.29, 0.26, 0.27], [0.07, 0.3, 0, 0.31, 0.3, 0.3], [-0.26, -0.42, 0, 0.27, 0.3, 0.24]], neck: [0.08, 0.3, 0], k: 0.26, fur: [0.075, 0.05], zoom: 0.94, view: [0.02, 0.04], yaw: -0.8, lid: hex('#d9b53a'), ...o,
    beak: { len: 0.12, r: 0.075, hook: 0.1, curve: 0.03, sharp: 0.45, wide: 0.7, c: (t) => (t < 0.35 ? hex('#ecc030') : hex('#48545f')), e: -8, ...o.beak }, eye: { a: 50, e: 8, r: 0.054, iris: hex('#3a2a20'), ring: hex('#ecc030'), ...o.eye },
    stand: { y: -0.94, hip: [0.02, -0.5], z: 0.15, r: 0.034, toe: 1.45, c: hex('#e8b934'), thigh: 0.055 },
    wing: { root: [0.02, 0.18], tip: [-0.56, -1.02], spread: 0.44, zt: 0.16, ...o.wing }, tail: { root: [-0.38, -0.6], dir: [-0.45, -0.9], width: 0.085, ...o.tail },
  });

  const OWL_EYE = { front: 0.3 }; // フクロウの目は、少し前を向く
  /* フクロウのなかまの共通の体つき。顔は丸い円盤。ear: [色, 長さ, 開き] */
  const owl = ({ body, dark, pale, face, rim, iris, ear, streak = 13, horiz = 0, ...o }) => bird({
    balls: [[0, -0.1, 0, 0.46, 0.55, 0.45], [0.08, 0.5, 0, 0.39, 0.34, 0.4], [-0.24, -0.42, 0, 0.29, 0.32, 0.29]], neck: [0.0, 0.29, 0], fur: [0.1, 0.06], yaw: -1.12, zoom: 0.92, view: [0.02, 0.06], lid: body, ...o,
    beak: { len: 0.1, r: 0.05, hook: 0.08, up: -0.5, sharp: 0.55, c: hex('#4b5157'), e: -12, ...o.beak }, eye: { a: 28, e: 5, r: 0.077, ...OWL_EYE, iris, ...o.eye },
    stand: { y: -0.92, hip: [0.02, -0.55], z: 0.16, r: 0.04, toe: 1.25, thigh: 0.05, ...o.stand },
    wing: { root: [0.0, 0.12], tip: [-0.52, -0.98], spread: 0.52, zt: 0.23, flight: [dark, V.mix(dark, body, 0.35)], edge: V.mix(body, pale, 0.35), covert: [body, V.mix(dark, body, 0.5)], covertEdge: V.mix(body, pale, 0.5), bar: 1, barColor: pale }, tail: { root: [-0.37, -0.58], dir: [-0.5, -0.86], len: 0.52, width: 0.09, c: () => [dark, body] },
    extra(m, { hc }) { // 頭の羽角
      if (ear) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) m.feather((t) => ({ p: V.add(hc, [0.1 - 0.05 * i - 0.06 * t, 0.2 + ear[1] * (1 - i * 0.12) * t, s * (0.17 + 0.02 * i + ear[2] * t)]), n: V.norm([0.6, 0.2, s * (i - 2) * 0.3]) }), 0.05, ear[0], { c: V.mix(ear[0], pale, 0.4), from: 0.7, both: true }, 1);
    },
    color: o.color || ((c) => {
      const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.35, 0.8, Math.sin(w * streak)) * ss(-0.5, 0.2, Math.sin(c.y * 14 + 1.4 * Math.cos(w * 6.5))), h = horiz * ss(0.6, 0.9, Math.sin(c.y * 44 + Math.sin(w * 8)));
      const disc = ss(0.35, 0.3, c.eye) * ss(88, 74, c.a);
      return paint(pale, [body, h * 0.5], [dark, s * 0.85], [body, ss(0.06, -0.12, c.x)], [dark, ss(0.06, -0.12, c.x) * s * 0.5], [body, ss(0.0, 0.3, c.t)], [dark, c.H * ss(0.3, 0.8, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.36)) * 0.6], [dark, c.H * ss(0.41, 0.35, c.eye) * ss(100, 82, c.a) * 0.8], [face, c.H * disc], [rim, c.H * ss(0.16, 0.1, c.eye)], [pale, c.H * ss(9, 5, c.a) * box(c.e, 4, 34, 6) * 0.7]);
    }),
  });

  /* へびのような体。点 P をなめらかにつなぐ。R(t): 太さ、color(t, u): 色。bone -1 = 尾といっしょに動く */
  function serpent(m, P, R, color) {
    const N = P.length - 1, at = (t) => { const i = Math.min(N - 1, Math.floor(t * N)), u = t * N - i, [a, b, c, d] = [-1, 0, 1, 2].map((k) => P[Math.min(N, Math.max(0, i + k))]); return b.map((q, j) => q + 0.5 * u * (c[j] - a[j] + u * (2 * a[j] - 5 * q + 4 * c[j] - d[j] + u * (3 * (q - c[j]) + d[j] - a[j])))); };
    const frame = (t) => { const d = V.norm(V.sub(at(Math.min(1, t + 0.01)), at(Math.max(0, t - 0.01)))), side = V.norm(V.sub([0, 0, 1], d.map((q) => q * d[2]))); return [side, V.cross(side, d)]; };
    m.grid(12, 64, (u, t) => { const w = u * Math.PI * 2, [a, b] = frame(t), n = V.add(V.add([0, 0, 0], a, Math.cos(w)), b, Math.sin(w)); return { p: V.add(at(t), n, R(t)), n, c: color(t, u), uv: [u, t], kind: KIND.ring, bone: -1 }; });
    return { at, frame };
  }

  /* インコの鼻（ろう膜）。くちばしの付け根の上に、左右ひとつずつのふくらみと鼻の穴をつける */
  function cere(m, at, c, hole, [w, h] = [0.056, 0.038]) {
    const ball = (p, r, col) => m.grid(16, 12, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; return { p: d.map((q, i) => p[i] + q * r[i] - (i ? 0 : 0.35 * (d[1] * r[1] + p[1] - at[1] - 0.068))), n: V.norm(d.map((q, i) => q / r[i])), c: col, uv: [u, t], kind: KIND.ring, bone: 1 }; });
    for (const s of [-1, 1]) {
      const p = V.add(at, [0.004, 0.068, s * w * 0.5]), r = [0.03, h, w], d = V.norm([0.8, 0.1, s * 0.4]);
      ball(p, r, c); ball(p.map((q, i) => q + d[i] * r[i] * 0.98), [0.004, 0.008, 0.009], hole);
    }
  }

  /* それぞれの鳥。データは areas/ にある。kit は、組み立てるときにわたす部品 */
  const kit = { V, ss, hex, onSurface, KIND, DEG, box, near, polar, paint, bird, stand, K, WHITE, song, duck, parrot, auk, penguin, tall, falcon, owl, OWL_EYE, serpent, cere, build: M.build };
  for (const a of root.Areas || require('./areas/index.js')) for (const [id, b] of Object.entries(a.birds)) if (b.model) M.build[id] = (o) => b.model(kit, o);
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
