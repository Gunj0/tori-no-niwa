/* 場所の鳥がすべてそろったときのお祝い。左右のクラッカーから、紙ふぶきと紙テープが飛ぶ */
(function () {
  'use strict';
  const COLORS = ['#ff7d7d', '#ffc93d', '#7fdc8b', '#6ab8ff', '#c58bff', '#ff9fd0', '#fff'];
  const SHOTS = [[400, 0], [750, 1], [1700, 0], [1850, 1], [3000, 0], [3150, 1]]; // [ミリ秒, 0は左・1は右]
  const cone = '<svg viewBox="0 0 100 100"><path d="M6 94L40 28L72 60Z" fill="#e2574c"/><path d="M17 73L27 83M28 51L49 72" stroke="#ffd75e" stroke-width="7"/><ellipse cx="56" cy="44" rx="23" ry="9" transform="rotate(45 56 44)" fill="#ffd75e"/></svg>';
  const tape = (c) => `<svg viewBox="0 0 60 20" width="64"><path d="M2 10q5 -14 10 0t10 0t10 0t10 0t10 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;

  /* 打ち上がってから、空気でおそくなり、ひらひら落ちる道すじ。w, h: 画面の大きさ。side: 0は左から、1は右から */
  function path(side, w, h, rnd = Math.random) {
    const up = (48 + rnd() * 34) * Math.PI / 180, power = 0.75 + rnd() * 0.85, fall = 0.2 + rnd() * 0.12, sway = 8 + rnd() * 16, turn = 360 + rnd() * 900, dir = side ? -1 : 1, out = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16 * 4, rise = 1 - Math.exp(-2.6 * t); // 4秒ぶん
      out.push([dir * (Math.cos(up) * power * Math.min(w, 700) * rise + Math.sin(t * 5) * sway * rise), (-Math.sin(up) * power * 0.72 * rise + fall * t * t * 0.42) * h, turn * t / 4]);
    }
    return out;
  }
  /* o: { host, html（お祝いの言葉と鳥）, sound } */
  function open(o) {
    const d = o.host, timers = [], at = performance.now();
    d.innerHTML = `<div class="p-body">${o.html}</div><div class="p-air" aria-hidden="true"><div class="p-cone">${cone}</div><div class="p-cone right">${cone}</div></div><p class="h-skip">タップでとじる</p>`;
    const shut = () => { if (performance.now() - at > 900) d.close(); }; // 続けてタップしていて、見る前に閉じてしまわないように
    d.onclick = shut; d.onkeydown = (e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); shut(); } };
    d.onclose = () => { timers.forEach(clearTimeout); d.innerHTML = ''; };
    d.showModal();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { o.sound(); return; }
    const air = d.querySelector('.p-air'), cones = d.querySelectorAll('.p-cone');
    const fire = (side) => {
      o.sound(); cones[side].animate([{ scale: 1 }, { scale: 1.35, offset: 0.15 }, { scale: 1 }], 350);
      for (let i = 0; i < 38; i++) {
        const c = COLORS[i % COLORS.length], e = document.createElement('i'), long = i % 9 === 0; e.className = long ? 'p-tape' : 'p-bit';
        if (long) e.innerHTML = tape(c); else e.style.cssText = `background:${c};width:${6 + Math.random() * 6}px;height:${8 + Math.random() * 8}px;${i % 4 ? '' : 'border-radius:50%'}`;
        e.style[side ? 'right' : 'left'] = '52px'; air.append(e);
        const p = path(side, innerWidth, innerHeight), a = e.animate(p.map(([x, y, r], k) => ({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(0)}deg) rotateX(${long ? 0 : (r * 1.7).toFixed(0)}deg)`, opacity: k > 14 ? 16 - k : 1 })), { duration: 3600 + Math.random() * 900, fill: 'both' });
        a.onfinish = () => e.remove();
      }
    };
    for (const [t, side] of SHOTS) timers.push(setTimeout(fire, t, side));
  }

  const Party = { path, open };
  if (typeof module !== 'undefined') module.exports = Party; else window.Party = Party;
})();
