/* たまごからうまれる場面。どのたまごも白い光から始まり、ひびが入るたびに光の色が1つずつ上がる。
   どの色で止まるかで、レア度がわかる。まぼろしは割れる前に「ため」が、でんせつはさらに影だけの姿が入る */
(function () {
  'use strict';
  const LIGHT = ['#fff3d6', '#7fe0a8', '#6ab8ff', '#c58bff', '#ffc93d'];
  const RAINBOW = ['#ff7d7d', '#ffc93d', '#8be58b', '#6ab8ff', '#c58bff', '#fff'];
  const BITS = [8, 14, 22, 34, 48], FIRST = 350, BEAT = 620, HOLD = [0, 0, 0, 800, 1100], SHADOW = [0, 0, 0, 0, 1300];
  /* 場面の時刻（ミリ秒）。beats[k] で光が色kになり、open で割れ、show で姿と名前が出る */
  function plan(r) {
    const beats = Array.from({ length: r + 1 }, (_, k) => FIRST + k * BEAT), open = beats[r] + BEAT + HOLD[r];
    return { beats, hold: beats[r] + BEAT, open, show: open + SHADOW[r] };
  }
  const CRACKS = ['M18 60L30 54L37 62', 'M37 62L47 52L55 61', 'M55 61L66 53L73 60L82 55', 'M47 52L43 38L49 30M55 61L58 74L52 82', 'M66 53L70 40M30 54L27 42M37 62L34 76'];
  const EDGE = '18% 60%, 30% 54%, 37% 62%, 47% 52%, 55% 61%, 66% 53%, 73% 60%, 82% 55%';

  function bits(r) {
    return Array.from({ length: BITS[r] }, (_, i) => {
      const a = (i / BITS[r] + Math.random() * 0.05) * 360, c = r === 4 ? RAINBOW[i % 6] : i % 3 ? LIGHT[r] : '#fff';
      return `<i class="bit${i % 2 && r > 1 ? ' star' : ''}" style="--a:${a.toFixed(0)}deg;--d:${(100 + Math.random() * (50 + r * 45)).toFixed(0)}px;--c:${c};--s:${(9 + Math.random() * (5 + r * 2)).toFixed(1)}px;--w:${(Math.random() * 0.12).toFixed(2)}s"></i>`;
    }).join('');
  }
  const plumes = () => Array.from({ length: 16 }, (_, i) => `<i class="plume" style="left:${(i * 37 + 5) % 100}vw;--c:${RAINBOW[i % 5]};--w:${(i * 0.37 % 2.6).toFixed(2)}s;--t:${(3.2 + i % 4 * 0.5).toFixed(1)}s"></i>`).join('');

  /* o: { host, egg（絵）, r, head, bird, foot, sound(種類, 段), onShow } */
  function open(o) {
    const d = o.host, r = o.r, p = plan(r), timers = []; let state = 0, shownAt = 0;
    d.className = 'hatch'; d.style.setProperty('--light', LIGHT[0]);
    d.innerHTML = `<div class="h-stage" aria-hidden="true"><div class="h-rays"></div><div class="h-pillar"></div><div class="h-glow"></div>
        <div class="h-egg"><div class="h-whole">${o.egg}<svg class="h-crack" viewBox="0 0 100 100">${CRACKS.map((c) => `<path d="${c}"/>`).join('')}</svg></div>
          <div class="h-half" style="clip-path:polygon(0 -10%, 100% -10%, 100% 55%, ${EDGE.split(', ').reverse().join(', ')}, 0 60%)">${o.egg}</div><div class="h-half low" style="clip-path:polygon(0 110%, 0 60%, ${EDGE}, 100% 55%, 100% 110%)">${o.egg}</div></div>
        <div class="h-bird">${o.bird}</div><div class="h-bits"></div></div>
      <div class="h-text" aria-live="polite"></div><p class="h-skip">タップでスキップ</p><div class="h-flash" aria-hidden="true"></div>`;
    const q = (c) => d.querySelector(c), whole = q('.h-whole'), cracks = d.querySelectorAll('.h-crack path');
    const beat = (k) => {
      d.style.setProperty('--light', LIGHT[k]); d.dataset.k = k; cracks[k].classList.add('on');
      whole.classList.remove('jolt'); void whole.offsetWidth; whole.classList.add('jolt'); o.sound('beat', k);
    };
    const crack = () => {
      if (state) return; state = 1; d.style.setProperty('--light', LIGHT[r]);
      d.classList.remove('hold'); d.classList.add('open', 'r-' + r); q('.h-bits').innerHTML = bits(r); if (r === 4) q('.h-stage').insertAdjacentHTML('beforeend', plumes()); o.sound('open', r);
    };
    const show = () => {
      if (state > 1) return; crack(); state = 2; shownAt = performance.now(); timers.forEach(clearTimeout);
      d.classList.add('show'); q('.h-text').innerHTML = o.head + o.foot; q('.h-skip').textContent = 'タップでとじる'; o.onShow();
    };
    const tap = () => { if (state < 2) show(); /* いつタップしても、すぐ結果へ */ else if (performance.now() - shownAt > 400) d.close(); /* 結果が出たあとは、どこをタップしても閉じる */ };
    d.onclick = tap; d.onkeydown = (e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(); } };
    d.oncancel = (e) => { if (state < 2) { e.preventDefault(); show(); } };
    d.onclose = () => { timers.forEach(clearTimeout); d.innerHTML = ''; };
    d.showModal();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(); return; }
    p.beats.forEach((t, k) => timers.push(setTimeout(beat, t, k)));
    if (HOLD[r]) timers.push(setTimeout(() => { d.classList.add('hold'); o.sound('hold', r); }, p.hold));
    timers.push(setTimeout(crack, p.open), setTimeout(show, p.show));
  }

  const Hatch = { LIGHT, plan, open };
  if (typeof module !== 'undefined') module.exports = Hatch; else window.Hatch = Hatch;
})();
