/* ゆきやま：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'ゆきやま', base: 150,
    eggs: [
      { id: 'yuki', name: 'こなゆきのたまご', cost: 1e9, grow: 1.18, time: 2700, odds: [40, 26, 26, 8], color: '#f2f7fb', spot: '#9db8d6' },
      { id: 'aurora', name: 'オーロラのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#7fd6c2', spot: '#b08be0' },
    ],
    feeder: { at: [54, 84.3], roof: ['#cddbe6', '#f3f8fc'], food: ({ berry }) => berry('#cf3f3a') },
    ground: ['snowB', 'snowF'], water: [],
    zones: ({ between }) => ({
      firUp: (r) => [between(r, 75, 285), 226],
      firLow: (r) => [between(r, 70, 330), 346],
      ridge: (r) => [between(r, 560, 740), 336],
      snowB: (r) => [between(r, 90, 560), between(r, 486, 504)],
      snowF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    }),
    /* 雪の峰と、モミの枝 */
    scene: ({ wrap, cloud, leaf }) => {
      const fir = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" class="bark"/><path d="M0 -130L26 -84H14L38 -46H20L48 -8H-48L-20 -46H-38L-14 -84H-26Z" class="${c}"/><path d="M0 -130L26 -84C12 -92 -8 -90 -26 -84ZM-38 -46C-20 -56 16 -56 38 -46L22 -70H-22ZM-48 -8C-26 -20 22 -20 48 -8L28 -36H-28Z" class="snow1" fill-opacity=".85"/></g>`;
      return wrap(`${cloud(420, 40, 0.9)}<path class="rock2" d="M180 420L360 160L440 262L560 110L800 380V430H180Z"/><path class="snow1" d="M360 160L300 247L340 232L364 262L392 236L424 262L440 262ZM560 110L478 214L520 200L548 236L584 204L624 232L668 232Z"/>
    <path class="snow2" d="M0 400C160 352 340 372 480 396C620 372 720 372 800 388V600H0Z"/>${fir(430, 432, 0.8, 'l1')}${fir(500, 446, 1, 'l2')}${fir(775, 420, 0.8, 'l1')}
    <path class="rock2" d="M500 470C520 420 536 360 556 338C620 328 690 328 744 336C772 380 790 430 800 470Z"/><path class="snow1" d="M540 366C546 346 552 334 566 328C630 318 700 320 746 330C756 344 764 358 770 372C740 356 700 372 660 354C620 372 580 350 540 366Z"/>
    <path class="snow1" d="M0 452C200 430 520 446 800 452V600H0Z"/><path class="snow2" d="M0 536C180 518 420 548 800 528V600H0Z"/>
    <g class="bark"><path d="M0 600C14 420 8 200 14 0H62C60 200 66 440 88 600Z"/><path d="M40 210C120 216 220 220 312 222C318 222 318 232 312 232C220 236 120 240 40 246ZM40 330C140 336 250 340 354 342C360 342 360 352 354 352C250 356 140 360 40 368Z"/></g>
    ${[[170, 236], [262, 233], [330, 230], [140, 358], [230, 355], [320, 352], [372, 350]].map(([x, y]) => `<path d="M${x - 34} ${y - 4}L${x - 40} ${y + 26}L${x - 20} ${y + 10}L${x - 12} ${y + 34}L${x} ${y + 11}L${x + 14} ${y + 30}L${x + 18} ${y - 4}Z" class="l1"/>`).join('')}
    <path class="snow1" d="M66 216C140 218 230 220 316 223C300 228 270 224 250 229C200 224 130 230 66 226ZM66 336C160 338 260 340 358 343C340 349 300 344 270 350C200 344 130 350 66 346Z"/>
    ${leaf(26, 20, 70, 'l1')}${leaf(90, 4, 52, 'l2')}<path class="snow1" d="M-10 -10H150C140 24 110 30 86 18C60 40 20 34 -10 30Z"/>
    <g fill="#fff" fill-opacity=".9">${[[120, 120], [230, 60], [330, 130], [470, 90], [640, 60], [720, 180], [560, 260], [400, 310], [180, 300], [690, 290], [280, 420], [520, 520]].map(([x, y], i) => `<circle class="flake" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}"/>`).join('')}</g>`);
    },
    track: { bpm: 96, grid: 6, key: 70, lead: 'box',
      A: ['13414325', '5-8-a- 9-7-5- 6-8-a- 8-5--- 8-6-4- 7-5-3- 4-6-9- 7-----'],
      A2: ['13414511', '5-8-a- 9-7-5- 6-8-a- c-a-8- a-8-6- 9-7-5- 8----- ......'],
      B: ['63416325', 'a---8- 7---5- 8---6- 5---3- 6-8-a- 9---7- 6-4-6- 5-7-9-'] },
    yard: {
      items: {
        ykNana: { name: 'ナナカマド', note: '雪のなかでも、まっ赤な実', at: [230, 515, 20], art: ({ P }) => P.tree('#a85a3a', '#e9f1f5', (x, y) => [[0, -6], [-6, 1], [6, 1], [0, 5]].map(([a, b]) => P.el(x + a, y + b, 4.6, 4.6, a ? '#d8352f' : '#ee5a48')).join('')) },
        ykKama: { name: 'かまくら', note: '風のこない、雪の部屋', at: [560, 530, 17], art: ({ P }) => P.mound('#f7fbfd', '#c9dce8', '#6d8aa0') },
        ykHai: { name: 'ハイマツ', note: '地をはう松。実がおいしい', at: [110, 592, 17], art: ({ P }) => P.bush('#3c6b4c', '#e6eff3', (x, y) => P.el(x, y, 6, 8, '#8a5f3c') + P.line(`M${x - 4} ${y - 2}h8M${x - 4} ${y + 3}h8`, '#5f3f27', 1.8)) },
        ykKare: { name: '立ち枯れの木', note: '中に虫がいっぱい', at: [345, 598, 6.5], art: ({ P }) => P.post('#8a7464', '#6a574a', P.el(20, 7, 12, 4.5, '#fff') + P.el(20, 48, 5, 8, '#3a2a1e') + P.el(23, 88, 4, 6, '#3a2a1e') + P.line('M30 30L40 16', '#8a7464', 6)) },
        ykDaruma: { name: '雪だるま', note: 'だれが作ったのかな', at: [250, 597, 9], art: ({ P }) => ['0 0 72 96', P.el(36, 70, 31, 27, '#fff') + P.el(28, 74, 20, 21, '#dbe8f0') + P.el(36, 74, 26, 21, '#fff') + P.el(36, 34, 22, 20, '#fff') + P.pa('M20 18L24 2H48L52 18Z', '#c94a44') + P.el(29, 32, 2.6, 3, '#333') + P.el(43, 32, 2.6, 3, '#333') + P.pa('M35 36L52 40L35 42Z', '#ee8a2c') + P.line('M18 51Q36 60 54 51', '#3f7f6a', 7)] },
        ykTsumi: { name: 'つみ石', note: '山をのぼる人の目じるし', at: [700, 338, 9], art: ({ P }) => P.cairn('#8d8981', '#a5a097', '#7a766e') },
      },
      scenes: {
        ykMi: { name: '赤い実のごちそう', items: ['ykNana'], time: ['hiru'], hint: '昼、赤い実のなる木に、赤い鳥が2羽。', text: 'ギンザンマシコとウソが、ならんで実を食べている。めあては実の中のたねで、くちばしのまわりは実だらけ。', cast: { ginzanmashiko: [[186, 430, 'peck'], [200, 430, 'peck']], uso: [[280, 430, 'peck', 1], [268, 430, 'peck', 1]] }, fx: [['petal', 230, 420]] },
        ykBoushi: { name: '雪だるまのぼうし', items: ['ykDaruma'], time: ['asa'], hint: '朝、だれかの作った雪の人形。頭の上に、赤いおでこの小鳥。', text: 'ベニヒワは、寒さに強い北の小鳥。とても寒い夜は、雪にもぐってねむることもある。', cast: { benihiwa: [[250, 504, 'peer'], [330, 592, 'peck', 1], [250, 504, 'sing', 1]] }, fx: [['star', 250, 400]] },
        ykDango: { name: 'もふもふだんご', items: ['ykNana'], time: ['yoru'], hint: '夜、赤い実の木の上の枝。まるいものが2つ、くっついて…', text: 'シマエナガとキクイタダキが、ぴったりよりそっている。羽のあいだに空気をためて、寒さをふせぐ。', cast: { shimaenaga: [[150, 346, 'sleep'], [150, 346, 'sleep']], kikuitadaki: [[212, 346, 'sleep', 1], [212, 346, 'sleep', 1]] }, fx: [['zzz', 190, 260]] },
        ykTane: { name: 'わすれんぼの種まき', items: ['ykHai'], time: ['hiru'], hint: '昼、低い松のそば。星もようの鳥が、せっせとなにかをうめている。', text: 'ホシガラスは、松の種をあちこちにうめてためておく。食べのこした種からは、新しい松が芽を出す。', cast: { hoshigarasu: [[200, 592, 'peck'], [370, 592, 'peck'], [110, 510, 'peck']] }, fx: [] },
        ykIro: { name: '雪色のかくれんぼ', items: ['ykHai'], time: ['asa'], hint: '朝、低い松のかげで、雪がひとかたまり動いた？', text: 'ライチョウは、季節で羽の色をかえる。冬は雪の色、夏は岩の色。じっとしていれば、見つからない。', cast: { raicho: [[180, 594, 'peer'], [180, 594, 'peer', 1], [280, 594, 'peck']] }, fx: [] },
        ykTaiko: { name: '森の太鼓', items: ['ykKare'], time: ['asa'], hint: '朝、かれた木から、コココココ…と音がひびく。', text: 'クマゲラが、くちばしで木をたたいている。虫をさがす音とはべつに、なわばりを知らせる音もある。', cast: { kumagera: [[345, 442, 'peck'], [345, 442, 'splash', 1], [345, 442, 'peck']] }, fx: [['note', 345, 330]] },
        ykIwa: { name: 'てっぺんの歌', items: ['ykTsumi'], time: ['asa'], hint: '朝、山の目じるしの石の上から、すんだ歌声。', text: 'イワヒバリは、高い山の岩場でくらす。人が近くを通っても、あまり気にせず歌っている。', cast: { iwahibari: [[700, 264, 'sing', 1], [610, 338, 'peck'], [700, 264, 'sing', 1]] }, fx: [['note', 690, 190]] },
        ykKaze: { name: '風をまつ王さま', items: ['ykTsumi'], time: ['hiru'], hint: '昼、つんだ石の上で、とても大きな翼がひらく。', text: 'イヌワシは、のぼっていく風をまっている。いい風がふけば、ほとんど羽ばたかずに飛んでいける。', cast: { inuwashi: [[685, 266, 'peer', 1], [685, 266, 'wing', 1]] }, fx: [] },
        ykNiramekko: { name: '雪だるまとにらめっこ', items: ['ykDaruma'], time: ['yoru'], hint: '夜、雪の人形のまえに、もうひとつ白い人形…と思ったら、まばたきした。', text: 'シロフクロウが、雪だるまを見つめている。どちらも動かないので、勝負はなかなかつかない。', cast: { shirofukuro: [[350, 592, 'peer', 1], [350, 592, 'peer', 1]] }, fx: [['star', 300, 460]] },
        ykFukuro: { name: '雪のねぶくろ', items: ['ykKama'], time: ['yoru'], hint: '夜、雪の部屋の入り口で、まるくなっているのは？', text: 'ライチョウは、雪にあなをほってねむる。雪の中は、外よりずっと温かい。', cast: { raicho: [[560, 528, 'sleep', 1], [560, 528, 'sleep', 1]] }, fx: [['zzz', 560, 430]] },
        ykKin: { name: '金のかんむり', items: ['ykHai'], time: ['yu'], hint: '夕方、低い松のえだ先を、とても小さな鳥がちょこちょこと。', text: 'キクイタダキは、日本でいちばん小さい鳥のひとつ。頭の黄色を、菊の花に見たてて名がついた。', cast: { kikuitadaki: [[80, 500, 'peck'], [145, 510, 'peck', 1], [110, 485, 'peer']] }, fx: [['leaf', 110, 470]] },
        ykIriai: { name: '夕ぐれの空中さんぽ', items: ['ykTsumi', 'ykKare'], time: ['yu'], hint: '夕方、つんだ石と、かれた木のあいだ。大きな影と、まっ赤なベレー帽。', text: 'クマゲラが虫をさがすのを、イヌワシが岩の上から見ている。あらそいはなく、日がくれていく。', cast: { inuwashi: [[685, 266, 'peer', 1], [685, 266, 'peer', 1]], kumagera: [[345, 442, 'peck'], [345, 442, 'peer']] }, fx: [] },
        ykAshita: { name: '明日こそ、巣をつくろう', items: ['ykKama', 'ykNana', 'ykHai'], time: ['yoru'], hint: '雪の部屋と、赤い実と、低い松。寒い夜、毎晩おなじ決心をする鳥が来る。', text: 'かんくちょうが、かまくらを見て鳴く。「明日こそ巣をつくろう」。朝になれば、きっとまたわすれている。', cast: { kankucho: [[560, 528, 'glow', 1], [560, 528, 'glow', 1]], shimaenaga: [[200, 346, 'peer'], [200, 346, 'peer']] }, fx: [['star', 560, 420]] },
      },
    },
    birds: {
      shimaenaga: {
        name: 'シマエナガ', r: 2,
        note: '北海道でくらす。冬は羽をふくらませてまんまるになる。',
        zones: ['firUp', 'firLow'], at: [280, 226, 12],
        chick: ['#e9e4e2', '#fff'], flap: ['#5c4d4b'],
        art: ({ legs, pa, INK, el, eye }) => `${legs('#4b4440')}${pa('M28 66L-6 88L0 93L38 80Z', INK)}
      <circle cx="54" cy="57" r="33" fill="#fff"/><circle cx="54" cy="57" r="33" fill="none" stroke="#dfe6ea" stroke-width="1.5"/>
      ${pa('M48 54C36 52 26 60 20 76C36 82 50 76 52 64Z', '#5c4d4b')}${el(38, 63, 7, 4, '#d9a5a0', -35)}
      ${pa('M80 46L87 49L80 53Z', INK)}${eye(72, 46)}`,
        // 3Dの形は models.js にある
        voice: ({ soft, rep }) => ({ call: [['ジュリリ', [[0.24, 0, [3.6, 3.2], soft({ am: 34, fm: [34, 0.5] })]]], ['チーチーチー', rep(3, [0.09, 0.04, [7, 6.7]])], ['ツリリリ', [[0.28, 0, [6.4, 5.4], { fm: [26, 0.6] }]]]],
          song: [['チチチ ジュルリ', [...rep(3, [0.05, 0.04, [6.8, 6.4]]), [0.3, 0, [3.9, 3.1], soft({ am: 30, fm: [30, 0.6] })]]]] }),
      },
      raicho: {
        name: 'ライチョウ', r: 3,
        note: '高い山にすむ。冬は雪にまぎれる真っ白な羽になる。',
        zones: ['ridge', 'snowB', 'snowF'], at: [400, 500, 13.5],
        chick: ['#c9a873', '#f5e8c8'], flap: ['#dce5ec'],
        art: ({ song, INK }) => song({ back: '#fff', belly: '#f1f5f8', wing: '#dce5ec', tail: 'short', tailC: INK, leg: '#e6edf2',
          edge: '#cfdae2', inside: `<path d="M66 37H82" stroke="${INK}" stroke-width="4"/>`, over: `<path d="M61 29C66 24 73 24 77 28" stroke="#e0402f" stroke-width="4.5" fill="none" stroke-linecap="round"/>`, beakD: 'M80 36L89 41L80 44Z' }),
        model({ hex, bird, K, box, paint, ss }) {
          const snow = hex('#fbfbf9');
          return bird({
            balls: [[0, -0.12, 0, 0.6, 0.5, 0.5], [0.38, 0.42, 0, 0.26, 0.25, 0.24], [0.28, 0.16, 0, 0.27, 0.28, 0.26], [-0.46, -0.16, 0, 0.38, 0.28, 0.28]], neck: [0.27, 0.1, 0], k: 0.3, fur: [0.12, 0.06],
            beak: { len: 0.11, r: 0.05, curve: 0.03, c: K }, eye: { a: 58, e: 8, r: 0.043 }, lid: hex('#dcdcd8'), stand: { on: 'rock', y: -0.84, hip: [0.02, -0.5], r: 0.05, toe: 0.95, c: hex('#efeeea'), thigh: 0.04, rock: hex('#dfe6ea') },
            wing: { root: [0.1, -0.06], tip: [-0.82, -0.26], spread: 0.42, flight: [hex('#efefec'), hex('#e6e7e6')], edge: snow, covert: hex('#f4f4f1'), covertEdge: snow }, tail: { root: [-0.68, -0.22], dir: [-1, -0.2], len: 0.44, width: 0.075, c: (a) => (a > 0.3 ? [K, hex('#2b2b2e')] : [snow]) },
            trim: (c) => 1 - 0.6 * c.H * box(c.a, 38, 78, 5) * box(c.e, 24, 38, 3),
            color: (c) => paint(snow, [hex('#dfe5ea'), ss(-0.3, -0.8, c.by) * 0.6], [K, c.H * box(c.a, 10, 56, 5) * box(c.e, -3, 13, 4)], [hex('#d3281f'), c.H * box(c.a, 36, 80, 5) * box(c.e, 25, 39, 3)]),
          });
        },
        voice: ({ raw, rep, soft }) => ({ call: [['グェッ', [[0.16, 0, [0.95, 0.75], raw({ am: 32 })]]], ['クゥクゥ', rep(2, [0.13, 0.08, [0.85, 1.05, 0.8], soft()])]],
          song: [['グァー ガガガガ', [[0.34, 0.06, [0.9, 1.05, 0.8], raw({ am: 27 })], ...rep(5, [0.045, 0.045, [0.95, 0.75], raw()])]]] }),
      },
      inuwashi: {
        name: 'イヌワシ', r: 3,
        note: '翼を広げると約2メートル。山の空の王さま。',
        zones: ['ridge', 'firUp'], at: [700, 336, 18],
        chick: ['#e9e6e1', '#fff'], flap: ['#432e22'],
        art: ({ song, pa }) => song({ back: '#5b4130', belly: '#6d4f39', wing: '#432e22', tail: 'mid', leg: '#e0b13c',
          inside: pa('M36 46C40 30 50 16 64 16C56 30 54 44 44 56Z', '#c8954a') + pa('M46 80h26v14h-26Z', '#7d5d44'), beakD: 'M78 33C88 32 94 38 91 49C88 44 84 45 78 45Z', beak: '#3d3f42',
          over: `${pa('M78 33C82 32 85 33 87 35L85 44L78 45Z', '#e8b93e')}<path d="M60 31L76 34" stroke="#3b281d" stroke-width="3.4" stroke-linecap="round"/>` }),
        model({ hex, bird, onSurface, V, KIND, paint, ss }, { brown = hex('#4a3325'), dark = hex('#2f2119'), gold = hex('#b8813c'), mid = hex('#6b4c33'), nape = hex('#dba95a'), covertEdge = hex('#8a6846'), crest, more = {} } = {}) {
          return bird({
            balls: [[0, -0.08, 0, 0.44, 0.55, 0.44], [0.24, 0.6, 0, 0.29, 0.25, 0.25], [0.1, 0.34, 0, 0.3, 0.3, 0.3], [-0.26, -0.42, 0, 0.3, 0.34, 0.28]], neck: [0.1, 0.32, 0], k: 0.26, fur: [0.1, 0.075], zoom: 0.92, view: [0.06, 0.06], yaw: -0.8,
            beak: { len: 0.2, r: 0.105, hook: 0.13, curve: 0.05, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.4 ? hex('#e0a92e') : hex('#2c2d31')), e: -8 }, eye: { a: 48, e: 9, r: 0.047, iris: hex('#b06a1e') }, lid: hex('#7d6040'),
            stand: { y: -0.94, br: 0.1, hip: [0.02, -0.5], z: 0.17, r: 0.045, toe: 1.6, c: hex('#e0ae38'), thigh: 0.07 },
            wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [dark, hex('#38281e')], edge: hex('#5a4231'), covert: [brown, hex('#5a402d')], covertEdge },
            tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.66, width: 0.1, c: () => [dark, hex('#53402f')] },
            extra(m, { eyes, f, hc }) { // 目の上のひさし
              eyes.forEach((q, i) => { const s = i ? 1 : -1; m.tube([-3, -2, -1, 0, 1, 2, 3].map((k) => { const p = onSurface(f, V.add(q, [k * 0.024, 0.052 - k * 0.006, -s * k * 0.012]), 0.004); return p; }), (t) => 0.026 * Math.sin(Math.PI * (0.08 + t * 0.84)), hex('#5d3f26'), KIND.ring, 1); });
              if (crest) crest(m, hc);
            },
            color: (c) => { const s = Math.sin(c.y * 34 + Math.sin(c.z * 26) * 2) * Math.sin(c.z * 30 + c.x * 12); return paint(brown, [dark, 0.6 * ss(0, 0.6, s)], [mid, ss(-0.5, -0.9, c.by) * 0.5], [gold, ss(-0.25, 0.35, c.t) * ss(75, 115, c.a)], [nape, ss(-0.1, 0.4, c.t) * ss(80, 120, c.a) * 0.6 * ss(0, 0.5, s)], [hex('#80572f'), c.H * ss(20, 45, c.e) * 0.7]); },
            ...more,
          });
        },
        voice: ({ soft, rep, raw }) => ({ call: [['ピョッ', [[0.12, 0, [1.7, 2.4, 1.6], soft()]]], ['カッカッ', rep(2, [0.07, 0.09, [1.5, 1.2], raw({ am: 60 })])]],
          song: [['ピィーョー', [[0.62, 0, [2.1, 2.7, 2.5, 1.6], soft({ fm: [9, 0.05] })]]], ['ピョッ ピョッ ピョー', [...rep(2, [0.12, 0.09, [1.8, 2.5, 1.7], soft()]), [0.4, 0, [2, 2.6, 1.7], soft()]]]] }),
      },
      uso: {
        name: 'ウソ', r: 0,
        note: '「フィー」と口笛のように鳴く。名前も、口笛をさす昔の言葉から。',
        zones: ['firUp', 'firLow', 'snowB'], at: [120, 226, 12],
        chick: ['#a5988c', '#e2d6c8'], flap: ['#2b3036'],
        art: ({ song, INK, pa, el }) => song({ back: '#8b97a3', belly: '#b9b3b8', wing: '#2b3036', bar: '#d9dee2', tail: 'mid', tailC: INK, leg: '#5d4a42',
          inside: pa('M46 30C54 30 62 32 70 40L86 42V8H36Z', INK) + el(66, 50, 15, 9, '#ea7d86') + el(81, 45, 6, 6, INK), beakD: 'M78 34C86 33 91 38 89 45L78 46Z', beak: '#2b2f33' }),
        model({ hex, song, paint, WHITE, ss, K }) {
          const grey = hex('#8a95a0'), rose = hex('#dc6b74');
          return song({
            balls: [[0, -0.06, 0, 0.54, 0.47, 0.46], [0.32, 0.4, 0, 0.34, 0.31, 0.32], [-0.44, -0.15, 0, 0.36, 0.23, 0.23]], fur: [0.1, 0.05],
            beak: { len: 0.12, r: 0.085, sharp: 0.5, hook: 0.03, e: -10 }, stand: { c: hex('#6b5048') }, lid: hex('#3a3c40'), eye: { r: 0.05, e: 10 },
            wing: { flight: [hex('#1d2026'), hex('#262a31')], edge: hex('#3d434c'), covert: hex('#2a2e35'), covertEdge: hex('#4a515b'), bar: 1, barColor: hex('#cfd5da') }, tail: { len: 0.68, c: () => [hex('#1b1e24')] },
            color: (c) => paint(hex('#a9a9ad'), [grey, c.B], [WHITE, ss(-0.45, -0.6, c.x)], [rose, ss(-0.15, 0.1, c.t) * ss(8, -4, c.e) * ss(128, 110, c.a)], [K, c.H * ss(6, 14, c.e + 6 * ss(40, 10, c.a))], [K, ss(0.3, 0.5, c.t) * ss(34, 24, c.a)]),
          });
        },
        voice: () => ({ call: [['フィー', [[0.3, 0, [2.5, 2.35]]]], ['フィ', [[0.14, 0, [2.6, 2.4]]]]],
          song: [['フィー フォー フィー', [[0.26, 0.1, [2.6, 2.5]], [0.26, 0.1, [2.05, 2]], [0.32, 0, [2.6, 2.4]]]]] }),
      },
      hoshigarasu: {
        name: 'ホシガラス', r: 0,
        note: '体の白い点が星のよう。ハイマツの実をあちこちにたくわえる。',
        zones: ['firUp', 'ridge', 'snowB'], at: [230, 226, 14.5],
        chick: ['#7b6152', '#cdbcab'], flap: ['#22262c'],
        art: ({ song, pa, el }) => song({ back: '#5f4434', belly: '#6d5040', wing: '#22262c', tail: 'mid', tailC: '#22262c', leg: '#2b2d30',
          inside: pa('M30 34C46 36 58 28 84 28V8H30Z', '#33241c') + [[52, 46], [62, 48], [70, 54], [58, 56], [48, 58], [66, 64], [74, 66], [56, 68], [64, 76], [72, 78], [54, 80], [44, 74], [44, 50], [78, 58]].map(([x, y]) => el(x, y, 2.2, 3, '#fff')).join(''), beakD: 'M78 34L99 41L78 46Z', beak: '#26282c' }),
        model({ hex, bird, K, WHITE, paint, ss }) {
          const brown = hex('#5c4030'), cap = hex('#2a1d17');
          return bird({
            balls: [[0, -0.08, 0, 0.56, 0.43, 0.42], [0.4, 0.42, 0, 0.31, 0.27, 0.27], [-0.48, -0.16, 0, 0.36, 0.22, 0.22]], k: 0.28, fur: [0.08, 0.045], zoom: 1, view: [0.12, 0.08],
            beak: { len: 0.36, r: 0.065, sharp: 0.7, c: K }, eye: { a: 56, e: 8, r: 0.047 }, lid: hex('#8a7466'), stand: { c: hex('#26282b'), r: 0.028, toe: 1.2 },
            wing: { root: [0.12, 0], tip: [-0.95, -0.22], spread: 0.4, flight: [hex('#1a1d22'), hex('#22262c')], edge: hex('#3a4048'), covert: hex('#2a2524'), covertEdge: hex('#4b4440'), bar: 1, barColor: WHITE }, tail: { root: [-0.62, -0.16], dir: [-1, -0.22], len: 0.66, n: 7, width: 0.075, c: () => [hex('#1b1e23')], tip: { c: WHITE, from: 0.82 } },
            color: (c) => { const u = Math.sin(c.x * 26 + Math.sin(c.y * 13) * 1.2) * Math.sin(c.y * 27 + c.z * 15); return paint(brown, [WHITE, ss(0.42, 0.62, u) * ss(1.1, 0.7, c.t)], [cap, c.H * ss(14, 22, c.e)]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ガァー', [[0.26, 0, [1.5, 1.25], raw({ am: 62 })]]], ['ガッガッ', rep(2, [0.1, 0.08, [1.5, 1.2], raw({ am: 70 })])]],
          song: [['ガーッ ガーッ ガーッ', rep(3, [0.24, 0.1, [1.55, 1.2], raw({ am: 58 })])]] }),
      },
      kikuitadaki: {
        name: 'キクイタダキ', r: 1,
        note: '日本でいちばん小さな鳥のなかま。頭に菊の花びらのような黄色い羽。',
        zones: ['firUp', 'firLow'], at: [100, 346, 9.5],
        chick: ['#a8b07a', '#eeebd6'], flap: ['#4d5238'],
        art: ({ song, el }) => song({ back: '#8f9a5a', belly: '#e6e3cf', wing: '#4d5238', bar: '#f3f0dc', tail: 'short', leg: '#8a6f55',
          inside: el(70, 38, 12, 10, '#dcdcc6') + '<path d="M46 27C54 18 66 15 78 22" stroke="#26312f" stroke-width="10" fill="none"/><path d="M46 26C54 18 66 15 77 21" stroke="#f8cf2d" stroke-width="5.5" fill="none"/>', beakD: 'M80 37L90 41L80 43Z' }),
        model({ hex, song, paint, ss, K, near }) {
          const olive = hex('#8b9454'), pale = hex('#e4e0cd'), yel = hex('#f5c81f');
          return song({
            balls: [[0, -0.05, 0, 0.5, 0.46, 0.45], [0.27, 0.38, 0, 0.38, 0.35, 0.35], [-0.4, -0.14, 0, 0.32, 0.22, 0.22]], fur: [0.12, 0.06], zoom: 1.14,
            beak: { len: 0.13, r: 0.026 }, eye: { a: 52, e: 4, r: 0.06 }, stand: { c: hex('#9a7a5c') }, lid: hex('#c9c7ae'),
            wing: { tip: [-0.82, -0.2], flight: [hex('#3f4330'), hex('#4a4e38')], edge: hex('#a7ae62'), covert: hex('#6d7446'), covertEdge: hex('#98a05c'), bar: 1, barColor: hex('#f3efd8') }, tail: { len: 0.5, c: () => [hex('#4d5238'), hex('#8b9454')] },
            color: (c) => paint(pale, [olive, c.B], [hex('#a3a886'), c.H * ss(80, 130, c.a)], [olive, c.H * ss(18, 28, c.e)], [hex('#ece9d8'), c.H * near((c.a - 54) / 32, (c.e - 3) / 19, 1) * 0.95], [K, c.H * ss(150, 130, c.a) * ss(0.23, 0.2, c.z) * ss(26, 36, c.e)], [yel, c.H * ss(145, 125, c.a) * ss(0.14, 0.11, c.z) * ss(30, 40, c.e)]),
          });
        },
        voice: ({ rep }) => ({ call: [['ツィー', [[0.16, 0, [7.3, 7.6]]]], ['チリリ', rep(3, [0.05, 0.035, [7.5, 7]])]],
          song: [['ツツツィーチリリリ', [...rep(3, [0.05, 0.05, [6.6, 7.2]], [0.09, 0.04, [7.4, 6.8]]), [0.28, 0, [6.4, 7.2], { fm: [18, 0.4] }]]]] }),
      },
      ginzanmashiko: {
        name: 'ギンザンマシコ', r: 2,
        note: '雪の似合う赤い鳥。北国の高い山で、ハイマツの実を食べる。',
        zones: ['firLow', 'ridge', 'snowF'], at: [220, 346, 13],
        chick: ['#c08a6c', '#ecd6c0'], flap: ['#3a3538'],
        art: ({ song, el }) => song({ back: '#cf4350', belly: '#d9606a', wing: '#3a3538', bar: '#f4e8e6', tail: 'mid', tailC: '#3a3538', leg: '#4b3c3a',
          inside: el(52, 86, 20, 12, '#a9a4a8') + '<path d="M62 38H76" stroke="#7d2530" stroke-width="3"/>', beakD: 'M78 33C87 32 92 38 89 47C86 43 83 45 78 45Z', beak: '#3a3a3e' }),
        model({ hex, song, ss, paint, box }) {
          const red = hex('#c23a45'), grey = hex('#a39da0');
          return song({
            balls: [[0, -0.06, 0, 0.57, 0.46, 0.45], [0.35, 0.41, 0, 0.33, 0.3, 0.31], [-0.48, -0.16, 0, 0.38, 0.23, 0.23]], fur: [0.1, 0.055],
            beak: { len: 0.16, r: 0.08, hook: 0.05, sharp: 0.5, c: hex('#3b3a3e') }, stand: { c: hex('#3f3533') }, lid: hex('#9c4a50'), eye: { r: 0.047 },
            wing: { flight: [hex('#29262a'), hex('#322e33')], edge: hex('#8d7f82'), covert: hex('#4a3d42'), covertEdge: hex('#c98a8e'), bar: 2, barColor: hex('#f4e9e8') }, tail: { len: 0.74, c: () => [hex('#2d2a2e'), hex('#7d5257')] },
            color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.x * 26 + Math.sin(c.z * 22) * 2)); return paint(red, [hex('#d9616a'), s * 0.45], [hex('#5d3a40'), c.B * s * 0.6], [grey, ss(-0.35, -0.75, c.by) * ss(0.25, 0, c.x)], [hex('#6d2029'), c.H * box(c.a, 22, 54, 7) * box(c.e, 0, 10, 4) * 0.8]); },
          });
        },
        voice: ({ rep }) => ({ call: [['ピュル', [[0.16, 0, [2.6, 3.4, 2.4]]]], ['ピュイ', [[0.18, 0, [2.2, 3.4]]]]],
          song: [['ピュルピュル ピュイー', [...rep(2, [0.15, 0.05, [2.5, 3.5, 2.4]]), [0.12, 0.04, [3.6, 2.8]], [0.3, 0, [2.5, 3.6, 3.2]]]]] }),
      },
      kumagera: {
        name: 'クマゲラ', r: 2,
        note: '日本でいちばん大きなキツツキ。真っ黒な体に、赤いぼうし。',
        zones: ['firUp', 'firLow'], at: [300, 346, 16],
        chick: ['#4a4d50', '#8d9093'], flap: ['#1a1d20'],
        art: ({ song, pa }) => song({ back: '#24282b', belly: '#2b3033', wing: '#1a1d20', tail: 'mid', tailC: '#1a1d20', leg: '#6f7579',
          inside: pa('M38 30C46 14 72 8 84 32C70 28 54 28 42 36Z', '#d8322b'), over: '<circle cx="69" cy="37" r="5.4" fill="#f5edcf"/>', beakD: 'M78 34L106 41L78 46Z', beak: '#d9d3bf' }),
        model({ hex, bird, paint, ss }) {
          const black = hex('#1c1f22'), red = hex('#cf2a22');
          return bird({
            balls: [[0, -0.08, 0, 0.5, 0.48, 0.41], [0.3, 0.52, 0, 0.32, 0.26, 0.26], [0.15, 0.22, 0, 0.27, 0.3, 0.27], [-0.34, -0.34, 0, 0.32, 0.26, 0.24]], neck: [0.16, 0.26, 0], fur: [0.065, 0.045], zoom: 0.94, view: [0.12, 0.06],
            beak: { len: 0.44, r: 0.068, sharp: 0.7, c: (t) => (t > 0.8 ? hex('#5b5f63') : hex('#dcd5bd')) }, eye: { a: 54, e: 8, r: 0.042, iris: hex('#f3ecc8') }, lid: hex('#45484b'), stand: { y: -0.88, c: hex('#73797d'), r: 0.03, toe: 1.3, hip: [0, -0.48] },
            wing: { root: [0.06, 0.08], tip: [-0.78, -0.62], spread: 0.42, flight: [hex('#131517'), hex('#1b1e20')], edge: hex('#34393c'), covert: black, covertEdge: hex('#383d41') }, tail: { root: [-0.48, -0.46], dir: [-0.75, -0.72], len: 0.7, width: 0.075, c: () => [hex('#141618'), hex('#2b2f32')] },
            color: (c) => paint(black, [hex('#33383b'), ss(0, -0.8, c.by) * 0.4], [red, ss(0.5, 0.7, c.t) * ss(20, 30, c.e + 14 * ss(110, 160, c.a))]),
          });
        },
        voice: ({ soft, rep, raw }) => ({ call: [['キョーン', [[0.42, 0, [2.1, 2.5, 2], soft()]]], ['コロコロ', rep(5, [0.055, 0.045, [1.5, 2], soft()])]],
          song: [['コロコロコロ キョーン', [...rep(7, [0.05, 0.04, [1.5, 2], soft()]), [0.5, 0, [2.2, 2.6, 2], soft()]]], ['ドロロロロロ（ドラミング）', rep(22, [0.022, 0.032, [0.75, 0.4], raw({ v: 1.2 })])]] }),
      },
      shirofukuro: {
        name: 'シロフクロウ', r: 3,
        note: '北極のまわりでくらす、雪のように白いフクロウ。昼間も活動する。',
        zones: ['ridge', 'snowF'], at: [650, 336, 17],
        chick: ['#c9ced3', '#f4f6f8'], flap: ['#e2e9ef', 0, -4], spread: ['#e2e9ef', '#f8fafc', '#a9b4bd'],
        art: ({ ART, INK }) => ['#6e5a47:#dfe6ec', '#957b61:#f8fafc', '#eadfc9:#ffffff', '#85694f:#7d848c', '#725a45:#e2e9ef', '#f3ead9:#ffffff', '#dba53a:#4a4f55'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.fukuro())
          .replaceAll(`r="6" fill="${INK}"`, 'r="6" fill="#f2c230"') + `<circle cx="40" cy="34" r="3.4" fill="${INK}"/><circle cx="60" cy="34" r="3.4" fill="${INK}"/><path d="M50 8C74 8 84 28 82 54C81 78 70 92 50 92C30 92 19 78 18 54C16 28 26 8 50 8Z" fill="none" stroke="#c9d5de" stroke-width="1.6"/><path d="M38 16h4M48 13h4M58 16h4M27 58h4M69 58h4M30 70h4M66 70h4" stroke="#7d848c" stroke-width="2.4" stroke-linecap="round"/>`,
        model({ hex, bird, OWL_EYE, ss, paint, K }) {
          const snow = hex('#fafbfa'), bar = hex('#7b7f86'), T = { c: bar, from: 0.62, to: 0.72 };
          return bird({
            balls: [[0, -0.1, 0, 0.49, 0.58, 0.48], [0.1, 0.52, 0, 0.4, 0.36, 0.41], [-0.24, -0.42, 0, 0.3, 0.32, 0.3]], neck: [0.0, 0.3, 0], fur: [0.12, 0.07], yaw: -1.12, zoom: 0.93, view: [0.02, 0.06],
            beak: { len: 0.09, r: 0.048, hook: 0.07, up: -0.55, sharp: 0.55, c: hex('#2d3034'), e: -12 }, eye: { a: 27, e: 5, r: 0.075, ...OWL_EYE, iris: hex('#f0b91e') }, lid: hex('#dfe2e4'),
            stand: { on: 'rock', y: -0.92, hip: [0.02, -0.55], z: 0.17, r: 0.055, toe: 1.2, c: hex('#f1f2f0'), thigh: 0.05, rock: hex('#e4ecf2') },
            wing: { root: [0.0, 0.12], tip: [-0.5, -0.98], spread: 0.56, zt: 0.24, flight: [snow, hex('#eff1f1')], edge: hex('#dde1e3'), covert: snow, covertEdge: hex('#e2e6e8'), bar: 1, barColor: hex('#b9bec4'), flightTip: T }, tail: { root: [-0.4, -0.52], dir: [-0.85, -0.42], len: 0.5, width: 0.09, c: () => [snow], tip: T },
            color: (c) => { const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.75, 0.92, Math.sin(c.y * 30 + 0.8 * Math.cos(w * 16))) * ss(-0.1, 0.5, Math.sin(w * 16)); return paint(snow, [bar, s * 0.75 * ss(0.5, 0.1, c.t)], [bar, c.H * ss(30, 45, c.e) * ss(0.7, 0.95, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.4)) * 0.7], [K, c.H * ss(0.1, 0.085, c.eye) * 0.8]); },
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['ホウ', [[0.24, 0, [0.4, 0.38], soft({ am: 30 })]]], ['クワッ', [[0.13, 0, [1.2, 0.95], raw({ am: 50 })]]]],
          song: [['ホウ ホウ ホウ', rep(3, [0.28, 0.2, [0.41, 0.37], soft({ am: 26 })])]] }),
      },
      iwahibari: {
        name: 'イワヒバリ', r: 0,
        note: '高い山の岩場でくらす。人をあまりこわがらず、近くまで来ることもある。',
        zones: ['ridge', 'snowB', 'snowF'], at: [300, 500, 12],
        chick: ['#9a8a7c', '#d8c4b0'], flap: ['#6b4a35'],
        art: ({ song, el }) => song({ back: '#8d8a84', belly: '#a8a39b', wing: '#6b4a35', bar: '#f1e9dc', tail: 'mid', tailC: '#4d3a2e', leg: '#a5705c',
          inside: el(56, 76, 26, 17, '#a9583a') + '<path d="M48 68v14M57 66v18M66 68v16M75 70v12" stroke="#d9c9b8" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M66 50h14M68 55h11" stroke="#f3efe6" stroke-width="2" stroke-dasharray="2 2.4"/>', beakD: 'M80 37L92 41L80 44Z', beak: '#e0b23c' }),
        model({ hex, song, K, WHITE, ss, paint, box }) {
          const grey = hex('#8b8983'), rust = hex('#9c4c2f');
          return song({
            beak: { len: 0.16, r: 0.04, c: (t) => (t < 0.45 ? hex('#e2b23a') : K) }, stand: { on: 'rock', y: -0.85, c: hex('#a8705a'), rock: hex('#dfe8ee') }, lid: hex('#a5a39c'),
            wing: { flight: [hex('#4a3527'), hex('#5a4130')], edge: hex('#a06c4a'), covert: hex('#5b4637'), covertEdge: hex('#8a6a50'), bar: 2, barColor: hex('#f1ece2') }, tail: { len: 0.66, c: () => [hex('#4a382c'), hex('#7a5a45')], tip: { c: WHITE, from: 0.9 } },
            color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.z * 36 + c.y * 8)); return paint(grey, [rust, ss(0.1, 0.24, c.z) * box(c.by, -0.9, 0.2, 0.15) * ss(0.38, 0.2, c.x)], [hex('#e2d3c2'), ss(0.14, 0.26, c.z) * box(c.by, -0.9, 0.15, 0.15) * ss(0.34, 0.16, c.x) * s * 0.5], [hex('#5d4635'), c.B * s * ss(0.2, 0, c.x) * 0.8], [WHITE, ss(0, 0.2, c.t) * box(c.e, -44, -20, 6) * ss(70, 50, c.a) * ss(0, 0.5, Math.sin(c.a * 0.7) * Math.sin(c.e * 0.7)) * 0.9]); },
          });
        },
        voice: ({ rep }) => ({ call: [['キョロ', [[0.07, 0.02, [2.8, 3.4]], [0.08, 0, [3.2, 2.6]]]], ['チリッ', [[0.13, 0, [3.9, 3.4], { fm: [28, 0.35] }]]]],
          song: [['キョロチリ キョロリ', [...rep(2, [0.07, 0.02, [2.8, 3.5]], [0.08, 0.03, [3.3, 2.6]], [0.13, 0.04, [4, 3.4], { fm: [28, 0.35] }]), [0.16, 0, [3.4, 2.7]]]]] }),
      },
      benihiwa: {
        name: 'ベニヒワ', r: 1,
        note: 'おでこの赤が目じるし。冬に群れで北の国から渡ってくる、小さな鳥。',
        zones: ['firLow', 'firUp', 'snowF'], at: [260, 346, 10.5],
        chick: ['#b39c86', '#f0e2d4'], flap: ['#6d5a4b'],
        art: ({ song, el, pa, INK }) => song({ back: '#a88f78', belly: '#f7f0ec', wing: '#6d5a4b', bar: '#f3e9dd', tail: 'fork', tailC: '#5c4c40', leg: '#4b4038',
          inside: el(72, 62, 13, 12, '#ee8f98') + pa('M58 22C64 12 80 14 85 30C76 26 66 26 58 30Z', '#d42f3c') + el(80, 47, 5, 5, INK) + '<path d="M44 62l4 8M50 70l4 8M46 78l4 8" stroke="#8a735f" stroke-width="2.6" stroke-linecap="round"/>', beakD: 'M80 37L89 41L80 44Z', beak: '#eec04a' }),
        model({ hex, song, K, ss, paint, box }) {
          const brown = hex('#9a8069'), red = hex('#cc2533'), pink = hex('#e8808c');
          return song({
            balls: [[0, -0.05, 0, 0.51, 0.45, 0.44], [0.3, 0.39, 0, 0.34, 0.31, 0.31], [-0.42, -0.14, 0, 0.35, 0.21, 0.21]], fur: [0.1, 0.05], zoom: 1.1,
            beak: { len: 0.12, r: 0.045, c: (t) => (t > 0.8 ? K : hex('#eabf4c')) }, stand: { c: hex('#3d342e') }, lid: hex('#b59f89'),
            wing: { flight: [hex('#40342b'), hex('#4d3f34')], edge: hex('#b39c84'), covert: hex('#6b5747'), covertEdge: hex('#a58c75'), bar: 2, barColor: hex('#f3e8da') }, tail: { len: 0.62, fork: 0.18, c: () => [hex('#44372d'), hex('#a08a74')] },
            color: (c) => { const s = ss(0.35, 0.8, Math.sin(c.z * 40 + Math.sin(c.x * 7))); return paint(hex('#faf3ee'), [brown, ss(0.24, 0.36, c.z) * s * (1 - c.B) * 0.8], [pink, box(c.t, -0.75, 0.05, 0.15) * ss(0.05, 0.25, c.x)], [brown, c.B], [hex('#5b4a3c'), c.B * s * 0.7], [hex('#b39a83'), c.H * ss(60, 95, c.a)], [red, c.H * ss(16, 24, c.e) * ss(88, 74, c.a)], [hex('#f3e6dc'), ss(-0.35, -0.05, c.t) * ss(62, 44, c.a) * ss(10, 0, c.e)], [pink, box(c.t, -0.75, 0.0, 0.15) * ss(0.05, 0.25, c.x) * 0.8], [K, c.H * ss(26, 16, c.a) * ss(8, 0, c.e) * ss(-38, -28, c.e)]); },
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ジュッジュッ', rep(2, [0.06, 0.06, [3.3, 2.9], raw({ am: 95 })])], ['チュイーン', [[0.3, 0, [3, 3.4, 4.8]]]]],
          song: [['ジュジュジュ チュイーン', [...rep(3, [0.055, 0.04, [3.3, 2.9], raw({ am: 95 })]), [0.32, 0.06, [3, 3.4, 4.8]], [0.26, 0, [3.9, 3.6], { fm: [30, 0.3] }]]]] }),
      },
      kankucho: {
        name: 'かんくちょう', r: 4,
        note: '雪山にすむという伝説の鳥。寒い夜は「明日こそ巣をつくろう」と鳴き、朝には忘れてしまう。',
        zones: ['firUp', 'firLow', 'snowB'], at: [160, 346, 14],
        chick: ['#b9d6f0', '#fff'], flap: ['#5b8fd0'],
        art: ({ song, el, pa }) => song({ back: '#8fbfe8', belly: '#f4fbff', wing: '#5b8fd0', bar: '#fff', tail: 'long', tailC: '#5b8fd0', leg: '#7a88b8',
          under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C10 66 0 58 -10 48" stroke="#b9dcf5"/><path d="M30 74C12 84 0 90 -12 92" stroke="#9a9be0"/></g>',
          inside: el(66, 46, 16, 9, '#f4fbff') + '<path d="M66 62v16M59 66l14 8M73 66l-14 8" stroke="#8fbfe8" stroke-width="2.6" stroke-linecap="round"/>',
          over: `${pa('M54 21L40 4L60 14L58 -4L68 13L76 0L74 20Z', '#d5efff')}<path d="M48 11L57 19M59 3L63 18M74 7L70 19" stroke="#8fbfe8" stroke-width="1.6"/>${pa('M-10 41L-4 48L-10 55L-16 48ZM-12 85L-6 92L-12 99L-18 92Z', '#e9f8ff')}`, beakD: 'M79 36L91 41L79 45Z', beak: '#4c5f94' }),
        model({ hex, song, V, paint, ss, box }) {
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
        voice: () => ({ call: [['ルルッ', [[0.2, 0, [2.6, 2.9], { fm: [22, 0.2] }]]], ['サムイ', [[0.09, 0.03, [2.4, 2.6]], [0.09, 0.03, [2.9, 2.7]], [0.18, 0, [3.2, 2.4]]]]],
          song: [['アス ツクロウ', [[0.12, 0.03, [2.2, 2.5]], [0.14, 0.12, [2.9, 2.6]], [0.1, 0.03, [2.6, 3]], [0.1, 0.03, [3.2, 2.9]], [0.42, 0, [3, 3.3, 2.2], { fm: [10, 0.06] }]]], ['ブルルル ルー', [[0.5, 0.05, [2.4, 2.8], { fm: [20, 0.25] }], [0.35, 0, [2.9, 2.2]]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
