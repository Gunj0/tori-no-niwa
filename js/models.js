/* 「じっくりなでる」で使う3Dの鳥の形。x=前、y=上、z=鳥の右。単位はおよそ体の半径。 */
(function (root) {
  'use strict';
  const V = {
    add: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    mix: (a, b, t) => a.map((x, i) => x + (b[i] - x) * t),
  };
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);

  /* 楕円体をなめらかにつないだ形。balls: [cx,cy,cz, rx,ry,rz] */
  function blobs(balls, k) {
    return (p) => {
      let d = 1e9;
      for (const b of balls) {
        const x = (p[0] - b[0]) / b[3], y = (p[1] - b[1]) / b[4], z = (p[2] - b[2]) / b[5], q = Math.hypot(x, y, z);
        const e = q < 1e-4 ? -Math.min(b[3], b[4], b[5]) : q * (q - 1) / Math.hypot(x / b[3], y / b[4], z / b[5]);
        const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25;
      }
      return d;
    };
  }
  const grad = (f, p) => { const e = 0.004; return V.norm([0, 1, 2].map((i) => { const a = p.slice(), b = p.slice(); a[i] += e; b[i] -= e; return f(a) - f(b); })); };
  function onSurface(f, p, off = 0) { for (let i = 0; i < 8; i++) p = V.add(p, grad(f, p), off - f(p)); return p; }

  /* 形の表面を三角形の網にする（surface nets） */
  function skin(f, lo, hi, h) {
    const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1), at = (i, j, k) => i + n[0] * (j + n[1] * k);
    const val = new Float32Array(n[0] * n[1] * n[2]), id = new Int32Array(val.length).fill(-1), pts = [], tri = [];
    for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) val[at(i, j, k)] = f([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
    const C = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, c >> 1 & 1, c >> 2]), E = [];
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) E.push([a, a | b]);
    for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
      const v = C.map((c) => val[at(i + c[0], j + c[1], k + c[2])]); let s = [0, 0, 0], m = 0;
      for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { s = V.add(s, V.mix(C[a], C[b], v[a] / (v[a] - v[b]))); m++; }
      if (m) { id[at(i, j, k)] = pts.length; pts.push(onSurface(f, [lo[0] + (i + s[0] / m) * h, lo[1] + (j + s[1] / m) * h, lo[2] + (k + s[2] / m) * h])); }
    }
    for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
      const a = val[at(i, j, k)] < 0;
      const quad = (b, q) => { if (a === (b < 0)) return; const [w, x, y, z] = q.map((c) => id[at(...c)]); if (a) tri.push(w, x, y, w, y, z); else tri.push(w, y, x, w, z, y); };
      quad(val[at(i + 1, j, k)], [[i, j - 1, k - 1], [i, j, k - 1], [i, j, k], [i, j - 1, k]]);
      quad(val[at(i, j + 1, k)], [[i - 1, j, k - 1], [i - 1, j, k], [i, j, k], [i, j, k - 1]]);
      quad(val[at(i, j, k + 1)], [[i - 1, j - 1, k], [i, j - 1, k], [i, j, k], [i - 1, j, k]]);
    }
    return { pts, tri };
  }

  /* 羽毛のない部品（くちばし・目・風切羽・足・枝）をまとめる。1頂点 = 位置3 法線3 色3 uv2 種類1 骨1 */
  const KIND = { beak: 0, feather: 1, bark: 2, eye: 3, leg: 4, ring: 5, ground: 6 };
  function solids() {
    const v = [], idx = [];
    function grid(nu, nv, fn) {
      const o = v.length / 13;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = fn(i / nu, j / nv); v.push(...q.p, ...q.n, ...q.c, ...q.uv, q.kind, q.bone || 0); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = o + j * (nu + 1) + i; idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    }
    return {
      v, idx, grid,
      tube(path, radius, c, kind, bone, seg = 8) {
        const nv = path.length - 1;
        grid(seg, nv, (u, t) => {
          const i = Math.round(t * nv), d = V.norm(V.sub(path[Math.min(nv, i + 1)], path[Math.max(0, i - 1)]));
          const a = V.norm(V.cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), b = V.cross(a, d), w = u * Math.PI * 2, n = V.add(V.add([0, 0, 0], a, Math.cos(w)), b, Math.sin(w));
          return { p: V.add(path[i], n, radius(t, u)), n, c: typeof c === 'function' ? c(t, u) : c, uv: [u, t], kind, bone };
        });
      },
      eye(p, n, r, iris = [0, 0, 0], flat = 1) { // flat: 出っぱり。1 で球、小さいほど平たい
        const x = V.norm(V.cross([0, 1, 0], n)), y = V.cross(n, x);
        grid(20, 16, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, m = V.add(V.add(V.add([0, 0, 0], x, Math.cos(a) * Math.sin(b)), y, Math.sin(a) * Math.sin(b)), n, Math.cos(b)); return { p: V.add(V.add(p, m, r), n, V.dot(m, n) * r * (flat - 1)), n: m, c: iris, uv: [V.dot(m, x), V.dot(m, y)], kind: KIND.eye, bone: 1 }; });
      },
      /* 1枚の羽。path(t) が芯の位置と法線を返す */
      feather(path, width, c, edge, bone, tip) {
        grid(6, 14, (u, t) => {
          const a = path(t), b = path(Math.min(1, t + 0.03)), e = path(Math.max(0, t - 0.03)), side = V.norm(V.cross(V.sub(b.p, e.p), a.n)), s = u * 2 - 1;
          const w = width * Math.min(1, 0.45 + t * 2.2) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.72) / 0.28) ** 2.4));
          let col = V.mix(c, edge.c, ss(edge.from, edge.from + 0.12, edge.both ? Math.abs(s) : s * edge.side)); if (tip) col = V.mix(col, tip.c, ss(tip.from, tip.from + 0.06, t) * (tip.to ? 1 - ss(tip.to, tip.to + 0.06, t) : 1));
          return { p: V.add(V.add(a.p, side, s * w), a.n, -s * s * w * 0.18), n: V.norm(V.add(a.n, side, s * 0.35)), c: col, uv: [s, t], kind: KIND.feather, bone };
        });
      },
    };
  }

  function shimaenaga() {
    const f = blobs([[0, -0.02, 0, 0.58, 0.54, 0.53], [0.2, 0.4, 0, 0.42, 0.37, 0.41], [-0.42, -0.1, 0, 0.36, 0.27, 0.27]], 0.3);
    const white = hex('#fbfaf6'), pink = hex('#c98f80'), black = hex('#1d1a1b'), blush = hex('#ecd3ca'), grey = hex('#ddd9d6');
    const beakAt = onSurface(f, [0.75, 0.33, 0]), eyes = [-1, 1].map((s) => onSurface(f, [0.53, 0.45, s * 0.3], 0.004));
    const m = solids(), headOf = (p) => ss(0.12, 0.42, p[1] + p[0] * 0.35);
    const color = (p, n) => {
      const z = Math.abs(p[2]), back = ss(0.08, 0.5, n[1] - n[0] * 0.45 - 0.15) * ss(0.06, -0.12, p[0] - 0.02) * ss(-0.2, 0.05, p[1]);
      let c = V.mix(white, blush, ss(0.05, -0.45, p[0]) * ss(0.12, -0.3, p[1]) * 0.9);
      c = V.mix(c, grey, ss(-0.3, -0.5, p[1]) * 0.35);
      c = V.mix(c, pink, back);
      return V.mix(c, black, back * ss(0.21, 0.13, z));
    };
    const length = (p) => {
      const e = Math.min(...eyes.map((q) => V.len(V.sub(p, q)))), b = V.len(V.sub(p, beakAt));
      // 翼の下は短く
      const u = -p[0], wing = ss(0.3, 0.42, Math.abs(p[2]) + 0.25 * ss(0.3, 0.8, u)) * ss(-0.17, -0.05, u) * ss(0.21, 0.14, Math.abs(p[1] + 0.02 + u * 0.08) + u * 0.05);
      return (0.15 - 0.06 * headOf(p)) * (1 - 0.8 * wing) * (0.05 + 0.95 * ss(0.06, 0.16, e)) * (0.12 + 0.88 * ss(0.03, 0.17, b));
    };
    // 目・くちばし
    eyes.forEach((q) => { const n = V.norm(V.add(grad(f, q), [0.12, 0, 0])); m.eye(V.add(q, n, -0.009), n, 0.058, undefined, 0.4); });
    m.tube(Array.from({ length: 15 }, (_, i) => V.add(beakAt, [-0.05 + i / 14 * 0.165, -0.03 * (i / 14) ** 2, 0])), (t) => 0.043 * (1 - t) ** 0.62 + 0.001, hex('#232327'), KIND.beak, 1, 20);
    // 翼：体の表面にそわせて羽を重ねる
    const lay = (a, b, off) => (t) => { let p = V.mix(a, b, t); p[1] += Math.sin(Math.PI * t) * 0.02; const o = off * (0.25 + 0.75 * ss(0, 0.35, t)); if (f(p) < o) p = onSurface(f, p, o); return { p, n: grad(f, p) }; };
    const dark = hex('#2a2422'), brown = hex('#3b302c'), pale = hex('#f1ece6');
    for (const s of [-1, 1]) {
      // 下から順に、長い初列風切 → 白いふちの短い三列風切
      for (let i = 0; i < 8; i++) m.feather(lay([0.04 - i * 0.02, -0.15 + i * 0.036, s * 0.6], [-0.98 + i * 0.075, -0.17 + i * 0.03, s * (0.2 + i * 0.03)], 0.07 + i * 0.006), 0.046, i % 2 ? dark : brown, { c: pale, from: i > 3 ? 0.3 : 0.7, side: -s }, 0);
      // 付け根をおおう雨おおい羽
      for (const [x0, x1, w, off] of [[0.1, -0.24, 0.05, 0.105], [0.2, -0.05, 0.046, 0.112]]) for (let i = 0; i < 6; i++) m.feather(lay([x0 - 0.13 * ((i - 2.5) / 2.5) ** 2, -0.13 + i * 0.045, s * 0.6], [x1 - i * 0.012, -0.17 + i * 0.05, s * 0.6], off + i * 0.003), w, dark, { c: brown, from: 0.5, both: true }, 0);
    }
    // 長い尾
    for (let i = 0; i < 9; i++) {
      const k = i - 4, a = Math.abs(k), L = 1.3 - a * 0.13;
      m.feather((t) => ({ p: [-0.55 - L * t * 0.95, -0.1 - L * t * 0.3 - 0.05 * t * t - a * 0.012, k * (0.014 + 0.026 * t)], n: V.norm([-0.3, 1, k * 0.08]) }), 0.048, a > 2 ? pale : black, { c: a > 1 ? pale : black, from: 0.1, side: Math.sign(k) || 1 }, -1);
    }
    // 足と枝
    const leg = hex('#4a3d38'), by = -0.83, br = 0.085;
    for (const s of [-1, 1]) {
      m.tube([[0.0, -0.5, s * 0.17], [0.03, -0.62, s * 0.17], [0.07, -0.7, s * 0.17], [0.07, by + br, s * 0.17]], () => 0.022, leg, KIND.leg, 0);
      for (const [dz, dir] of [[-0.06, 1], [0, 1], [0.06, 1], [0, -1]]) m.tube([0, 1, 2, 3, 4, 5, 6].map((i) => { const w = i / 6 * 1.75 * dir; return [0.06 + Math.sin(w) * (br + 0.014), by + Math.cos(w) * (br + 0.014), s * 0.17 + dz * Math.min(1, i / 3)]; }), (t) => 0.023 * (1 - t * 0.5), leg, KIND.leg, 0);
    }
    const bend = (z) => [0.06 + Math.sin(z * 1.3) * 0.05, by + (Math.abs(z) > 0.35 ? Math.sin((Math.abs(z) - 0.35) * 1.4) * 0.06 * Math.sign(z) : 0), z];
    m.tube(Array.from({ length: 121 }, (_, i) => bend(-9 + i * 0.15)), (t, u) => br * (1 + 0.035 * Math.sin(Math.round(u * 16) % 16 * 7 + t * 80)) * (1.15 - t * 0.3), hex('#7a5a44'), KIND.bark, 0, 16);
    return { sdf: f, box: [[-0.95, -0.75, -0.75], [0.8, 0.95, 0.75]], cell: 0.04, color, length, flowFrom: V.add(beakAt, [0.15, 0.05, 0]), neck: [0.12, 0.2, 0], head: headOf, solid: m, lid: hex('#f6f1ec') };
  }

  const Models = { V, ss, hex, grad, onSurface, blobs, skin, solids, KIND, build: { shimaenaga } };
  if (typeof module !== 'undefined' && module.exports) module.exports = Models; else root.Models = Models;
})(typeof window !== 'undefined' ? window : globalThis);
