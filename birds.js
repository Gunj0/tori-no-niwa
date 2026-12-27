/* 鳥・たまご・庭の絵（すべてSVG）。鳥は 100×100 の枠で右向き、足もとが y=97。 */
(function () {
  'use strict';
  let uid = 0;
  const INK = '#26312f';
  const eye = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>`;
  const legs = (c = '#8a6a50', y = 86) => `<path d="M46 ${y}V96M57 ${y}V96M42 97H51M53 97H62" stroke="${c}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  const el = (x, y, rx, ry, f, rot) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
  const pa = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const BODY = 'M81 40C81 26 72 18 61 18C49 18 42 26 39 38C35 49 23 54 21 65C21 81 37 90 52 89C70 88 80 77 80 62C80 54 81 48 81 40Z';
  const CAP = 'M30 40C46 42 58 33 84 34V8H30Z';
  const TAILS = {
    mid: 'M28 62L4 72L8 80L34 76Z', short: 'M27 62L12 70L15 78L34 76Z', long: 'M30 62L-4 80L0 86L36 77Z',
    fork: 'M30 62L-6 74L10 76L-2 88L36 76Z',
  };
  const WING = 'M56 54C46 50 32 56 22 72C36 78 54 74 58 62C59 58 58 55 56 54Z';

  /* 小鳥の共通形。inside は体の輪郭で切りぬかれる模様 */
  function song(o) {
    const id = 'b' + ++uid;
    return `<clipPath id="${id}"><path d="${BODY}"/></clipPath>
      ${legs(o.leg)}${o.under || ''}${pa(TAILS[o.tail || 'mid'], o.tailC || o.wing)}
      ${pa(BODY, o.back)}<g clip-path="url(#${id})">${el(66, 74, 27, 27, o.belly)}${o.inside || ''}</g>
      ${pa(WING, o.wing)}${o.bar ? `<path d="M50 57C46 63 40 68 32 71" stroke="${o.bar}" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
      ${pa(o.beakD || 'M79 36L92 41L79 45Z', o.beak || '#4a4a48')}${o.over || ''}${eye(69, 37)}`;
  }

  const ART = {
    suzume: () => song({ back: '#a8734a', belly: '#efe3cf', wing: '#7d5233', bar: '#f1e4cd',
      inside: pa(CAP, '#87482c') + el(66, 45, 15, 9, '#fbf5ea') + el(60, 46, 5, 4.5, INK) + el(79, 50, 6, 6, INK) }),
    mejiro: () => song({ back: '#9dba3c', belly: '#f0ecda', wing: '#7f9c2c', tail: 'short',
      inside: el(74, 52, 12, 8, '#e9d44a'), over: '<circle cx="69" cy="37" r="6.6" fill="#fff"/>' }),
    shijukara: () => song({ back: '#8fa88c', belly: '#fbfaf4', wing: '#6f8797', bar: '#fff',
      inside: pa(CAP, INK) + pa('M30 40H84V56H30Z', INK) + el(61, 45, 11, 8, '#fff') + pa('M72 52L82 54L74 92L66 92Z', INK) }),
    tsubame: () => song({ back: '#27406f', belly: '#fbf7ef', wing: '#1c3158', tail: 'fork',
      inside: el(80, 48, 13, 10, '#b8452f') + pa('M56 56C66 62 76 60 84 56V62C74 66 64 66 54 61Z', '#27406f'), beakD: 'M80 37L89 41L80 44Z' }),
    uguisu: () => song({ back: '#8a8a5c', belly: '#e3dfc9', wing: '#6f7046', tail: 'mid',
      inside: '<path d="M56 32C64 29 74 30 82 33" stroke="#ddd8b8" stroke-width="3.4" fill="none"/>', beak: '#8a6b48' }),
    yamagara: () => song({ back: '#7c8ba0', belly: '#c9682f', wing: '#64748b', tail: 'short',
      inside: pa(CAP, INK) + el(68, 43, 17, 7, '#f6e6c4') + pa('M60 50C68 52 76 50 84 48V60C74 62 64 60 58 54Z', INK) }),
    sekirei: () => song({ back: '#55606a', belly: '#fdfdfb', wing: '#39434c', bar: '#fff', tail: 'long', tailC: INK,
      inside: el(72, 38, 17, 13, '#fff') + pa('M30 34C46 38 54 28 78 26V8H30Z', INK) + el(74, 60, 10, 7, INK), over: `<path d="M56 37H79" stroke="${INK}" stroke-width="2.4"/>`, leg: '#33383a' }),
    ruribitaki: () => song({ back: '#2c6fc4', belly: '#fbf8ee', wing: '#1f55a0', tail: 'mid',
      inside: el(52, 74, 12, 12, '#f0953a') + '<path d="M62 30C68 27 76 28 82 31" stroke="#e8f1fb" stroke-width="3" fill="none"/>' }),
    kawasemi: () => song({ back: '#1590a5', belly: '#ee8432', wing: '#0c7187', tail: 'short', bar: '#6fe0e4', leg: '#d8492f',
      inside: el(60, 45, 8, 6, '#ee8432') + el(50, 48, 6, 5, '#fff') + el(80, 52, 10, 6, '#fff') + '<path d="M58 20C50 40 40 52 28 60" stroke="#5fd3de" stroke-width="4" fill="none"/>', beakD: 'M78 34L108 42L78 46Z', beak: '#30363a' }),
    shimaenaga: () => `${legs('#4b4440')}${pa('M28 66L-6 88L0 93L38 80Z', INK)}
      <circle cx="54" cy="57" r="33" fill="#fff"/><circle cx="54" cy="57" r="33" fill="none" stroke="#dfe6ea" stroke-width="1.5"/>
      ${pa('M48 54C36 52 26 60 20 76C36 82 50 76 52 64Z', '#5c4d4b')}${el(38, 63, 7, 4, '#d9a5a0', -35)}
      ${pa('M80 46L87 49L80 53Z', INK)}${eye(72, 46)}`,
    oshidori: () => `${pa('M22 66L4 58L10 78L30 84Z', '#6b4a35')}
      ${pa('M12 72C18 58 40 58 54 62C72 60 86 66 84 78C82 92 66 97 46 97C26 97 12 90 12 72Z', '#c98a46')}
      ${pa('M60 62C72 60 86 68 84 80C82 92 72 96 60 96C54 84 54 72 60 62Z', '#5b3a75')}<path d="M62 64C57 74 57 84 62 95" stroke="#fff" stroke-width="3" fill="none"/>
      ${pa('M30 70C28 52 36 42 48 46C46 56 50 64 56 70C48 78 36 78 30 70Z', '#f0912d')}
      ${pa('M54 66C50 50 54 30 70 28C84 27 88 40 84 50C80 58 80 64 80 70Z', '#fbf3e2')}
      ${pa('M44 46C50 26 66 20 82 30C76 34 66 34 60 40C54 44 50 48 44 46Z', '#2f7a5c')}
      ${pa('M56 60C54 50 60 44 68 44C74 52 76 62 72 70C66 74 58 70 56 60Z', '#e0702a')}
      ${pa('M84 38L98 45L84 49Z', '#d9402f')}${eye(76, 40, 3.2)}`,
    fukuro: () => `${pa('M36 84L32 98L68 98L64 84Z', '#6e5a47')}
      ${pa('M50 8C74 8 84 28 82 54C81 78 70 92 50 92C30 92 19 78 18 54C16 28 26 8 50 8Z', '#957b61')}
      ${el(50, 68, 21, 22, '#eadfc9')}${[[42, 60], [50, 66], [58, 60], [42, 74], [58, 74], [50, 80]].map(([x, y]) => `<path d="M${x} ${y}v6" stroke="#85694f" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <g class="folded">${pa('M24 46C18 60 20 76 32 86C36 72 34 56 24 46ZM76 46C82 60 80 76 68 86C64 72 66 56 76 46Z', '#725a45')}</g>
      ${el(39, 34, 16, 17, '#f3ead9')}${el(61, 34, 16, 17, '#f3ead9')}${eye(40, 34, 6)}${eye(60, 34, 6)}
      ${pa('M46 39L54 39L50 50Z', '#dba53a')}<path d="M40 92v5M46 92v5M54 92v5M60 92v5" stroke="#dba53a" stroke-width="3" stroke-linecap="round"/>`,
    raicho: () => song({ back: '#fff', belly: '#f1f5f8', wing: '#dce5ec', tail: 'short', tailC: INK, leg: '#e6edf2',
      inside: `<path d="M66 37H82" stroke="${INK}" stroke-width="4"/>`, over: `<path d="M61 29C66 24 73 24 77 28" stroke="#e0402f" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="${BODY}" fill="none" stroke="#cfdae2" stroke-width="1.5"/>`, beakD: 'M80 36L89 41L80 44Z' }),
    tancho: () => `<path d="M44 66V96M52 66V96M44 97H50M52 97H58" stroke="#3c4245" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${pa('M24 48C10 52 4 62 8 74C18 72 30 68 36 60Z', INK)}
      ${pa('M18 56C22 42 42 38 58 44C68 48 68 62 54 68C38 74 18 70 18 56Z', '#fff')}
      <path d="M58 54C70 46 62 34 66 20" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M61 49C68 42 63 34 65 24" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="68" cy="14" r="8" fill="#fff"/>${pa('M61 11C62 4 73 3 76 10Z', '#e0402f')}${pa('M75 12L95 17L75 18Z', '#8b8a6a')}${eye(70, 14, 2.2)}
      <path d="M24 58C32 64 44 62 52 54" stroke="#d5dee3" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    toki: () => `<path d="M44 72V96M53 72V96M42 97H50M52 97H60" stroke="#c8473c" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${pa('M22 58L4 70L12 78L34 72Z', '#f3a58c')}
      ${pa('M16 62C20 46 42 42 58 46C72 50 70 68 56 74C38 82 16 76 16 62Z', '#fdeee6')}
      <path d="M58 56C70 50 64 40 68 32" stroke="#fdeee6" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${pa('M66 18C54 18 48 26 42 36C52 38 60 36 66 34Z', '#fdeee6')}<circle cx="69" cy="26" r="9" fill="#fdeee6"/>
      ${pa('M66 20C74 14 82 22 79 31C74 34 68 32 66 20Z', '#d9402f')}
      <path d="M78 27C90 28 97 37 97 50" stroke="#33383a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="97" cy="50" r="2.4" fill="#d9402f"/>
      ${pa('M50 52C38 50 24 58 16 70C32 76 48 72 54 62Z', '#f6b8a2')}${eye(73, 25, 2.3)}`,
    inuwashi: () => song({ back: '#5b4130', belly: '#6d4f39', wing: '#432e22', tail: 'mid', leg: '#e0b13c',
      inside: pa('M36 46C40 30 50 16 64 16C56 30 54 44 44 56Z', '#c8954a') + pa('M46 80h26v14h-26Z', '#7d5d44'), beakD: 'M78 33C88 32 94 38 91 49C88 44 84 45 78 45Z', beak: '#3d3f42',
      over: `${pa('M78 33C82 32 85 33 87 35L85 44L78 45Z', '#e8b93e')}<path d="M60 31L76 34" stroke="#3b281d" stroke-width="3.4" stroke-linecap="round"/>` }),
    houou: () => song({ back: '#ee5a2a', belly: '#ffd257', wing: '#f7a21f', tail: 'mid', leg: '#c98a1d', beak: '#f2b51d', bar: '#fff1b0',
      under: `<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M30 68C8 62 4 42 -8 34" stroke="#e23d5f"/><path d="M30 70C8 74 -4 64 -16 58" stroke="#f7a21f"/><path d="M30 73C10 86 0 82 -14 84" stroke="#3aa58c"/></g><circle cx="-8" cy="34" r="6" fill="#ffd257"/><circle cx="-16" cy="58" r="6" fill="#ffd257"/><circle cx="-14" cy="84" r="6" fill="#ffd257"/>`,
      over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 20C52 12 46 8 40 8" stroke="#e23d5f"/><path d="M60 18C58 8 54 2 48 -2" stroke="#f7a21f"/><path d="M65 18C65 10 64 4 60 -4" stroke="#ffd257"/></g>' }),
  };

  // ひなの [体, おなか, くちばし]
  const CHICK = { suzume: ['#b98a63', '#eddcc3'], mejiro: ['#b5c96a', '#f0ecd0'], shijukara: ['#8d9c96', '#f4f1dc'], tsubame: ['#5d6f94', '#f6ece0'],
    uguisu: ['#a3a279', '#e8e4cd'], yamagara: ['#8c97a4', '#e2a77e'], sekirei: ['#8a949b', '#f7f7f4'], ruribitaki: ['#8a8f72', '#f0dfc0'],
    kawasemi: ['#4fa9b5', '#f3b07a'], shimaenaga: ['#e9e4e2', '#fff'], oshidori: ['#a07f58', '#f3e3ba'], fukuro: ['#cfc5b8', '#f3eee6'],
    raicho: ['#c9a873', '#f5e8c8'], tancho: ['#c98d55', '#efd3a6'], toki: ['#c9bdb8', '#f7e6df'], inuwashi: ['#e9e6e1', '#fff'], houou: ['#f58a4b', '#ffe08a'] };
  function chick(id) {
    const [a, b] = CHICK[id];
    return `${legs('#d99a4a', 88)}${pa('M26 72L14 70L20 80Z', a)}
      <path d="M52 30C76 30 84 48 82 66C80 84 68 91 52 91C34 91 22 82 22 66C22 46 32 30 52 30Z" fill="${a}"/>
      <path d="M50 31C46 26 46 22 49 18M54 30C54 25 56 22 60 20" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${el(62, 72, 18, 17, b)}${pa('M46 64C36 62 30 68 27 76C38 82 48 76 49 68Z', 'rgba(38,49,47,.18)')}
      ${pa('M78 50L90 54L78 60Z', '#eda53c')}${eye(68, 50, 4.6)}${el(62, 60, 4, 2.6, 'rgba(235,110,90,.4)')}`;
  }

  // 飛ぶときだけ見える、広げた翼 [色, x, y]
  const FLAP = { suzume: ['#7d5233'], mejiro: ['#7f9c2c'], shijukara: ['#6f8797'], tsubame: ['#1c3158'], uguisu: ['#6f7046'], yamagara: ['#64748b'],
    sekirei: ['#39434c'], ruribitaki: ['#1f55a0'], kawasemi: ['#0c7187'], shimaenaga: ['#5c4d4b'], oshidori: ['#6b4a35', -4, 10], fukuro: ['#725a45', 0, -4],
    raicho: ['#dce5ec'], tancho: ['#f4f7f8', -8, -2], toki: ['#f6b8a2', -8, 0], inuwashi: ['#432e22'], houou: ['#f7a21f'] };
  const flap = (id) => { const [c, x = 0, y = 0] = FLAP[id]; return `<g transform="translate(${x} ${y})"><path class="flap" d="M60 56C58 32 42 8 12 -2C6 18 14 46 38 62Z" fill="${c}"/></g>`; };

  // フクロウは正面向きなので、体の後ろに左右の翼を広げる
  const half = `<g class="spread">${pa('M32 42C16 28 -10 24 -34 32C-41 35 -40 41 -34 42C-39 46 -36 51 -30 50C-33 55 -28 59 -22 57C-23 62 -17 65 -12 62C-10 67 -4 68 0 65C6 70 22 70 32 66Z', '#725a45')}
    ${pa('M32 42C16 28 -10 24 -34 32C-20 34 2 40 14 52C20 56 28 56 32 54Z', '#957b61')}<path d="M-24 40C-22 45 -20 49 -17 53M-12 41C-9 47 -7 52 -5 58M2 45C5 50 7 55 9 62" stroke="#c9b79c" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
  const spread = `${half}<g transform="matrix(-1 0 0 1 100 0)">${half}</g>`;
  const adult = (id, wings) => (!wings ? ART[id]() : id === 'fukuro' ? spread + ART[id]() : ART[id]() + flap(id));

  function bird(id, stage = 2, wings = false) {
    const inner = stage === 0 ? `<g transform="translate(16 32) scale(.68)">${chick(id)}${wings ? flap(id) : ''}</g>`
      : stage === 1 ? `<g transform="translate(9 17.5) scale(.82)">${adult(id, wings)}</g>` : adult(id, wings);
    return `<svg class="bird" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  }
  const eggShape = 'M50 12C68 12 82 40 82 62C82 82 68 94 50 94C32 94 18 82 18 62C18 40 32 12 50 12Z';
  function egg(e) {
    return `<svg class="egg" viewBox="0 0 100 100" aria-hidden="true">${pa(eggShape, e.color)}
      ${[[38, 40, 5], [60, 32, 4], [66, 56, 6], [44, 64, 4], [30, 66, 4], [56, 80, 5]].map(([x, y, r]) => el(x, y, r, r * 0.8, e.spot, 20)).join('')}
      <path d="M32 46C35 34 40 26 46 22" stroke="#fff" stroke-opacity=".65" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  }
  const nest = `<svg class="nest-svg" viewBox="0 0 100 50" aria-hidden="true"><path d="M6 14H94C94 38 74 48 50 48C26 48 6 38 6 14Z" fill="#8d6238"/>
    <g fill="none" stroke-linecap="round" stroke-width="3"><path d="M2 14C30 22 70 22 98 13" stroke="#b98a52"/><path d="M10 25C36 34 66 32 92 23" stroke="#6d4826"/><path d="M20 37C42 42 62 42 82 35" stroke="#b98a52"/><path d="M8 18L28 34M90 18L68 38M46 20L60 44" stroke="#a37542"/></g></svg>`;

  /* えさ台。1: 台だけ 2: 屋根つき 3: 木の実の飾りつき */
  const feederStage = (lv) => (lv >= 10 ? 3 : lv >= 5 ? 2 : lv >= 1 ? 1 : 0);
  const acorn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-4 0C-4 5 -1 8 0 8.5C1 8 4 5 4 0Z', '#c67a35')}${pa('M-5 0C-5 -4 -3 -5 0 -5S5 -4 5 0Z', '#6f4a2a')}</g>`;
  function feeder(st) {
    const roof = `${pa('M20 45H25V84H20ZM75 45H80V84H75Z', '#8d6238')}${pa('M50 14L98 44L92 50H8L2 44Z', '#a8483a')}${pa('M50 14L98 44H2Z', '#c25b48')}
      <path d="M14 44L50 21L86 44M32 44L50 32L68 44" stroke="#a8483a" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
    const deco = `<path d="M12 50Q31 66 50 53Q69 66 88 50" stroke="#5b7d3f" stroke-width="2.5" fill="none"/>${acorn(24, 60)}${acorn(38, 60)}${acorn(62, 60)}${acorn(76, 60)}
      ${el(50, 11, 5, 5, '#f4b92f')}`;
    const pile = st === 1 ? pa('M32 85Q50 74 68 85Z', '#c99a55') : pa('M24 85Q38 71 50 73Q64 69 76 85Z', '#c99a55');
    const nuts = [[42, 79], [56, 80], ...(st > 1 ? [[34, 80], [49, 75], [66, 79]] : [])].map(([x, y]) => acorn(x, y, 0.8)).join('');
    return `<svg viewBox="0 0 100 135" aria-hidden="true">${pa('M45 90H55V134H45Z', '#76502f')}${pa('M45 90H49V134H45Z', '#8d6238')}<path d="M47 108L30 92M53 108L70 92" stroke="#76502f" stroke-width="4" stroke-linecap="round"/>
      ${st > 1 ? roof : ''}${pile}${nuts}${pa('M8 83H92V93H8Z', '#a37542')}${pa('M8 83H92V86H8Z', '#c39456')}${st > 2 ? deco : ''}</svg>`;
  }

  const NUT = '<svg class="nut" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10C5 17 9 21 12 22C15 21 19 17 19 10Z" fill="#c67a35"/><path d="M3 10C3 5 7 3 12 3S21 5 21 10Q12 13 3 10Z" fill="#6f4a2a"/><path d="M12 4V1" stroke="#6f4a2a" stroke-width="2" stroke-linecap="round"/></svg>';
  const FEATHER = '<svg class="nut" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 9 11 3 21 3C21 13 15 19 6 18Z" fill="#3aa58c"/><path d="M9 17.6C15 17 19 12 21 3C15 5 11 9 9 17.6Z" fill="#8b6fd0"/><path d="M3 22L16 8" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>';

  /* 庭の背景 800×600 */
  const leaf = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const tuft = (x, y) => `<path d="M${x} ${y}q-4 -14 -10 -18M${x} ${y}q0 -16 2 -24M${x} ${y}q5 -12 12 -16" class="tuft"/>`;
  const SCENE = `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true">
    <g class="stars">${[[60, 50], [140, 110], [230, 40], [330, 80], [420, 30], [520, 95], [300, 150], [90, 210], [450, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>
    <circle class="sun" cx="120" cy="96" r="38"/>
    <g class="cloud"><path d="M210 96a24 24 0 0 1 44-14a30 30 0 0 1 56 8a20 20 0 0 1 4 40H216a18 18 0 0 1-6-34Z"/></g>
    <path class="hill1" d="M0 400C120 300 240 330 340 380C470 300 620 310 800 390V600H0Z"/>
    <path class="hill2" d="M0 430C160 380 300 420 430 410C580 390 700 400 800 420V600H0Z"/>
    <path class="ground" d="M0 455C200 430 500 440 800 450V600H0Z"/>
    <ellipse class="pond-edge" cx="150" cy="545" rx="168" ry="44"/><ellipse class="pond" cx="150" cy="545" rx="154" ry="36"/>
    <path class="ripple" d="M60 552h44M190 566h58M200 530h36"/>
    <g class="bark"><path d="M632 600C652 480 640 300 652 60H706C708 240 706 440 742 600Z"/>
      <path d="M662 236C560 214 330 212 40 186C36 186 36 196 40 198C320 236 540 244 662 282Z"/>
      <path d="M662 372C540 352 300 356 40 334C36 334 36 344 40 346C300 386 540 386 662 418Z"/>
      <path d="M696 206C730 200 760 184 796 184V200C764 204 740 226 700 246Z"/></g>
    ${leaf(610, 30, 74, 'l1')}${leaf(700, 10, 96, 'l1')}${leaf(780, 60, 70, 'l1')}${leaf(660, 70, 50, 'l2')}${leaf(745, 90, 40, 'l2')}${leaf(560, 10, 48, 'l2')}
    ${leaf(34, 184, 20, 'l2')}${leaf(20, 200, 14, 'l1')}${leaf(34, 334, 20, 'l2')}${leaf(18, 348, 14, 'l1')}${leaf(612, 366, 15, 'l2')}${leaf(622, 226, 14, 'l1')}
    ${tuft(350, 505)}${tuft(560, 500)}${tuft(770, 500)}${tuft(500, 590)}${tuft(24, 500)}
    <g class="flowers">${[[395, 520], [600, 482], [385, 592], [500, 510], [775, 590], [40, 592]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${i % 2 ? '#f6c945' : '#f08ba0'}"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('')}</g>
  </svg>`;
  // 足もとの位置 (800×600) と大きさ (幅%)
  const SPOTS = { inuwashi: [100, 196, 18], fukuro: [222, 212, 16], shimaenaga: [342, 220, 12], ruribitaki: [450, 228, 13], tsubame: [560, 238, 13],
    kawasemi: [92, 345, 13], uguisu: [206, 353, 13], mejiro: [322, 359, 12], shijukara: [436, 363, 13], yamagara: [552, 370, 13],
    tancho: [330, 492, 19], toki: [452, 486, 17], raicho: [572, 488, 13.5], oshidori: [150, 556, 16], suzume: [350, 584, 12.5], sekirei: [456, 580, 13], houou: [742, 206, 15] };
  const NESTS = [[556, 590], [656, 590], [752, 590]];

  window.Art = { bird, feeder, feederStage, egg, nest, NUT, FEATHER, SCENE, SPOTS, NESTS };
})();
