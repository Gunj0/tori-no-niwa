/* 庭に置くものの絵の部品。どれも [viewBox, 絵] を返す。色と飾りを変えて、各場所の yard で使う */
(function () {
  'use strict';
  const el = (x, y, rx, ry, c, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`, pa = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const line = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const petals = (x, y, r, c, mid = '#f8d15a') => [0, 72, 144, 216, 288].map((a) => el(x + r * Math.cos(a / 57.3), y + r * Math.sin(a / 57.3), r, r, c)).join('') + el(x, y, r * 0.76, r * 0.76, mid);
  const ball = (c, light = '#fff') => (x, y) => el(x, y + 2, 8.5, 8, c) + `<circle cx="${x - 3}" cy="${y - 1}" r="2.4" fill="${light}" fill-opacity=".6"/>`;

  /* 実のなる木。枝は左右に張り出し、鳥がとまれる */
  const tree = (c1, c2, fruit, bark = '#6b4a33') => ['0 0 176 190', `<g fill="none" stroke="${bark}" stroke-linecap="round"><path d="M88 188C92 150 84 130 88 84" stroke-width="13"/><path d="M88 120C66 110 40 104 16 104M88 112C112 104 138 104 162 102M88 92C76 70 64 60 54 40M88 92C104 70 116 62 126 38" stroke-width="7"/></g>
    ${[[40, 66, 32], [88, 40, 38], [136, 64, 32], [20, 92, 17], [158, 90, 16]].map(([x, y, r]) => el(x, y, r, r * 0.84, c1)).join('')}${[[56, 56, 20], [106, 30, 22], [128, 74, 18]].map(([x, y, r]) => el(x, y, r, r * 0.8, c2)).join('')}${[[26, 84], [50, 88], [66, 52], [92, 66], [98, 28], [122, 56], [136, 90], [156, 78], [40, 50]].map(([x, y]) => fruit(x, y)).join('')}`];
  const bush = (c1, c2, deco) => ['0 0 152 122', `<path d="M76 120V74M76 104L46 80M76 98L108 78" stroke="#6b4a33" stroke-width="8" stroke-linecap="round" fill="none"/>${[[38, 72, 34], [76, 44, 40], [114, 70, 34], [76, 82, 34]].map(([x, y, r]) => el(x, y, r, r * 0.9, c1)).join('')}${[[50, 40, 9], [100, 40, 9], [30, 86, 8], [122, 86, 8], [76, 66, 9]].map(([x, y, r]) => el(x, y, r * 1.8, r, c2, -20)).join('')}${[[36, 58], [74, 26], [112, 54], [62, 84], [98, 86]].map(([x, y]) => deco(x, y)).join('')}`];
  const bowl = (c1, c2, water = '#8ed0ea') => ['0 0 112 52', `${el(56, 13, 52, 11, c1)}${el(56, 13, 44, 8, water)}${line('M28 13h22M62 16h20', '#ffffffcc', 2.4)}${pa('M4 14C14 30 98 30 108 14C108 34 92 50 56 50C20 50 4 34 4 14Z', c2)}${pa('M4 14C14 30 60 28 70 26C50 34 40 42 36 48C16 44 4 32 4 14Z', c1)}`];
  const log = (c1, c2, end, deco = '') => ['0 0 176 50', `${pa('M14 12H152C166 12 172 22 172 30S166 48 152 48H14Z', c1)}${line('M36 20h42M60 30h60M30 39h40M108 20h34M100 40h44', c2, 3)}${el(15, 30, 13, 18, end)}${el(15, 30, 8, 11, c2)}${el(15, 30, 3.4, 5, c1)}${deco}`];
  const puddle = (c1, c2, water, deco = '') => ['0 0 128 32', `${el(64, 17, 62, 14, c1)}${el(64, 17, 50, 10, c2)}${water ? el(58, 16, 34, 6, water) + line('M40 15h18', '#ffffffb0', 2.4) : ''}${deco}`];
  /* 上が平らな岩。鳥がのれる */
  const rock = (c1, c2, top, deco = '') => ['0 0 160 74', `${pa('M4 72C6 46 22 16 44 10H114C138 14 154 46 156 72Z', c1)}${pa('M4 72C6 46 22 16 44 10C40 36 50 56 46 72Z', c2)}${el(80, 11, 40, 7, top)}${line('M92 28q8 14 2 30M120 34q-4 12 4 24', c2, 3)}${deco}`];
  /* 地面に咲く花。heads: 花の絵をかく関数 */
  const flowers = (stem, head, n = 7) => ['0 0 140 70', Array.from({ length: n }, (_, i) => { const x = 12 + i * 116 / (n - 1), y = 20 + (i * 17) % 22; return line(`M${x} 70Q${x - 3} ${y + 26} ${x} ${y}`, stem, 3.4) + line(`M${x} 64q-9 -4 -12 -13M${x} 60q9 -4 11 -12`, stem, 3) + head(x, y); }).join('')];
  /* 背の高い草。穂の上にも鳥がとまれる */
  const stalks = (c1, c2, head) => ['0 0 90 170', `${[[18, 60, -10], [34, 26, -4], [48, 44, 2], [62, 16, 5], [76, 54, 10]].map(([x, y, d], i) => line(`M${45 + (x - 45) * 0.4} 170Q${x - d} ${y + 70} ${x} ${y}`, i % 2 ? c1 : c2, 4.4) + head(x, y)).join('')}${line('M30 168Q10 130 4 96M56 168Q80 134 88 104M44 168Q34 120 22 96M50 168Q62 126 70 100', c1, 6)}`];
  const post = (c1, c2, deco = '') => ['0 0 40 130', `${pa('M9 8H31V130H9Z', c1)}${pa('M9 8H17V130H9Z', c2)}${el(20, 8, 11, 4.5, c2)}${line('M24 30v20M22 70v26', c2, 2.4)}${deco}`];
  const cairn = (c1, c2, c3) => ['0 0 90 100', `${el(45, 84, 42, 15, c1)}${el(47, 60, 33, 13, c2)}${el(43, 39, 25, 11, c3)}${el(46, 21, 18, 9, c1)}${el(45, 8, 11, 6, c2)}${line('M20 80h18M34 57h14M34 37h10', '#ffffff66', 2.4)}`];
  const pile = (base, piece) => ['0 0 120 62', `${base}${[[22, 50], [42, 52], [62, 51], [82, 52], [100, 50], [32, 36], [52, 37], [72, 36], [90, 37], [44, 23], [62, 22], [78, 24], [60, 10]].map(([x, y], i) => piece(x, y, i)).join('')}`];
  const box = (c1, c2, roof) => ['0 0 80 88', `${pa('M12 26H68V84H12Z', c1)}${pa('M12 26H26V84H12Z', c2)}${line('M12 46H68M12 66H68', c2, 2)}${pa('M40 2L78 24L74 32H6L2 24Z', roof)}${el(42, 48, 10.5, 10.5, '#3a2a1e')}${line('M42 68V72', '#6b4a33', 5)}`];
  /* 土や雪をもり上げた、入り口のある山 */
  const mound = (c1, c2, hole, deco = '') => ['0 0 144 84', `${pa('M2 84C6 34 38 6 72 6S138 34 142 84Z', c1)}${pa('M2 84C6 34 38 6 72 6C44 26 34 54 36 84Z', c2)}${pa('M52 84V66C52 44 98 44 98 66V84Z', hole)}${deco}`];

  /* うろのある切り株。上に鳥がのれる */
  const stump = (c1, c2, top) => ['0 0 90 90', `${pa('M8 90C16 70 14 40 14 12H76C76 40 74 70 82 90Z', c1)}${pa('M8 90C16 70 14 40 14 12H30C30 44 32 70 28 90Z', c2)}${el(45, 12, 31, 8, top)}${el(45, 12, 17, 4, c2)}${el(48, 50, 14, 18, '#33241a')}${line('M68 30v22M66 64l5 18', c2, 3)}`];
  /* 上からつるした輪。鳥は輪の下にとまる */
  const ring = (rope, c, deco = '') => ['0 0 72 124', `${line('M36 0V34', rope, 4)}<circle cx="36" cy="76" r="35" fill="none" stroke="${c}" stroke-width="7"/>${deco}`];
  /* 水にうかぶ葉と花 */
  const lily = (c1, c2, flower) => ['0 0 160 54', [[34, 34, 32], [92, 42, 34], [134, 24, 25], [78, 16, 24]].map(([x, y, r], i) => el(x, y, r, r * 0.32, i % 2 ? c1 : c2) + line(`M${x} ${y}l${r * 0.8} ${-r * 0.12}`, '#ffffff55', 2)).join('') + [[40, 24], [100, 31], [136, 14]].map(([x, y]) => [-40, 40, -18, 18, 0].map((a) => `<ellipse cx="${x}" cy="${y - 6}" rx="5" ry="12" fill="${a ? flower : '#fff'}" fill-opacity="${a ? 1 : 0.55}" transform="rotate(${a} ${x} ${y + 4})"/>`).join('')).join('')];

  window.Props = { stump, ring, lily, el, pa, line, petals, ball, tree, bush, bowl, log, puddle, rock, flowers, stalks, post, cairn, pile, box, mound };
})();
