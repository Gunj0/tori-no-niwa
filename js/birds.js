/* 鳥・たまご・庭の絵（すべてSVG）の共通部分。それぞれの鳥と景色は areas/ にある。鳥は 100×100 の枠で右向き、足もとが y=97。 */
(function () {
  'use strict';
  const LIST = window.Areas, BIRDS = Object.assign({}, ...LIST.map((a) => a.birds));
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
    fork: 'M30 62L-6 74L10 76L-2 88L36 76Z', none: '',
  };
  const WING = 'M56 54C46 50 32 56 22 72C36 78 54 74 58 62C59 58 58 55 56 54Z';

  /* 小鳥の共通形。inside は体の輪郭で切りぬかれる模様、edge は白い鳥の輪郭の色（くちばしより先に描く） */
  function song(o) {
    const id = 'b' + ++uid;
    return `<clipPath id="${id}"><path d="${BODY}"/></clipPath>
      ${legs(o.leg)}${o.under || ''}${pa(TAILS[o.tail || 'mid'], o.tailC || o.wing)}
      ${pa(BODY, o.back)}<g clip-path="url(#${id})">${el(66, 74, 27, 27, o.belly)}${o.inside || ''}</g>${o.edge ? `<path d="${BODY}" fill="none" stroke="${o.edge}" stroke-width="1.5"/>` : ''}
      ${pa(WING, o.wing)}${o.bar ? `<path d="M50 57C46 63 40 68 32 71" stroke="${o.bar}" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
      ${pa(o.beakD || 'M79 36L92 41L79 45Z', o.beak || '#4a4a48')}${o.over || ''}${eye(69, 37)}`;
  }

  /* フクロウのなかま。o: { body, face, belly, streak, wing, eye, ear, foot, beak, brow } */
  const owl = (o) => `<path d="M42 88V95M58 88V95M36 96.5H47M53 96.5H64" stroke="${o.foot}" stroke-width="3.6" stroke-linecap="round" fill="none"/>${pa('M36 78L42 97H58L64 78Z', o.wing)}${o.ear ? pa(o.ear[0], o.ear[1]) : ''}
      ${pa('M50 9C73 9 82 28 80 54C79 78 69 91 50 91C31 91 21 78 20 54C18 28 27 9 50 9Z', o.body)}${pa('M29 54C38 48 62 48 71 54C73 74 65 89 50 89C35 89 27 74 29 54Z', o.belly)}<path d="M36 58v8M45 57v8M55 57v8M64 58v8M40 70v7M50 70v8M60 70v7M46 81v5M54 81v5" stroke="${o.streak}" stroke-width="3" stroke-linecap="round"/>${o.bars || ''}
      ${pa('M22 44C12 58 14 78 27 87C34 74 33 56 27 44Z', o.wing)}${pa('M78 44C88 58 86 78 73 87C66 74 67 56 73 44Z', o.wing)}${el(37, 35, 14.5, 15, o.face)}${el(63, 35, 14.5, 15, o.face)}${o.rim || ''}
      <circle cx="37" cy="34" r="8.4" fill="${o.eye}"/><circle cx="63" cy="34" r="8.4" fill="${o.eye}"/>${eye(37, 34, 5)}${eye(63, 34, 5)}${pa('M46 38Q50 35 54 38L50 49Z', o.beak)}`;
  /* 水鳥の共通形 */
  const duck = (o) => `${pa('M22 66L4 58L10 78L30 84Z', o.tail)}${pa('M12 72C18 58 40 58 54 62C72 60 86 66 84 78C82 92 66 97 46 97C26 97 12 90 12 72Z', o.body)}
      ${pa('M60 62C72 60 86 68 84 80C82 92 72 96 60 96C54 84 54 72 60 62Z', o.chest)}${pa('M16 70C28 60 46 62 58 72C48 86 26 86 16 70Z', o.wing)}
      ${pa('M54 68C50 50 54 30 70 28C84 27 88 40 84 50C80 58 80 64 80 72Z', o.head)}${o.over || ''}${pa(o.billD || 'M83 38C90 39 97 42 99 46C95 50 89 50 83 49Z', o.bill)}${eye(76, 40, 3.2)}`;

  /* 2Dのペンギンの共通形。inside は体の上、over はくちばしの上にかく */
  const penguin = (o) => `${pa('M33 82L15 95L40 94Z', o.tail || o.back)}${el(50, 96, 8.5, 3, o.foot)}${el(65, 96, 8.5, 3, o.foot)}
      ${pa('M55 6C67 6 74 15 74 26C74 36 78 44 79 58C80 78 72 95 52 95C34 95 25 82 28 62C30 48 38 42 38 26C38 14 44 6 55 6Z', o.back)}${pa('M71 37C76 45 78 54 78 62C78 82 68 94 55 94C46 88 44 74 48 60C51 48 60 42 71 37Z', '#fdfcf8')}${o.inside || ''}
      ${pa('M45 46C34 54 26 68 24 83C34 81 46 69 51 54Z', o.flip || o.back)}<path d="M50 56C45 68 35 79 25 83" stroke="${o.edge || '#ffffff'}" stroke-width="1.8" fill="none" stroke-linecap="round"/>${pa(o.beakD || 'M73 20C80 21 86 24 88 28C83 31 78 32 73 31Z', o.beak)}${o.over || ''}${eye(65, 23, o.eyeR || 3.4)}`;

  function chick(id) {
    const [a, b] = BIRDS[id].chick;
    return `${legs('#d99a4a', 88)}${pa('M26 72L14 70L20 80Z', a)}
      <path d="M52 30C76 30 84 48 82 66C80 84 68 91 52 91C34 91 22 82 22 66C22 46 32 30 52 30Z" fill="${a}"/>
      <path d="M50 31C46 26 46 22 49 18M54 30C54 25 56 22 60 20" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${el(62, 72, 18, 17, b)}${pa('M46 64C36 62 30 68 27 76C38 82 48 76 49 68Z', 'rgba(38,49,47,.18)')}
      ${pa('M78 50L90 54L78 60Z', '#eda53c')}${eye(68, 50, 4.6)}${el(62, 60, 4, 2.6, 'rgba(235,110,90,.4)')}`;
  }

  // 飛ぶときだけ見える、広げた翼
  const flap = (id) => { const [c, x = 0, y = 0] = BIRDS[id].flap; return `<g transform="translate(${x} ${y})"><path class="flap" d="M60 56C58 32 42 8 12 -2C6 18 14 46 38 62Z" fill="${c}"/></g>`; };

  // フクロウは正面向きなので、体の後ろに左右の翼を広げる
  const half = `<g class="spread">${pa('M32 42C16 28 -10 24 -34 32C-41 35 -40 41 -34 42C-39 46 -36 51 -30 50C-33 55 -28 59 -22 57C-23 62 -17 65 -12 62C-10 67 -4 68 0 65C6 70 22 70 32 66Z', '#725a45')}
    ${pa('M32 42C16 28 -10 24 -34 32C-20 34 2 40 14 52C20 56 28 56 32 54Z', '#957b61')}<path d="M-24 40C-22 45 -20 49 -17 53M-12 41C-9 47 -7 52 -5 58M2 45C5 50 7 55 9 62" stroke="#c9b79c" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
  const spread = (dark, light, line = '#c9b79c') => `${half}<g transform="matrix(-1 0 0 1 100 0)">${half}</g>`.replaceAll('#725a45', dark).replaceAll('#957b61', light).replaceAll('#c9b79c', line);
  const adult = (id, wings) => (!wings ? ART[id]() : BIRDS[id].spread ? spread(...BIRDS[id].spread) + ART[id]() : ART[id]() + flap(id));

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
  const fish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-9 0C-5 -6 4 -6 8 0C4 6 -5 6 -9 0Z', '#7fa9c4')}${pa('M6 0L13 -5V5Z', '#5f8ba8')}<circle cx="-5" cy="-1" r="1.1" fill="${INK}"/></g>`;
  const berry = (c) => (x, y, s = 1) => `<circle cx="${x}" cy="${y}" r="${4.6 * s}" fill="${c}"/><circle cx="${x - 1.4 * s}" cy="${y - 1.4 * s}" r="${1.3 * s}" fill="#fff" fill-opacity=".7"/>`;
  const millet = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(28)">${[[0, -7], [-2.6, -3], [2.6, -3], [-2.8, 1.4], [2.8, 1.4], [0, 5], [0, -1]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.9" fill="#e9bf55" stroke="#c4933a" stroke-width=".7"/>`).join('')}</g>`;
  const bread = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-7 6V-1C-10 -3 -8 -8 -3 -7H3C8 -8 10 -3 7 -1V6Z', '#b9783c')}${pa('M-5 4V-2C-7 -3 -6 -6 -3 -5H3C6 -6 7 -3 5 -2V4Z', '#f3d9a4')}</g>`;
  function feeder(st, area = 0) {
    const [r1, r2] = LIST[area].feeder.roof, food = FOODS[area], sea = food === fish;
    const roof = `${pa('M20 45H25V84H20ZM75 45H80V84H75Z', '#8d6238')}${pa('M50 14L98 44L92 50H8L2 44Z', r1)}${pa('M50 14L98 44H2Z', r2)}
      <path d="M14 44L50 21L86 44M32 44L50 32L68 44" stroke="${r1}" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
    const deco = `<path d="M12 50Q31 66 50 53Q69 66 88 50" stroke="#5b7d3f" stroke-width="2.5" fill="none"/>${food(24, 61)}${food(38, 61)}${food(62, 61)}${food(76, 61)}
      ${el(50, 11, 5, 5, '#f4b92f')}`;
    const pile = st === 1 ? pa('M32 85Q50 74 68 85Z', '#c99a55') : pa('M24 85Q38 71 50 73Q64 69 76 85Z', '#c99a55');
    const nuts = [[42, 79], [56, 80], ...(st > 1 ? [[34, 80], [49, 75], [66, 79]] : [])].map(([x, y]) => food(x, y, sea ? 1 : 0.8)).join('');
    return `<svg viewBox="0 0 100 135" aria-hidden="true">${pa('M45 90H55V134H45Z', '#76502f')}${pa('M45 90H49V134H45Z', '#8d6238')}<path d="M47 108L30 92M53 108L70 92" stroke="#76502f" stroke-width="4" stroke-linecap="round"/>
      ${st > 1 ? roof : ''}${pile}${nuts}${pa('M8 83H92V93H8Z', '#a37542')}${pa('M8 83H92V86H8Z', '#c39456')}${st > 2 ? deco : ''}</svg>`;
  }

  const NUT = '<svg class="nut" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10C5 17 9 21 12 22C15 21 19 17 19 10Z" fill="#c67a35"/><path d="M3 10C3 5 7 3 12 3S21 5 21 10Q12 13 3 10Z" fill="#6f4a2a"/><path d="M12 4V1" stroke="#6f4a2a" stroke-width="2" stroke-linecap="round"/></svg>';

  /* 庭の背景 800×600 */
  const leaf = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const tuft = (x, y) => `<path d="M${x} ${y}q-4 -14 -10 -18M${x} ${y}q0 -16 2 -24M${x} ${y}q5 -12 12 -16" class="tuft"/>`;
  const wrap = (s) => `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true"><g class="stars">${[[90, 50], [190, 120], [290, 40], [390, 90], [500, 50], [610, 130], [720, 60], [440, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>${s}</svg>`;
  const cloud = (x, y, s = 1) => `<g class="cloud" transform="translate(${x} ${y}) scale(${s})"><path d="M10 26a24 24 0 0 1 44-14a30 30 0 0 1 56 8a20 20 0 0 1 4 40H16a18 18 0 0 1-6-34Z"/></g>`;

  /* areas/ の絵をかくときにわたす部品 */
  const ART = Object.fromEntries(Object.entries(BIRDS).map(([id, b]) => [id, () => b.art(KIT)]));
  const KIT = { P: window.Props, ART, INK, CAP, WING, eye, legs, el, pa, song, owl, duck, penguin, acorn, fish, berry, millet, bread, leaf, tuft, wrap, cloud };
  const FOODS = LIST.map((a) => a.feeder.food(KIT)), SCENES = LIST.map((a) => a.scene(KIT));
  const SPOTS = Object.fromEntries(Object.entries(BIRDS).map(([id, b]) => [id, b.at])); // 足もとの位置 (800×600) と大きさ (幅%)

  const NESTS = [[556, 590], [656, 590], [752, 590]];

  const item = (area, id) => LIST[area].yard.items[id].art(KIT); // 庭に置くもの。[viewBox, 絵]

  window.Art = { item, bird, feeder, feederStage, egg, nest, NUT, SCENES, SPOTS, NESTS };
})();
