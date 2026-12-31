/* サバンナのみずべ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'サバンナのみずべ', short: 'サバンナ', base: 3400,
    eggs: [
      { id: 'kusahara', name: 'くさはらのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#ecd08f', spot: '#a8743a' },
      { id: 'hinotori', name: 'ひのとりのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#e2703a', spot: '#ffe08a' },
    ],
    feeder: { at: [56, 95], roof: ['#a8743a', '#d8b06a'], food: ({ millet }) => millet },
    ground: ['savB', 'savF', 'shoal'], water: ['pool'],
    zones: ({ between }) => ({
      acaUp: (r) => { const x = between(r, 490, 690); return [x, 238 - (700 - x) * 0.05]; },
      acaLow: (r) => { const x = between(r, 610, 700); return [x, 348 - (700 - x) * 0.04]; },
      ant: (r) => [between(r, 118, 150), 362],
      savB: (r) => [between(r, 80, 230), between(r, 462, 474)],
      shoal: (r) => [between(r, 300, 560), between(r, 440, 450)],
      pool: (r) => [between(r, 300, 520), between(r, 500, 512)],
      savF: (r) => [between(r, 80, 480), between(r, 574, 588)],
    }),
    /* 草原の水場。遠くに雪をのせた山、左にアリ塚、右にアカシアの木 */
    scene: ({ wrap, cloud, tuft, leaf }) => {
      const flat = (x, y, w, c) => `<path class="${c}" d="M${x - w} ${y}C${x - w * 0.9} ${y - w * 0.34} ${x - w * 0.4} ${y - w * 0.42} ${x} ${y - w * 0.4}C${x + w * 0.5} ${y - w * 0.44} ${x + w * 0.95} ${y - w * 0.3} ${x + w} ${y}C${x + w * 0.5} ${y + w * 0.12} ${x - w * 0.5} ${y + w * 0.12} ${x - w} ${y}Z"/>`;
      const far = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="bark" d="M-4 0L-2 -40L-20 -62L-14 -64L0 -48L16 -66L22 -63L4 -40L5 0Z"/>${flat(0, -60, 52, 'hill2')}</g>`;
      return wrap(`<circle class="sun" cx="500" cy="120" r="40"/>${cloud(90, 90)}${cloud(400, 70, 0.6)}<path class="hill1" d="M60 376C170 340 230 262 280 226Q300 214 330 224Q350 214 372 228C420 266 480 344 600 376Z"/><path fill="var(--snow1)" fill-opacity=".9" d="M258 246L280 226Q300 214 330 224Q350 214 372 228L394 248L376 244L360 256L342 242L322 258L304 242L286 254L276 242Z"/>
    <path class="hill2" d="M0 372C160 356 320 370 460 366C600 360 700 368 800 360V600H0Z"/>${far(250, 384, 0.8)}${far(440, 380, 0.6)}${far(520, 386, 0.95)}
    <path class="ground" d="M0 400C200 386 560 390 800 398V600H0Z"/>
    <path class="sandy" d="M206 482C214 440 300 424 420 424C560 424 660 444 664 482C664 528 560 552 420 552C290 552 206 526 206 482Z"/><path class="pond" d="M236 484C246 452 320 440 420 440C540 440 632 454 634 484C632 516 540 536 420 536C310 536 238 516 236 484Z"/><path class="ripple" d="M300 470h60M470 462h70M260 494h40M540 496h60M380 524h70M420 478h40"/>
    <path class="rock2" d="M560 462Q572 442 596 446Q620 448 622 468Z"/><path class="rock1" d="M262 520Q274 502 298 506Q314 510 316 526Z"/>
    <path class="rock1" d="M66 474C74 440 92 430 94 400C96 376 106 362 118 360H152C164 364 166 386 172 404C178 432 196 446 204 474Z"/><path class="rock2" d="M66 474C74 440 92 430 94 400C96 384 100 372 108 366C112 400 104 440 108 474Z"/><path class="crack" d="M126 384q6 12 0 24M150 400q-6 14 2 26M134 430q8 8 4 24M168 436q-4 8 2 18"/>
    <g class="bark"><path d="M700 520C730 440 722 350 730 200H764C762 330 770 440 800 520Z"/><path d="M744 260C680 238 590 232 480 224C474 224 474 233 480 234C590 246 680 258 744 292Z"/><path d="M738 370C700 352 650 344 598 341C592 341 592 350 598 351C650 358 700 370 738 396Z"/><path d="M738 220L660 130L668 126L752 196L790 110L798 114L764 220Z"/></g>
    ${flat(700, 120, 190, 'l1')}${flat(620, 74, 120, 'l2')}${flat(770, 66, 130, 'l1')}${leaf(478, 226, 14, 'l1')}${leaf(494, 216, 10, 'l2')}${leaf(596, 344, 12, 'l2')}${flat(700, 168, 70, 'l2')}
    ${[[24, 430], [40, 520], [230, 420], [590, 412], [672, 430], [700, 536], [180, 520], [500, 580], [330, 598], [110, 598], [770, 548]].map(([x, y]) => tuft(x, y)).join('')}<g class="tuft">${[[16, 580], [200, 556], [420, 566], [660, 540], [784, 470]].map(([x, y]) => `<path d="M${x} ${y}q-4 -30 -14 -44M${x} ${y}q2 -34 0 -54M${x} ${y}q6 -28 18 -40M${x} ${y}q0 -20 -24 -26"/>`).join('')}</g>`);
    },
    track: { bpm: 108, grid: 6, key: 67, lead: 'pluck',
      A: ['14151451', '5.55.8 6-5--- 4.44.6 5-3--- 5.55.8 a-8--- 9.8.6. 5-----'],
      A2: ['14151451', '5.55.8 6-5--- 4.44.6 5-3--- 5.8.a. b-a--- 9.7.9. 8-----'],
      B: ['64156455', 'a-a.8. 6---8- a-c.a. 9---7- a-a.8. 6---4- 5.7.9. 9-----'] },
    yard: {
      water: ['pool', 290, 490, 530, 540],
      items: {
        svDoro: { name: 'どろの丘', note: '水から顔を出した、小さな丘', at: [340, 468, 11], art: ({ P }) => P.mound('#a5835c', '#876845', '#a5835c', P.line('M54 40q18 6 36 0M46 58q26 8 54 0', '#bd9c74', 4)) },
        svSuiren: { name: 'アフリカのスイレン', note: '青むらさきの、水の花', at: [345, 528, 15], art: ({ P }) => P.lily('#5b9a58', '#48854d', '#8f86e0') },
        svSuna: { name: 'かわいた砂地', note: '砂あびにぴったり', at: [320, 600, 18], art: ({ P }) => P.puddle('#d9b97f', '#e9d09c', null, P.line('M36 14q14 5 28 0M60 21q14 4 30 0', '#c39f63', 2.4)) },
        svKi: { name: 'たおれたアカシア', note: '虫もトカゲもすんでいる', at: [130, 598, 19], art: ({ P }) => P.log('#9a7d5c', '#7a6044', '#c7a77e', P.line('M110 12L134 -12M130 -8L150 -12', '#9a7d5c', 6)) },
        svKusa: { name: '金色の草むら', note: '風がふくと、波のよう', at: [240, 520, 11], art: ({ P }) => P.stalks('#c9a94f', '#b3933e', (x, y) => P.line(`M${x} ${y}l3 22M${x + 3} ${y + 4}l-1 18M${x - 3} ${y + 5}l5 17`, '#ecd38a', 5)) },
        svIwa: { name: '見はり岩', note: '遠くまで見わたせる', at: [600, 522, 17], art: ({ P }) => P.rock('#b08d68', '#8f6f4f', '#c9a884') },
      },
      scenes: {
        svTou: { name: 'どろの塔づくり', items: ['svDoro'], time: ['asa'], hint: '朝、水の中のどろをくわえて、桃色の鳥がつみあげている。', text: 'フラミンゴは、どろをつみあげた塔の上に、卵を1つ産む。高くしておけば、水がふえても安心。', cast: { flamingo: [[250, 468, 'peck'], [430, 468, 'peck', 1], [255, 468, 'peck']] }, fx: [] },
        svAmi: { name: '大きなすくいあみ', items: ['svSuiren'], time: ['asa'], hint: '朝、水の花のあいだで、大きな袋がざぶん。', text: 'モモイロペリカンは、のどの袋で水ごと魚をすくう。なかまと列になって、魚を追いこむこともある。', cast: { pelikan: [[330, 516, 'splash'], [430, 516, 'peck', 1], [360, 516, 'peer']] }, fx: [['drop', 380, 490]] },
        svSouji: { name: 'おそうじ屋のひと休み', items: ['svKi'], time: ['hiru'], hint: '昼、たおれた木の上で、赤いくちばしの小鳥がお客さんをまっている。', text: 'アカハシウシツツキは、大きな動物の背中にのって、ダニを食べる。きょうのお客は、まだ来ない。', cast: { ushitsutsuki: [[95, 567, 'peck'], [165, 567, 'peck', 1], [130, 567, 'peer']] }, fx: [] },
        svAkuro: { name: '空のアクロバット', items: ['svIwa'], time: ['asa'], hint: '朝、岩から飛びたった虹色の鳥が、空でくるり。', text: 'ライラックニシブッポウソウは、体を左右にかたむけながら飛んで、めすの気をひく。', cast: { rairakku: [[600, 466, 'peer', 1], [560, 290, 'wing', 1], [420, 230, 'wing', 1], [600, 466, 'peer', 1]] }, fx: [] },
        svHashiri: { name: '世界一のかけっこ', items: ['svKusa'], time: ['hiru'], hint: '昼、金色の草をゆらして、長い足がかけぬける。', text: 'ダチョウは、時速70キロほどで走る。世界でいちばん大きくて、いちばん足の速い鳥。', cast: { dachou: [[120, 590, 'peer'], [370, 590, 'peer', 1], [130, 590, 'peer'], [360, 590, 'peck']] }, fx: [] },
        svDansu: { name: '金のかんむりダンス', items: ['svKusa'], time: ['asa'], hint: '朝、金色の草とおなじ色のかんむりが、ぴょんぴょんはねる。', text: 'カンムリヅルは、おじぎをして、翼を広げて、とびはねる。大きな群れで、いっせいにおどることもある。', cast: { kanmurizuru: [[170, 590, 'peck'], [170, 590, 'wing'], [300, 590, 'wing', 1]] }, fx: [['leaf', 240, 450]] },
        svKeri: { name: 'けりの名人', items: ['svKi'], time: ['yu'], hint: '夕方、たおれた木のそばで、まつげの長い鳥が足をふみならす。', text: 'ヘビクイワシは、長い足のけりで、ヘビをしとめる。1日に何キロも、草原を歩きまわる。', cast: { hebikuiwashi: [[280, 590, 'splash', 1], [280, 590, 'peck', 1], [280, 590, 'peer', 1]] }, fx: [] },
        svUgokanai: { name: '動かない鳥', items: ['svSuiren'], time: ['hiru'], hint: '昼、水の花のうしろ。きのうから、ずっとそこにいる気がする鳥。', text: 'ハシビロコウは、魚が来るまで何時間でもじっとしている。動くのは、ほんの一瞬。', cast: { hashibirokou: [[330, 448, 'still'], [330, 448, 'still'], [330, 448, 'peck']] }, fx: [] },
        svSunaabi: { name: '水玉の砂あび', items: ['svSuna'], time: ['asa'], hint: '朝、かわいた砂から、白い水玉もようがもこもこ。', text: 'ホロホロチョウが、砂をあびて羽をきれいにしている。水玉もようは、砂まみれでも消えない。', cast: { horohorochou: [[320, 592, 'splash'], [320, 592, 'splash', 1], [210, 592, 'peer']] }, fx: [] },
        svNemuri: { name: '木の上の夜', items: ['svKusa'], time: ['yoru'], hint: '夜、草むらがざわざわするころ。地面の鳥も、枝の上へ。', text: 'ホロホロチョウは、昼は地面を歩くけれど、夜は木にのぼってねむる。となりにはアカハシウシツツキ。', cast: { horohorochou: [[570, 235, 'sleep'], [570, 235, 'sleep']], ushitsutsuki: [[665, 238, 'sleep', 1], [665, 238, 'sleep', 1]] }, fx: [['zzz', 610, 180]] },
        svYuyake: { name: '桃色のひみつ', items: ['svSuiren', 'svDoro'], time: ['yu'], hint: '夕方、水の花とどろの丘。桃色の鳥が2種、夕やけにとけていく。', text: 'フラミンゴの桃色は、食べものの色がうつったもの。モモイロペリカンも、夕日でいっそう桃色に。', cast: { flamingo: [[250, 468, 'peck'], [250, 468, 'peer']], pelikan: [[430, 516, 'peer', 1], [380, 516, 'splash', 1]] }, fx: [['star', 340, 380]] },
        svGake: { name: '赤い羽の夕やけ', items: ['svIwa'], time: ['yu'], hint: '夕方、見はらしのいい岩の上。夕やけよりも赤い鳥が、虫をまっている。', text: 'ミナミベニハチクイは、とんでいる虫を空中でつかまえる。ハチは、枝にこすりつけて針をぬいてから食べる。', cast: { hachikui: [[600, 466, 'peer', 1], [470, 300, 'wing', 1], [600, 466, 'peck', 1]] }, fx: [] },
        svKirakira: { name: '日なたの宝石', items: ['svSuna'], time: ['hiru'], hint: '昼、かわいた砂の上で、青い羽がきらり。', text: 'ツキノワテリムクの青は、羽のつくりが光をはねかえしてできる色。むねの白い帯が、月の輪のよう。', cast: { terimuku: [[290, 592, 'peck'], [400, 590, 'peer', 1], [290, 592, 'sing']] }, fx: [['star', 320, 540]] },
        svSanpo: { name: 'まつげの長いおさんぽ', items: ['svKusa'], time: ['yu'], hint: '夕方、金色の草のそばを、赤いのどの大きな黒い鳥が歩いていく。', text: 'ミナミジサイチョウは、家族でならんで草原を歩く。低くひびく声は、ライオンとまちがえられるほど。', cast: { jisaichou: [[130, 590, 'peer'], [380, 590, 'peck'], [130, 590, 'sing']] }, fx: [] },
        svBennu: { name: 'はじまりの丘', items: ['svDoro', 'svIwa', 'svSuna'], time: ['asa'], hint: '水から出た丘と、岩と、砂。世界のはじめの朝のような景色に、太陽の鳥が来る。', text: 'ベンヌは、世界のはじめに、水からあらわれた丘へまいおりたという。古代エジプトの、太陽の鳥。', cast: { bennu: [[340, 424, 'glow'], [340, 424, 'glow']], horohorochou: [[130, 590, 'peer'], [130, 590, 'peer']] }, fx: [['star', 340, 300]] },
      },
    },
    birds: {
      horohorochou: {
        name: 'ホロホロチョウ', r: 0,
        note: '白い水玉もようの鳥。群れで地面を歩き、あぶないものを見つけると大声で鳴きあう。',
        zones: ['savB', 'savF'], at: [150, 584, 16],
        chick: ['#a98a62', '#e6d2ac'], flap: ['#3b4250'],
        art: ({ el, pa, eye }) => `<path d="M42 80V94M55 80V94M36 96H48M49 96H62" stroke="#4d4a48" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      ${pa('M8 70C-2 76 -4 84 -2 90C10 90 20 84 26 76Z', '#333a47')}${pa('M4 66C6 44 30 34 50 40C66 44 76 54 72 68C66 84 46 88 30 86C14 84 4 78 4 66Z', '#3f4654')}${pa('M56 48C66 44 68 34 69 24L79 26C80 40 80 54 70 64Z', '#4c5a78')}
      ${[[16, 62], [26, 54], [36, 48], [48, 47], [20, 74], [30, 66], [40, 60], [52, 58], [62, 56], [34, 78], [44, 72], [56, 70], [66, 66], [48, 82], [60, 78], [8, 80], [12, 70]].map(([x, y]) => el(x, y, 1.9, 1.9, '#fff')).join('')}
      <path d="M24 72C36 82 52 80 62 70" stroke="#2c323e" stroke-width="2.4" fill="none"/>${el(76, 22, 9.5, 8.6, '#7fb8d8')}${pa('M68 16C66 6 72 2 75 -2C78 4 82 8 82 16Z', '#b5773c')}${pa('M84 20L95 25L83 28Z', '#c9a45a')}${pa('M80 28C84 30 85 35 82 38C78 36 77 32 80 28Z', '#d8332c')}${eye(78, 21, 2.7)}`,
        model({ hex, bird, V, KIND, WHITE, paint, ss }) {
          const slate = hex('#2f3642'), sky = hex('#6fb0d4'), red = hex('#cf2a22');
          const dots = (a, b) => ss(0.66, 0.8, Math.sin(a * 34) * Math.sin(b * 34));
          return bird({
            balls: [[-0.04, -0.08, 0, 0.62, 0.48, 0.46], [0.5, 0.62, 0, 0.17, 0.15, 0.14], [0.44, 0.38, 0, 0.13, 0.24, 0.13], [0.34, 0.12, 0, 0.24, 0.26, 0.24], [-0.52, -0.2, 0, 0.34, 0.28, 0.28]], neck: [0.4, 0.2, 0], k: 0.2, fur: [0.05, 0.016], cell: 0.03, zoom: 0.9, view: [-0.02, 0.08],
            beak: { len: 0.17, r: 0.052, hook: 0.03, curve: 0.02, c: hex('#c9a052') }, eye: { a: 60, e: 8, r: 0.036, iris: hex('#5a3018') }, lid: sky, stand: { on: 'rock', y: -0.92, hip: [0, -0.46], r: 0.032, toe: 1.35, c: hex('#4a4644'), rock: hex('#c0a468') },
            wing: { root: [0.14, 0.04], tip: [-0.74, -0.3], spread: 0.46, flight: [slate, hex('#39414f')], edge: hex('#aab0ba'), covert: slate, covertEdge: hex('#59616f') }, tail: { root: [-0.66, -0.22], dir: [-0.85, -0.55], len: 0.4, width: 0.09, c: () => [slate, hex('#59616f')] },
            extra(m, { hc, f }) { // 頭のかたいコブと、ほおの赤い肉。体の白い水玉
              m.tube([0, 1, 2, 3, 4, 5, 6].map((i) => { const t = i / 6; return V.add(hc, [0.0 - 0.09 * t, 0.1 + 0.22 * t, 0]); }), (t) => 0.06 * (1 - t) ** 0.7 + 0.004, hex('#a8692f'), KIND.beak, 1, 12);
              for (const s of [-1, 1]) m.tube([0, 1, 2, 3, 4, 5].map((i) => V.add(hc, [0.11 + 0.01 * i, -0.08 - 0.032 * i, s * (0.07 + 0.008 * i)])), (t) => 0.036 * Math.sin(Math.PI * (0.15 + 0.82 * t)) + 0.002, red, KIND.ring, 1, 8);
            },
            color: (c) => { const w = Math.atan2(c.p[2], c.y + 0.6), k = 1 - ss(0.1, 0.3, c.t); return paint(slate, [WHITE, dots(c.x, w * 0.75) * k], [hex('#4a5c86'), ss(0.12, 0.35, c.t)], [sky, ss(0.55, 0.75, c.t)], [hex('#e8eef0'), ss(0.6, 0.8, c.t) * ss(75, 100, c.a) * ss(10, -10, c.e) * 0.7]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['ケッ', [[0.07, 0, [1.7, 1.2], raw({ am: 60 })]]], ['ホロッ', [[0.07, 0.03, [1.1, 1.4], reed()], [0.1, 0, [1.4, 1.9], reed()]]]],
          song: [['ケケケケ ホロッホロッ', [...rep(6, [0.06, 0.05, [1.8, 1.3], raw({ am: 60 })]), ...rep(2, [0.07, 0.03, [1.1, 1.4], reed()], [0.14, 0.1, [1.4, 2.1], reed()])]]] }),
      },
      ushitsutsuki: {
        name: 'アカハシウシツツキ', r: 0,
        note: 'キリンやサイの体にとまり、ダニや虫を食べてくらす。赤いくちばしと、目のまわりの黄色い輪が目じるし。',
        zones: ['acaUp', 'acaLow', 'ant'], at: [650, 236, 12],
        chick: ['#8f7d6c', '#e4d3b8'], flap: ['#5c4a3c'],
        art: ({ song, el }) => song({ back: '#7f6855', belly: '#ecd9b4', wing: '#5f4c3e', bar: '#8d7460', tail: 'mid', tailC: '#5f4c3e', leg: '#4a4644', inside: el(64, 34, 30, 22, '#7f6855') + el(58, 58, 20, 8, '#a08a72'),
          over: '<circle cx="69" cy="37" r="7" fill="#f7cf2e"/><circle cx="69" cy="37" r="4.6" fill="#c9302a"/>', beakD: 'M78 33L97 37C99 40 97 43 94 44L78 47Z', beak: '#e0362c' }),
        model({ hex, song, paint, ss }) {
          const brown = hex('#6b5442'), buff = hex('#e6cfa4');
          return song({
            beak: { len: 0.24, r: 0.07, sharp: 0.45, hook: 0.02, c: hex('#d92c22') }, eye: { iris: hex('#c92a20'), ring: hex('#f5c81e') }, stand: { c: hex('#45413f'), r: 0.024, toe: 1.3 }, lid: hex('#f0c42a'),
            wing: { flight: [hex('#493a2f'), hex('#544337')], edge: hex('#8b725c'), covert: brown, covertEdge: hex('#8b725c') }, tail: { len: 0.74, width: 0.05, c: () => [hex('#493a2f'), hex('#6b5442')] },
            color: (c) => paint(buff, [brown, Math.max(c.B, c.H)], [hex('#8d745e'), ss(-0.05, 0.2, c.t) * ss(0.7, 0.3, c.t) * 0.7], [hex('#7d6551'), c.H * ss(0.3, 0.8, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.3)) * 0.5]),
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ツィッ', [[0.09, 0, [4.4, 5.6, 4]]]], ['シャーッ', [[0.24, 0, [4.2, 3.6], raw({ am: 110, v: 0.6 })]]]],
          song: [['ツィッツィッ シャーッ', [...rep(3, [0.09, 0.06, [4.2, 5.8, 4]]), [0.3, 0.05, [4.3, 3.5], raw({ am: 110, v: 0.6 })], [0.12, 0, [4, 5.4]]]]] }),
      },
      flamingo: {
        name: 'フラミンゴ', r: 1,
        note: 'ピンク色は、食べものの藻やエビの色。くちばしをさかさにして水につけ、こしとって食べる。',
        zones: ['shoal', 'savB'], at: [340, 446, 20],
        chick: ['#c9c4c2', '#f4f1ef'], flap: ['#f0708a', -8, 0],
        art: ({ pa, eye }) => `<path d="M44 66V96M53 66L62 78L52 86M42 97H51" stroke="#ee6f86" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${pa('M18 54L6 66L14 70L32 66Z', '#f58ea2')}${pa('M16 56C20 40 44 36 60 44C70 50 68 64 54 69C36 76 16 72 16 56Z', '#f9a9b6')}
      <path d="M60 54C78 48 72 34 64 26C56 16 58 4 68 2" stroke="#f9a9b6" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="71" cy="4" r="7.6" fill="#f9a9b6"/>
      ${pa('M76 -1C86 -1 92 4 92 12L88 22C84 18 83 12 76 10Z', '#fbe3e2')}${pa('M91 8L92 12L88 23C85 19 85 15 84 13Z', '#26262a')}${pa('M52 52C40 48 24 56 14 70C32 76 48 70 56 60Z', '#f27a92')}${pa('M22 66C18 68 15 70 14 72C24 74 34 72 42 68Z', '#2b2a30')}<path d="M48 56C40 56 32 60 26 65" stroke="#fbc4cd" stroke-width="2.2" fill="none"/>${eye(73, 2.5, 2.2)}`,
        model({ hex, bird, paint, ss, K }) {
          const N = 13, pts = Array.from({ length: N }, (_, i) => { const t = i / (N - 1); return [0.4 + 0.2 * Math.sin(t * 5.4) * (1 - 0.25 * t), 0.12 + 1.04 * t]; }), pink = hex('#f08a9c'), pale = hex('#f7bcc4'), deep = hex('#e2506c');
          return bird({
            balls: [[-0.02, 0.0, 0, 0.44, 0.28, 0.27], [0.38, 1.22, 0, 0.145, 0.11, 0.1], [-0.34, -0.02, 0, 0.26, 0.2, 0.2], ...pts.map(([x, y], i) => { const r = 0.13 - 0.06 * Math.min(1, i / (N - 1) * 2.6); return [x, y, 0, r, 0.09, r]; })], neck: [0.4, 0.2, 0], k: 0.09, fur: [0.06, 0.02], cell: 0.03, zoom: 0.74, view: [-0.02, -0.02], yaw: -0.62, lid: pale,
            beak: { len: 0.27, r: 0.066, curve: 0.13, hook: 0.08, sharp: 0.42, wide: 0.8, e: -10, c: (t) => (t > 0.58 ? K : t > 0.5 ? hex('#8a4a52') : hex('#f7dcda')) }, eye: { a: 58, e: 8, r: 0.024, iris: hex('#f0d85a') }, stand: { on: 'rock', y: -1.36, hip: [-0.02, -0.14], z: 0.085, x: 0.02, r: 0.02, toe: 1.05, c: hex('#ea6880'), thigh: 0.02, rock: hex('#c9ab72') },
            wing: { root: [0.16, 0.06], tip: [-0.74, -0.08], spread: 0.36, flight: [hex('#26252a'), hex('#313036')], edge: hex('#4a464e'), inner: hex('#ec6e86'), innerEdge: pale, covert: [hex('#ee7a90'), pink], covertEdge: pale, bar: 2, barColor: deep },
            tail: { root: [-0.48, -0.04], dir: [-1, -0.4], len: 0.28, width: 0.07, n: 5, c: () => [pink, pale] },
            color: (c) => paint(pink, [pale, ss(0.1, -0.7, c.by) * 0.6], [pale, ss(0.2, 0.8, Math.sin(c.x * 30 + Math.sin(c.z * 24))) * 0.35], [hex('#f4a0ae'), ss(0.1, 0.9, c.t) * 0.6]),
          });
        },
        voice: ({ reed, raw, rep }) => ({ call: [['ガァ', [[0.18, 0, [0.7, 0.9, 0.6], raw({ am: 44 })]]], ['グェグェ', rep(2, [0.12, 0.06, [0.8, 0.95, 0.7], reed({ am: 36 })])]],
          song: [['グァ グァグァ グワァ', [...rep(3, [0.13, 0.07, [0.75, 0.95, 0.65], raw({ am: 44 })]), [0.35, 0, [0.7, 1, 0.65], reed({ am: 36 })]]]] }),
      },
      pelikan: {
        name: 'モモイロペリカン', r: 1,
        note: '大きなのどのふくろを網のように使い、仲間と輪になって魚を追いこむ。子育てのころ、体がほんのり桃色になる。',
        zones: ['pool', 'shoal'], at: [430, 506, 22],
        chick: ['#8d7f78', '#cbbdb4'], flap: ['#f3c9c6', -6, 6],
        art: ({ pa, el, eye }) => `<path d="M40 86V94M54 86V94M34 96.5H48M48 96.5H62" stroke="#f0a04a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
      ${pa('M10 66L-4 72L4 80L20 80Z', '#fbe3df')}${pa('M8 68C10 48 34 42 52 48C68 54 72 66 66 76C56 90 34 92 22 88C12 84 7 78 8 68Z', '#fcefeb')}
      <path d="M58 60C74 54 66 38 62 28C60 20 64 14 70 14" stroke="#fcefeb" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M62 9C54 10 48 16 46 24" stroke="#f6d3cc" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="70" cy="15" r="9.6" fill="#fcefeb"/>
      ${pa('M76 18C86 22 108 30 122 34C115 42 100 47 87 39C79 34 75 28 73 22Z', '#f7c24a')}${pa('M76 10L122 31C125 33 124 37 121 37L75 22Z', '#8fb0c4')}${pa('M76 15L121 34L75 22Z', '#f0a0a4')}${pa('M116 28L122 31C126 34 125 39 121 40L118 36Z', '#e2603c')}
      ${pa('M54 58C40 52 20 60 8 76C26 88 48 82 58 68Z', '#f7d9d4')}${pa('M16 72C12 74 9 76 8 78C20 85 34 84 44 79Z', '#34343a')}<path d="M48 62C38 62 30 66 22 72" stroke="#fff" stroke-width="2.4" fill="none"/>${el(72, 13, 5.4, 4.6, '#f2a27c')}${eye(72, 13, 2.4)}`,
        model({ hex, duck, V, KIND, K, paint, ss, near }) {
          const rose = hex('#f3cfc8'), snow = hex('#fbf1ec'), N = 9;
          const nb = Array.from({ length: N }, (_, i) => { const t = i / (N - 1), r = 0.18 - 0.075 * Math.min(1, t * 1.8); return [0.36 + 0.13 * Math.sin(t * 5), 0.08 + 0.78 * t, 0, r, 0.12, r]; });
          return duck({
            balls: [[-0.05, -0.12, 0, 0.68, 0.42, 0.44], [0.4, 0.94, 0, 0.19, 0.15, 0.14], [-0.6, -0.08, 0, 0.34, 0.24, 0.25], ...nb], neck: [0.38, 0.14, 0], k: 0.15, fur: [0.06, 0.03], cell: 0.032, zoom: 0.72, view: [-0.24, -0.02], yaw: -0.66, lid: hex('#eeb09c'),
            beak: { len: 0.98, r: 0.062, wide: 1.15, sharp: 0.24, hook: 0.07, up: -0.3, e: -10, c: (t, u) => (t > 0.93 ? hex('#d9502c') : u > 0.5 ? hex('#e8909a') : hex('#86a6bb')) }, eye: { a: 56, e: 10, r: 0.03, iris: hex('#8a2f22'), ring: hex('#f0b39c') }, stand: { c: hex('#ee9a44'), r: 0.04, toe: 1.6, y: -0.8 },
            wing: { root: [0.12, 0.04], tip: [-1.0, 0.02], spread: 0.4, flight: [K, hex('#2a2a2e')], edge: hex('#4a484c'), inner: snow, innerEdge: rose, covert: snow, covertEdge: rose }, tail: { len: 0.32, width: 0.085, c: () => [snow, rose] },
            extra(m, { hc, beakAt }) { // くちばしの下のふくろと、後ろ頭の短いかざり羽
              m.grid(24, 26, (u, t) => { const w = u * Math.PI * 2, x = t * 0.92, h = 0.2 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.7 * (1 - 0.45 * t) + 0.004, z = 0.075 * Math.sin(Math.PI * (0.08 + t * 0.9)) + 0.002; return { p: V.add(beakAt, [x, -0.3 * x - 0.02 - h * 0.75 + h * Math.sin(w), z * Math.cos(w)]), n: V.norm([0.1, Math.sin(w) * 0.5, Math.cos(w)]), c: V.mix(hex('#f0b632'), hex('#e89a4a'), ss(0.4, 1, Math.sin(t * 26 + Math.sin(w) * 2)) * 0.4), uv: [u, t], kind: KIND.ring, bone: 1 }; });
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: V.add(hc, [-0.12 - 0.26 * t, 0.07 - 0.18 * t * t - 0.05 * Math.abs(k), k * (0.05 + 0.08 * t)]), n: V.norm([-0.3, 1, k]) }), 0.026, snow, { c: rose, from: 0.5, both: true }, 1); }
            },
            color: (c) => paint(snow, [rose, ss(-0.2, -0.8, c.by) * 0.7], [rose, c.B * 0.35], [hex('#f0c884'), near((c.x - 0.44) / 0.14, (c.y - 0.12) / 0.2, 1) * 0.7], [hex('#f0a47c'), ss(0.8, 0.95, c.t) * ss(0.13, 0.09, c.eye)]),
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['ブゥ', [[0.26, 0, [0.42, 0.5, 0.4], reed({ am: 26 })]]], ['カポッ', [[0.05, 0, [1.1, 0.6], raw()]]]],
          song: [['グォッグォッ カポカポ', [...rep(3, [0.2, 0.08, [0.42, 0.52, 0.4], raw({ am: 28 })]), ...rep(3, [0.05, 0.08, [1.1, 0.6], raw()])]]] }),
      },
      rairakku: {
        name: 'ライラックニシブッポウソウ', r: 1,
        note: 'ふじ色の胸と青い翼をもつ、色あざやかな鳥。空中でくるくる回りながら飛ぶ。',
        zones: ['acaUp', 'acaLow', 'ant'], at: [560, 231, 14],
        chick: ['#b7a7b8', '#cfe3e2'], flap: ['#2b62c0'],
        art: ({ song, el, pa }) => song({ back: '#a9764c', belly: '#79cfd6', wing: '#2b62c0', bar: '#7fd4e4', tail: 'fork', tailC: '#3aa6bf', leg: '#a8924e',
          under: '<path d="M32 70C14 78 -4 88 -22 102M32 72C18 84 6 96 -8 112" stroke="#2f4f9a" stroke-width="2.6" stroke-linecap="round" fill="none"/>', inside: pa('M56 40C68 44 80 46 90 46V60C80 68 62 64 52 54Z', '#b58ad2') + el(66, 28, 24, 13, '#8fc9a8') + '<path d="M60 52v5M68 52v6M76 52v5" stroke="#f0e2f6" stroke-width="2"/>' + el(77, 32, 6, 3, '#f7f3ee') + pa('M60 37C68 34 76 35 84 38V41C76 40 68 40 60 41Z', '#4b4450'), beakD: 'M78 33L96 40L78 45Z', beak: '#2b2a2d' }),
        model({ hex, song, V, paint, ss, box, K }) {
          const cinn = hex('#9a673f'), blue = hex('#1c4fb0'), aqua = hex('#5cc3d0'), lilac = hex('#a475c6');
          return song({
            beak: { len: 0.24, r: 0.066, sharp: 0.6, hook: 0.03, c: hex('#222124') }, eye: { r: 0.05 }, stand: { c: hex('#a08c48') }, lid: hex('#7fae98'), zoom: 0.9, view: [0.26, 0.0],
            wing: { flight: [blue, hex('#2a63c4')], edge: hex('#5fc8dc'), inner: cinn, innerEdge: hex('#bd8b60'), covert: [hex('#2458bc'), blue], covertEdge: hex('#6fd0e0'), bar: 1, barColor: hex('#7fdbe6') }, tail: { len: 0.76, width: 0.066, c: (a) => (a < 0.4 ? [hex('#3f6f8a')] : [hex('#2f9fc0'), aqua]) },
            extra(m) { for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.62 - 1.12 * t, -0.17 - 0.3 * t - 0.1 * t * t, s * (0.05 + 0.13 * t)], n: V.norm([-0.2, 1, s * 0.2]) }), 0.026, hex('#25407e'), { c: hex('#4a78c0'), from: 0.5, both: true }, -1); },
            color: (c) => { const s = ss(0.6, 0.9, Math.sin(c.z * 40)); return paint(aqua, [cinn, c.B], [lilac, box(c.t, -0.5, 0.3, 0.14) * ss(120, 90, c.a) * ss(0.02, 0.16, c.x)], [hex('#efe2f4'), box(c.t, -0.3, 0.24, 0.1) * ss(80, 60, c.a) * s * 0.8], [hex('#b795cc'), ss(0.02, 0.2, c.t) * ss(96, 70, c.a)], [hex('#6fb592'), ss(0.35, 0.65, c.t) * ss(6, 18, c.e)], [hex('#f3ece6'), c.H * ss(56, 36, c.a) * box(c.e, 14, 26, 6)], [K, c.H * box(c.a, 30, 96, 10) * box(c.e, 1, 10, 4) * 0.8]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ザッ', [[0.1, 0, [1.8, 1.3], raw({ am: 65 })]]], ['ラッ', [[0.08, 0, [2.1, 1.5], raw({ am: 60 })]]]],
          song: [['ラッラッ ザークザーク', [...rep(3, [0.08, 0.06, [2.1, 1.5], raw({ am: 60 })]), ...rep(2, [0.24, 0.08, [1.8, 2, 1.2], raw({ am: 55 })])]]] }),
      },
      dachou: {
        name: 'ダチョウ', r: 2,
        note: '世界一大きな鳥。空は飛べないけれど、時速70キロで走る。たまごも目も、鳥のなかでいちばん大きい。',
        zones: ['savB', 'savF'], at: [110, 470, 23], runs: true, // 飛べない鳥
        chick: ['#c2a071', '#efdfbc'], flap: ['#f4f1ea', -8, 6],
        art: ({ pa, el, eye }) => `<path d="M38 70L34 95M52 70L56 95M30 97H42M52 97H64" stroke="#d9a58e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${el(8, 52, 10, 8, '#f7f3ea')}${el(5, 60, 9, 7, '#fff')}${el(12, 62, 9, 7, '#efe8da')}${pa('M8 54C10 36 34 30 50 36C64 40 70 52 64 62C56 74 34 76 22 72C12 68 7 62 8 54Z', '#232227')}
      <path d="M58 50C74 44 66 20 69 2" stroke="#dcae9a" stroke-width="7.4" fill="none" stroke-linecap="round"/>${pa('M54 42C62 38 68 40 70 46C66 52 60 54 54 52Z', '#f4efe4')}${el(72, -2, 9, 7.4, '#dcae9a')}<path d="M66 -8l-3 -5M70 -9l-1 -6M75 -9l1 -5" stroke="#4a4340" stroke-width="1.8" stroke-linecap="round"/>
      ${pa('M79 -6L94 0C95 3 92 5 88 4L79 3Z', '#cf9478')}${pa('M50 48C36 42 20 50 14 62C30 70 46 66 54 56Z', '#34333a')}${el(16, 62, 7, 5, '#fff')}${el(23, 66, 7, 5, '#f7f3ea')}${el(31, 68, 7, 4.6, '#fff')}${eye(74, -3, 3.4)}`,
        model({ hex, bird, V, K, WHITE, paint, ss }) {
          const N = 11, skin = hex('#cf9d86'), nb = Array.from({ length: N }, (_, i) => { const t = i / (N - 1), r = 0.15 - 0.08 * Math.min(1, t * 2.2); return [0.46 + 0.1 * Math.sin(t * 4.6), 0.16 + 1.0 * t, 0, r, 0.11, r]; });
          return bird({
            balls: [[-0.06, 0.0, 0, 0.58, 0.4, 0.42], [0.5, 1.22, 0, 0.15, 0.11, 0.115], [-0.44, 0.0, 0, 0.32, 0.3, 0.32], ...nb], neck: [0.46, 0.3, 0], k: 0.12, fur: [0.12, 0.016], cell: 0.034, zoom: 0.68, view: [0.0, 0.0], yaw: -0.64, lid: skin,
            beak: { len: 0.2, r: 0.06, wide: 1.35, sharp: 0.32, curve: 0.02, c: hex('#c58468') }, eye: { a: 60, e: 14, r: 0.044, iris: hex('#5a3a22') }, stand: { on: 'rock', y: -1.42, hip: [-0.04, -0.2], z: 0.18, x: 0.0, r: 0.046, toe: 1.4, thigh: 0.11, c: hex('#d2a08a'), rock: hex('#c4a562') },
            wing: { root: [0.16, 0.12], tip: [-0.66, -0.1], spread: 0.44, flight: [WHITE, hex('#ece6da')], edge: hex('#dcd4c4'), inner: K, innerEdge: hex('#3a383e'), covert: [K, hex('#26252a')], covertEdge: hex('#3a383e') },
            tail: { root: [-0.62, 0.04], dir: [-1, 0.1], len: 0.42, width: 0.12, spread: 0.05, droop: 0.2, c: () => [WHITE, hex('#e6dece')] },
            extra(m, { hc }) { for (let i = 0; i < 12; i++) { const k = i * 2.4; m.feather((t) => ({ p: V.add(hc, [-0.03 + 0.07 * Math.cos(k) - 0.05 * t, 0.09 + 0.1 * t, (0.06 + 0.04 * t) * Math.sin(k)]), n: V.norm([-1, 0.3, Math.sin(k)]) }), 0.006, hex('#4a403a'), { c: hex('#4a403a'), from: 0.9, both: true }, 1); } },
            trim: (c) => 1 - 0.5 * ss(0.05, 0.2, c.t),
            color: (c) => paint(hex('#1c1b1f'), [hex('#35333a'), ss(0.4, 0.9, Math.sin(c.z * 24 + c.x * 9)) * 0.6], [WHITE, ss(-0.02, 0.05, c.t) * ss(0.2, 0.12, c.t) * 0.9], [skin, ss(0.14, 0.22, c.t)], [hex('#e0b7a3'), ss(0.85, 1, c.t) * ss(10, -20, c.e) * 0.7]),
          });
        },
        voice: ({ soft, raw, reed }) => ({ call: [['ボッ', [[0.2, 0, [0.4, 0.46, 0.38], soft()]]], ['シューッ', [[0.3, 0, [2.8, 2.2], raw({ am: 125, v: 0.5 })]]]],
          song: [['ボッボッ ボォーー', [[0.18, 0.1, [0.4, 0.46, 0.39], soft()], [0.18, 0.1, [0.4, 0.46, 0.39], soft()], [0.9, 0, [0.42, 0.48, 0.44, 0.37], reed({ am: 14 })]]]] }),
      },
      kanmurizuru: {
        name: 'カンムリヅル', r: 2,
        note: '金色のかんむりをかぶったツル。木の枝にとまれる、めずらしいツルで、はねるようにおどる。',
        zones: ['savF', 'shoal', 'savB'], at: [430, 586, 20],
        chick: ['#cdb27c', '#f3e6c4'], flap: ['#f2efe6', -8, 0],
        art: ({ pa, el, eye, INK }) => `<path d="M43 66V96M52 66V96M42 97H50M51 97H59" stroke="#3c3e42" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      ${pa('M22 50C6 54 0 66 4 80C18 78 32 70 38 60Z', '#7b3b2a')}${pa('M16 56C20 42 42 38 58 45C68 50 68 62 54 68C38 74 16 70 16 56Z', '#8e98a3')}
      <path d="M58 54C72 46 62 34 66 20" stroke="#8e98a3" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="#ecb52e" stroke-width="2" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => { const a = (-172 + i * 11.5) / 57.3; return `<path d="M64 10L${(64 + 23 * Math.cos(a)).toFixed(1)} ${(10 + 23 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>
      <circle cx="68" cy="14" r="8.4" fill="${INK}"/>${el(69, 16, 5, 4.6, '#fdfbf5')}${el(68, 21.5, 3, 2.2, '#d8332c')}${pa('M75 12L92 17L75 18Z', '#4a4c50')}${pa('M50 52C36 48 20 56 12 68C30 76 46 70 54 61Z', '#f4f0e4')}${pa('M22 62C16 64 13 67 12 70C22 74 34 72 42 68Z', '#e8bc4a')}${eye(71, 13.5, 2.3)}`,
        model({ hex, bird, V, KIND, K, WHITE, paint, ss, near }) {
          const grey = hex('#7f8a96'), pale = hex('#c3cad0'), gold = hex('#e6aa22'), brown = hex('#6e3122'), red = hex('#cc2a22');
          const nb = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.15 - 0.07 * Math.min(1, t * 1.8); return [0.34 + 0.15 * Math.sin(t * 2), 0.24 + 0.62 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[0, 0.08, 0, 0.46, 0.27, 0.27], [0.52, 0.92, 0, 0.155, 0.125, 0.115], [-0.34, 0.06, 0, 0.26, 0.2, 0.2], ...nb], neck: [0.34, 0.28, 0], k: 0.12, fur: [0.06, 0.026], cell: 0.03, zoom: 0.8, view: [0.02, 0.02], yaw: -0.6, lid: hex('#d8d4cc'),
            beak: { len: 0.27, r: 0.038, sharp: 0.6, c: hex('#3b3d41'), e: -6 }, eye: { a: 58, e: 8, r: 0.026, iris: hex('#a9c4d4') }, stand: { on: 'rock', y: -1.22, hip: [-0.02, -0.1], z: 0.09, x: 0.02, r: 0.02, toe: 1.15, c: hex('#33363a'), thigh: 0.03, rock: hex('#c0a468') },
            wing: { root: [0.16, 0.1], tip: [-0.7, 0.0], spread: 0.36, flight: [brown, hex('#7d3b2a')], edge: hex('#a05a40'), inner: gold, innerEdge: hex('#f3d68a'), covert: WHITE, covertEdge: hex('#e8e2d0') }, tail: { root: [-0.48, 0.02], dir: [-1, -0.4], len: 0.34, width: 0.08, n: 5, c: () => [K, hex('#33302f')] },
            extra(m, { hc }) { // 金色の、ほうきのようなかんむり
              for (let i = 0; i < 60; i++) { const w = i * 2.4, q = Math.sqrt((i + 0.5) / 60), a = q * 1.25, d = V.norm([Math.sin(a) * Math.cos(w) - 0.45, Math.cos(a), Math.sin(a) * Math.sin(w)]); m.tube([0, 1, 2, 3, 4].map((j) => { const t = j / 4; return V.add(V.add(hc, [-0.06, 0.07, 0]), d, 0.02 + 0.32 * t); }), (t) => 0.0075 * (1 - 0.35 * t), i % 3 ? gold : hex('#f3cc5e'), KIND.ring, 1, 5); }
              for (const s of [-1, 1]) m.tube([0, 1, 2, 3, 4].map((i) => V.add(hc, [0.08 - 0.004 * i, -0.09 - 0.026 * i, s * 0.035])), (t) => 0.026 * Math.sin(Math.PI * (0.2 + 0.76 * t)) + 0.002, red, KIND.ring, 1, 8);
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [0.45 + 0.02 * t - 0.05 * Math.abs(k), 0.3 - 0.26 * t, k * (0.1 + 0.03 * t)], n: V.norm([1, 0.1, k]) }), 0.022, pale, { c: grey, from: 0.6, both: true }, 0); }
            },
            color: (c) => paint(grey, [pale, ss(0.1, 0.8, c.t) * ss(110, 60, c.a) * 0.4], [K, ss(0.84, 0.94, c.t)], [WHITE, ss(0.82, 0.92, c.t) * near((c.a - 80) / 34, (c.e + 4) / 32, 1)], [red, ss(0.82, 0.92, c.t) * near((c.a - 74) / 24, (c.e - 26) / 7, 1)]),
          });
        },
        voice: ({ reed, soft, rep }) => ({ call: [['ホーン', [[0.34, 0, [0.62, 0.75, 0.66], reed({ am: 24 })]]], ['クゥ', [[0.2, 0, [0.7, 0.9, 0.75], soft({ am: 26 })]]]],
          song: [['ウワン ウワン ホーン', [...rep(2, [0.26, 0.1, [0.6, 0.82, 0.62], reed({ am: 24 })]), [0.6, 0, [0.66, 0.8, 0.7], reed({ am: 20 })]]]] }),
      },
      hebikuiwashi: {
        name: 'ヘビクイワシ', r: 3,
        note: '長い足で草原を歩くワシのなかま。ヘビを見つけると、自分の体重の5倍もの力でけってしとめる。',
        zones: ['savF', 'savB', 'acaUp'], at: [300, 582, 21],
        chick: ['#d5d8da', '#fff'], flap: ['#8d99a5', -8, 0],
        art: ({ pa, el, eye, INK }) => `<path d="M43 76V96M53 76V96M41 97H51M52 97H62" stroke="#e2a98e" stroke-width="3" stroke-linecap="round" fill="none"/>${pa('M36 62H60L56 82H50L48 72L46 82H40Z', INK)}
      ${pa('M22 56L-16 84C-18 88 -14 90 -10 88L30 68Z', '#c3cbd2')}${pa('M-10 79L-16 84C-18 88 -14 90 -10 88L-4 85Z', INK)}${pa('M14 58C18 42 42 37 58 44C68 49 68 62 54 67C38 73 14 71 14 58Z', '#b4bec7')}
      <g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M62 12C52 4 42 2 32 4"/><path d="M62 16C50 10 40 12 30 16"/><path d="M61 20C50 18 42 22 34 28"/><path d="M61 24C54 24 48 30 42 38"/></g>
      <path d="M58 53C72 46 62 34 67 20" stroke="#c9d0d6" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="69" cy="15" r="9.4" fill="#c9d0d6"/>${el(75, 15, 7.4, 5.8, '#f0702c')}${pa('M79 11C89 11 92 18 88 26C86 21 83 20 78 20Z', '#5f6f7c')}
      ${pa('M52 51C38 47 20 54 10 67C30 74 46 68 55 60Z', '#93a0ac')}${pa('M22 62C16 64 12 66 10 69C22 73 34 72 42 67Z', INK)}${eye(74, 13.6, 2.5)}<path d="M68 9L78 10" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
        model({ hex, bird, V, KIND, K, WHITE, paint, ss, near }) {
          const grey = hex('#a9b4be'), pale = hex('#d6dce0'), orange = hex('#e8601c');
          const nb = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.17 - 0.065 * Math.min(1, t * 1.6); return [0.32 + 0.12 * Math.sin(t * 2.2), 0.22 + 0.56 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[0, 0.06, 0, 0.48, 0.3, 0.29], [0.46, 0.86, 0, 0.185, 0.145, 0.14], [-0.34, 0.03, 0, 0.27, 0.21, 0.21], ...nb], neck: [0.34, 0.26, 0], k: 0.13, fur: [0.06, 0.032], cell: 0.03, zoom: 0.76, view: [0.12, 0.1], yaw: -0.6, lid: orange,
            beak: { len: 0.17, r: 0.07, hook: 0.12, curve: 0.04, sharp: 0.45, wide: 0.7, c: hex('#5f6f7c'), e: -8 }, eye: { a: 56, e: 8, r: 0.034, iris: hex('#8a5a2a') }, stand: { on: 'rock', y: -1.24, hip: [-0.02, -0.12], z: 0.11, x: 0.02, r: 0.024, toe: 1.1, c: hex('#d99a7e'), rock: hex('#c0a468') },
            wing: { root: [0.16, 0.1], tip: [-0.78, -0.02], spread: 0.38, flight: [K, hex('#26282c')], edge: hex('#42464c'), covert: grey, covertEdge: pale }, tail: { root: [-0.5, 0.0], dir: [-1, -0.3], len: 0.52, width: 0.08, n: 5, c: () => [grey, pale], tip: { c: K, from: 0.72, to: 0.9 } },
            extra(m, { hc }) { // 羽ペンのようなかんむり、黒いズボン、まんなかの長い2枚の尾
              for (let i = 0; i < 12; i++) { const r = i / 11, s = i % 2 ? 1 : -1; m.feather((t) => ({ p: V.add(hc, [-0.12 - 0.02 * r - (0.42 - 0.12 * r) * t, 0.1 - 0.24 * r + (0.26 - 0.34 * r) * t - 0.1 * t * t, s * (0.03 + (0.05 + 0.14 * r) * t)]), n: V.norm([-0.3, 1, s * 0.6]) }), 0.028, K, { c: hex('#33363b'), from: 0.7, both: true }, 1); }
              for (const s of [-1, 1]) m.tube([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = i / 7; return [-0.03 - 0.03 * Math.sin(t * 3), -0.08 - 0.52 * t, s * 0.11]; }), (t) => 0.11 * (1 - t) ** 0.6 + 0.022, K, KIND.ring, 0, 14);
              for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.5 - 1.15 * t, 0.0 - 0.42 * t - 0.12 * t * t, s * (0.03 + 0.04 * t)], n: V.norm([-0.3, 1, s * 0.2]) }), 0.055, grey, { c: pale, from: 0.6, both: true }, -1, { c: K, from: 0.78, to: 0.92 });
            },
            color: (c) => paint(grey, [pale, ss(0.1, -0.6, c.by) * 0.6], [pale, ss(0.1, 0.5, c.t)], [K, ss(-0.12, -0.22, c.y)], [orange, ss(0.75, 0.88, c.t) * near((c.a - 42) / 38, (c.e - 2) / 22, 1)], [WHITE, ss(0.75, 0.88, c.t) * near((c.a - 92) / 16, (c.e + 8) / 18, 1) * 0.6]),
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['グルッ', [[0.18, 0, [0.6, 0.75, 0.55], raw({ am: 38 })]]], ['コッ', [[0.06, 0, [1, 0.7], reed()]]]],
          song: [['グワァー コッコッ', [[0.6, 0.1, [0.6, 0.9, 0.8, 0.55], raw({ am: 36 })], ...rep(3, [0.06, 0.09, [1, 0.7], reed()])]]] }),
      },
      hashibirokou: {
        name: 'ハシビロコウ', r: 3,
        note: '何時間でもじっと動かず、ハイギョをまつ。木ぐつのようなくちばしをカタカタ鳴らし、おじぎをする。',
        zones: ['shoal', 'savB'], at: [520, 448, 20],
        chick: ['#b9bfc6', '#eceff1'], flap: ['#66727f', -6, 2],
        art: ({ pa, eye }) => `<path d="M40 72V95M53 72V95M32 97H47M47 97H63" stroke="#4c5258" stroke-width="4" stroke-linecap="round" fill="none"/>
      ${pa('M16 66L4 80L16 84L32 76Z', '#66727f')}${pa('M14 64C14 46 36 38 54 44C68 48 70 64 58 72C44 80 14 82 14 64Z', '#8996a3')}<path d="M57 56C68 48 60 38 64 26" stroke="#8996a3" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M58 62L55 74M64 60L63 72" stroke="#a9b4bf" stroke-width="3" stroke-linecap="round"/>
      <path d="M56 8l-8 -6M55 12l-10 -2" stroke="#6b7783" stroke-width="3.6" stroke-linecap="round"/><circle cx="66" cy="18" r="13.4" fill="#93a0ad"/>${pa('M74 9C90 6 108 14 112 26C113 32 110 36 107 37C106 32 103 30 98 31C90 34 78 34 72 28Z', '#e2c48e')}<path d="M74 22C88 26 100 26 109 26" stroke="#a88250" stroke-width="1.8" fill="none"/><path d="M84 12l6 2M92 17l5 1M82 28l5 1" stroke="#bf9a66" stroke-width="2.2" stroke-linecap="round"/>
      ${pa('M50 54C36 50 20 58 10 74C28 82 46 76 54 64Z', '#66727f')}<path d="M44 58C36 58 28 63 22 70M47 64C40 66 34 70 28 75" stroke="#9aa6b2" stroke-width="2.2" fill="none"/><circle cx="71" cy="14.5" r="4.6" fill="#f3dc7a"/>${eye(71.4, 14.5, 2.4)}<path d="M65 9.4L77 11.4" stroke="#6b7783" stroke-width="2.6" stroke-linecap="round"/>`,
        model({ hex, bird, V, paint, ss, onSurface, KIND }) {
          const slate = hex('#76838f'), dark = hex('#515c68'), pale = hex('#a7b2bd'), horn = hex('#d6b47a');
          const nb = Array.from({ length: 6 }, (_, i) => { const t = i / 5, r = 0.2 - 0.04 * t; return [0.26 + 0.1 * Math.sin(t * 2.6), 0.24 + 0.4 * t, 0, r, 0.15, r]; });
          return bird({
            balls: [[-0.02, 0.0, 0, 0.48, 0.38, 0.34], [0.36, 0.78, 0, 0.25, 0.22, 0.23], [-0.34, -0.08, 0, 0.28, 0.25, 0.25], ...nb], neck: [0.26, 0.26, 0], k: 0.16, fur: [0.065, 0.045], cell: 0.031, zoom: 0.8, view: [-0.08, 0.06], yaw: -0.74, lid: slate,
            beak: { len: 0.56, r: 0.205, wide: 1.0, sharp: 0.24, hook: 0.12, curve: 0.08, up: -0.12, e: -14, c: (t, u) => V.mix(V.mix(horn, hex('#b9895a'), ss(0.3, 0.9, Math.sin(t * 30 + u * 40) * Math.sin(u * 60 + t * 9)) * 0.5), hex('#8a6a48'), Math.max(ss(0.9, 0.97, t), ss(0.035, 0.015, Math.min(Math.abs(u - 0.53), Math.abs(u - 0.97))))) }, eye: { a: 46, e: 14, r: 0.052, front: 0.4, iris: hex('#ecd98a') },
            stand: { on: 'rock', y: -1.14, hip: [-0.02, -0.24], z: 0.14, x: 0.03, r: 0.032, toe: 1.9, thigh: 0.05, c: hex('#444a50'), rock: hex('#8d9a62') },
            wing: { root: [0.12, 0.14], tip: [-0.74, -0.24], spread: 0.46, flight: [dark, hex('#5b6773')], edge: pale, covert: slate, covertEdge: pale }, tail: { root: [-0.5, -0.12], dir: [-1, -0.55], len: 0.34, width: 0.09, n: 5, c: () => [dark, slate] },
            extra(m, { hc, eyes, f }) { // 後ろ頭の短いかんむりと、目の上のひさし
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: V.add(hc, [-0.17 - 0.2 * t, 0.12 + 0.12 * t - 0.05 * Math.abs(k), k * (0.05 + 0.06 * t)]), n: V.norm([-0.4, 1, k]) }), 0.034, slate, { c: pale, from: 0.6, both: true }, 1); }
              eyes.forEach((q, i) => { const s = i ? 1 : -1; m.tube([-3, -2, -1, 0, 1, 2, 3].map((k) => onSurface(f, V.add(q, [k * 0.022, 0.056 - k * 0.007, -s * k * 0.012]), 0.004)), (t) => 0.024 * Math.sin(Math.PI * (0.08 + t * 0.84)), dark, KIND.ring, 1); });
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [0.42 + 0.03 * t - 0.06 * Math.abs(k), 0.26 - 0.36 * t, k * (0.14 + 0.03 * t)], n: V.norm([1, 0.1, k]) }), 0.03, pale, { c: slate, from: 0.6, both: true }, 0); }
            },
            color: (c) => paint(slate, [pale, ss(0, -0.8, c.by) * 0.5], [hex('#8d99a5'), ss(0.1, 0.5, c.t) * 0.8], [pale, ss(0.4, 0.9, Math.sin(c.y * 30 + Math.sin(c.z * 18))) * 0.25]),
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['カタカタ', rep(5, [0.03, 0.045, [0.9, 0.55], raw()])], ['グゥ', [[0.24, 0, [0.45, 0.5, 0.4], reed({ am: 24 })]]]],
          song: [['カタカタカタカタ ガガガッ', [...rep(12, [0.03, 0.045, [0.9, 0.55], raw()]), ...rep(6, [0.03, 0.025, [0.7, 0.45], raw()])]]] }),
      },
      hachikui: {
        name: 'ミナミベニハチクイ', r: 1,
        note: 'あざやかな赤い羽と、青緑の頭。川の土のがけに穴をほり、大きな群れで巣をつくる。',
        zones: ['acaUp', 'acaLow', 'ant'], at: [520, 235, 13],
        chick: ['#c98a7c', '#f0c9b8'], flap: ['#b8323a'],
        art: ({ song, pa, el }) => song({ back: '#c23a40', belly: '#ee6f70', wing: '#a92f38', bar: '#d9585c', tail: 'mid', tailC: '#a92f38', leg: '#6d5a55',
          under: '<path d="M30 70C14 78 -2 88 -18 102" stroke="#8f2630" stroke-width="3" stroke-linecap="round" fill="none"/>', inside: pa('M34 8H88V33C72 34 58 34 40 34Z', '#1f8a92') + el(74, 52, 16, 10, '#f0607c') + pa('M58 35C68 32 78 34 86 38V42C76 42 66 42 58 40Z', '#23232a') + el(30, 68, 9, 7, '#58bcd0'), beakD: 'M78 34C90 34 101 39 108 47C98 44 88 44 78 44Z', beak: '#25252a' }),
        model({ hex, song, V, paint, ss, box, K }) {
          const red = hex('#a82530'), rose = hex('#e0555c'), teal = hex('#157a84');
          return song({
            zoom: 0.92, view: [0.18, 0.0], beak: { len: 0.44, r: 0.055, curve: 0.13, sharp: 0.7, c: K }, eye: { r: 0.048, iris: hex('#5a1a14') }, stand: { c: hex('#5d4c48'), r: 0.018 }, lid: hex('#2c5f66'),
            wing: { flight: [hex('#8f2029'), hex('#9c2630')], edge: hex('#c84a4c'), covert: [red, hex('#b52c36')], covertEdge: hex('#d0545a') }, tail: { len: 0.8, width: 0.055, c: () => [hex('#8f2029'), red] },
            extra(m) { for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.62 - 1.05 * t, -0.17 - 0.27 * t - 0.06 * t * t, s * (0.015 + 0.03 * t)], n: V.norm([-0.2, 1, s * 0.1]) }), 0.022, hex('#7c1c26'), { c: red, from: 0.5, both: true }, -1); }, // まん中の長い尾
            color: (c) => paint(rose, [red, c.B], [hex('#4fb4cc'), c.B * ss(-0.3, -0.45, c.x)], [hex('#5fc0d0'), ss(-0.35, -0.5, c.x) * 0.8], [hex('#e64a68'), ss(-0.35, 0.1, c.t) * ss(110, 85, c.a)], [teal, c.H * ss(6, 13, c.e)], [K, c.H * box(c.a, 22, 104, 8) * box(c.e, -3, 10, 3.5)]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['テルッ', [[0.13, 0, [1.5, 1.9, 1.4], reed({ am: 40 })]]], ['クルッ', [[0.12, 0, [1.3, 1.7], reed({ am: 46 })]]]],
          song: [['テルテル クルルー', [...rep(3, [0.12, 0.07, [1.5, 1.9, 1.4], reed({ am: 40 })]), [0.42, 0, [1.4, 1.9, 1.5], reed({ am: 34 })]]]] }),
      },
      terimuku: {
        name: 'ツキノワテリムク', r: 0,
        note: '青くかがやく背中と、だいだい色のおなか。そのあいだの白い帯を、月の輪に見立てた名前。',
        zones: ['savB', 'savF', 'ant', 'acaLow'], at: [210, 470, 12],
        chick: ['#5d6a74', '#c98a5c'], flap: ['#1d6fa0'],
        art: ({ song, pa, el }) => song({ back: '#1f7fae', belly: '#d9722c', wing: '#1c6a9c', bar: '#3fb6c4', tail: 'mid', tailC: '#1a5484', leg: '#3a3b40',
          inside: pa('M40 34H88V60C72 63 56 58 44 46Z', '#1f7fae') + pa('M44 44C56 58 72 62 86 58V66C72 71 54 68 42 54Z', '#fff') + pa('M38 8H88V34C82 46 62 48 48 38Z', '#20242c') + [[34, 60], [40, 66], [30, 68]].map(([x, y]) => el(x, y, 1.6, 1.6, '#14243a')).join(''), over: '<circle cx="69" cy="37" r="5.6" fill="#f6f1dc"/>', beakD: 'M79 36L94 41L79 45Z', beak: '#2a2b30' }),
        model({ hex, song, paint, ss, box, WHITE, K }) {
          const blue = hex('#146ea2'), green = hex('#1f98a0');
          return song({
            beak: { len: 0.2, r: 0.045, c: K }, eye: { iris: hex('#f2ecd2'), r: 0.05 }, stand: { c: hex('#35363b'), r: 0.022, toe: 1.1 }, lid: hex('#2c3440'),
            wing: { flight: [hex('#125a8e'), hex('#17699c')], edge: hex('#3aa8c0'), covert: [hex('#187c9c'), blue], covertEdge: hex('#3fb4bc'), bar: 2, barColor: hex('#122a48') }, tail: { len: 0.6, width: 0.055, c: () => [hex('#144f82'), hex('#1f7aa8')] },
            color: (c) => paint(hex('#cf6420'), [WHITE, ss(-0.5, -0.92, c.by) * ss(0, -0.3, c.x)], [WHITE, box(c.t, -0.6, -0.4, 0.05) * ss(100, 80, c.a)], [blue, c.B], [green, c.B * ss(0.3, 0.8, Math.sin(c.x * 9 + c.z * 5)) * 0.6], [hex('#1878b4'), ss(-0.45, -0.36, c.t)], [hex('#171b23'), ss(0.24, 0.46, c.t)], [hex('#24507a'), c.H * ss(30, 60, c.e) * 0.35]),
          });
        },
        voice: ({ rep, reed }) => ({ call: [['チュイッ', [[0.12, 0, [2.4, 3.4, 2.8]]]], ['ジャッ', [[0.1, 0, [2, 1.6], reed({ am: 60 })]]]],
          song: [['チュイチュイ ピロリー', [...rep(3, [0.11, 0.05, [2.4, 3.4, 2.8]]), [0.16, 0.03, [3, 2.4]], [0.14, 0.03, [2.6, 3.4]], [0.34, 0, [3.6, 3, 2.6]]]]] }),
      },
      jisaichou: {
        name: 'ミナミジサイチョウ', r: 2,
        note: '草原を歩いてくらす、大きな黒い鳥。赤い顔とのど、長いまつげが目じるし。低い声が遠くまでひびく。',
        zones: ['savB', 'savF'], at: [420, 582, 20],
        chick: ['#4b4645', '#8c8380'], flap: ['#26262b'],
        art: ({ song, pa, el }) => song({ back: '#2b2b31', belly: '#303037', wing: '#212126', bar: '#4a4a53', tail: 'long', tailC: '#212126', leg: '#2a2a2e',
          inside: '', beakD: 'M77 27C94 27 106 37 112 52C101 46 90 46 78 46Z', beak: '#35363c', over: pa('M80 44C84 52 82 62 74 63C67 62 66 54 69 47C72 43 77 42 80 44Z', '#d8362c') + el(70, 37, 10, 8.4, '#de3f33') + '<path d="M79 37C90 38 101 43 110 51" stroke="#1b1b1f" stroke-width="1.8" fill="none"/><circle cx="69" cy="37" r="5" fill="#f3efe0"/><path d="M63 31l-3 -3M67 29.6l-1.6 -4M71.6 29.8l.6 -4" stroke="#1b1b1f" stroke-width="1.8" stroke-linecap="round"/>' }),
        model({ hex, bird, V, KIND, WHITE, paint, ss, near, box }) {
          const black = hex('#1c1c21'), soft = hex('#2c2c33'), red = hex('#cc2f24');
          return bird({
            balls: [[-0.06, -0.04, 0, 0.6, 0.42, 0.41], [0.46, 0.74, 0, 0.25, 0.225, 0.21], [0.4, 0.4, 0, 0.2, 0.32, 0.19], [0.28, 0.14, 0, 0.28, 0.32, 0.27], [-0.54, -0.1, 0, 0.36, 0.25, 0.26]], neck: [0.38, 0.4, 0], k: 0.2, fur: [0.08, 0.035], zoom: 0.76, view: [0.02, -0.02], yaw: -0.74, lid: hex('#b83a30'),
            beak: { len: 0.6, r: 0.115, curve: 0.2, hook: 0.03, sharp: 0.62, wide: 0.62, up: -0.12, e: -6, c: (t, u) => (Math.abs(Math.sin(u * 2 * Math.PI) + 0.1) < 0.07 ? hex('#101013') : hex('#34353b')) }, eye: { a: 56, e: 8, r: 0.042, iris: hex('#efe6c4') },
            stand: { on: 'rock', y: -1.1, hip: [-0.02, -0.34], z: 0.17, x: 0.02, r: 0.042, toe: 1.3, thigh: 0.09, c: hex('#26262a'), rock: hex('#c4a562') },
            wing: { root: [0.12, 0.08], tip: [-0.96, -0.12], spread: 0.48, flight: [black, hex('#232329')], edge: hex('#3b3b44'), covert: [black, soft], covertEdge: hex('#3f3f49') }, tail: { root: [-0.72, -0.12], dir: [-1, -0.26], len: 0.7, width: 0.1, c: () => [black, soft] },
            extra(m, { hc }) { // のどの赤いふくろ。顔からつづいて、首にそう
              m.grid(24, 18, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], w = 0.8 + 0.3 * (1 - d[1]) / 2; return { p: V.add(hc, [0.1 + d[0] * 0.12 * w, -0.3 + d[1] * 0.2, d[2] * 0.115 * w]), n: V.norm([d[0] / 0.12, d[1] / 0.2, d[2] / 0.115]), c: V.mix(red, hex('#e2584a'), ss(0.3, 0.9, Math.sin(d[1] * 14 + d[2] * 5)) * 0.35), uv: [u, t], kind: KIND.ring, bone: 1 }; });
            },
            color: (c) => paint(black, [soft, ss(0.4, 0.9, Math.sin(c.z * 26 + c.x * 9)) * 0.7], [red, c.H * near((c.a - 56) / 38, (c.e - 6) / 25, 1)], [red, ss(-0.1, 0.1, c.t) * ss(-12, -22, c.e) * ss(66, 48, c.a)]),
          });
        },
        voice: ({ reed, soft }) => ({ call: [['ウッ', [[0.18, 0, [0.38, 0.46, 0.37], reed()]]], ['ブゥ', [[0.26, 0, [0.36, 0.42, 0.36], soft()]]]],
          song: [['ウッ ウッ ブゥーブゥー', [[0.16, 0.12, [0.38, 0.46, 0.37], reed()], [0.16, 0.12, [0.38, 0.46, 0.37], reed()], [0.5, 0.12, [0.37, 0.45, 0.36], soft()], [0.6, 0, [0.4, 0.48, 0.36], soft()]]]] }),
      },
      bennu: {
        name: 'ベンヌ', r: 4,
        note: '古代エジプトの神話で、世界のはじまりに舞いおりたサギのすがたの聖なる鳥。太陽とともに生まれかわる。',
        zones: ['ant', 'savF', 'shoal'], at: [134, 362, 19],
        chick: ['#f0b96a', '#fff0c8'], flap: ['#2a6fb0', -8, 0],
        art: ({ pa, el, eye }) => `<circle cx="46" cy="46" r="50" fill="#ffd977" fill-opacity=".26"/><path d="M42 70V96M51 70V96M41 97H49M50 97H58" stroke="#c9532e" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <g fill="none" stroke-linecap="round" stroke-width="5"><path d="M22 60C4 62 -10 74 -20 92" stroke="#2f79b8"/><path d="M22 64C10 72 2 84 -2 100" stroke="#e8a92c"/><path d="M22 58C2 54 -14 60 -28 72" stroke="#d8502c"/></g>${pa('M16 62C20 46 42 42 58 46C70 50 68 66 54 72C38 78 16 76 16 62Z', '#3f88c4')}
      ${el(67, -9, 12, 12, '#f0902a')}${el(67, -9, 9, 9, '#ffc84a')}<path d="M57 56C74 48 54 34 64 18" stroke="#fbe9bf" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M56 47h11M55 40h11M56 33h10" stroke="#d8502c" stroke-width="2.6"/>
      <circle cx="67" cy="14" r="7.8" fill="#fbe9bf"/><g fill="none" stroke-width="3.4" stroke-linecap="round"><path d="M66 8C54 4 44 8 34 14" stroke="#2f79b8"/><path d="M64 13C54 12 46 18 38 26" stroke="#d8502c"/></g>${pa('M73 11L99 17L73 18Z', '#e8a92c')}${pa('M50 52C38 50 24 58 14 72C32 78 48 72 54 62Z', '#2467a4')}<path d="M46 56C38 56 30 61 23 68M49 61C42 64 36 68 30 73" stroke="#ffd257" stroke-width="2.6" fill="none"/>${eye(70, 13, 2.4)}<path d="M66 16L61 20" stroke="#1d4f80" stroke-width="2" stroke-linecap="round"/>`,
        model({ hex, build, V, KIND, ss }) {
          const blue = hex('#2a70b4'), deep = hex('#173f7a'), gold = hex('#eeb02c'), red = hex('#cc3f1e'), hc = [0.42, 0.96, 0];
          const M = build.aosagi({ grey: blue, pale: hex('#f9e3b0'), slate: deep, dark: red, flight: [deep, hex('#1f4f90')], edge: gold, covertEdge: hex('#f3c44e'), bill: hex('#e6a526'), leg: hex('#c24a28') }), m = M.solid;
          // 頭にのせた太陽の円盤。青・赤・金のかざり羽と、長い尾
          m.grid(36, 14, (u, t) => { const w = u * Math.PI * 2, h = (t - 0.5) * Math.PI, r = Math.cos(h); return { p: V.add(hc, [-0.03 + 0.2 * r * Math.cos(w), 0.27 + 0.2 * r * Math.sin(w), 0.05 * Math.sin(h)]), n: V.norm([r * Math.cos(w) * 0.5, r * Math.sin(w) * 0.5, Math.sin(h)]), c: V.mix(hex('#ffcf4a'), hex('#e8641c'), ss(0.72, 0.9, r)), uv: [u, t], kind: KIND.beak, bone: 1 }; });
          for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, L = i < 2 ? 0.66 : 0.52; m.feather((t) => ({ p: V.add(hc, [-0.08 - L * t, 0.07 + (i < 2 ? 0.12 : -0.02) * t - 0.2 * t * t, s * (0.04 + (i < 2 ? 0.05 : 0.12) * t)]), n: V.norm([-0.2, 1, s * 0.6]) }), 0.028, i < 2 ? blue : red, { c: gold, from: 0.6, both: true }, 1, { c: gold, from: 0.86 }); }
          for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: [-0.46 - (1.15 - 0.2 * Math.abs(k)) * t, -0.02 + 0.3 * Math.sin(t * 2.2) - 0.75 * t * t, k * (0.05 + 0.3 * t)], n: V.norm([-0.4 * t, 1, k * 0.3]) }), 0.06, [blue, red, deep][i % 3], { c: gold, from: 0.6, both: true }, -1, { c: gold, from: 0.84 }); }
          return Object.assign(M, { zoom: 0.72, view: [0.1, 0.0], lid: hex('#f0d08a') });
        },
        voice: ({ soft, reed }) => ({ call: [['クォーン', [[0.4, 0, [0.9, 1.35, 1.1], soft({ fm: [6, 0.03] })]]], ['コォ', [[0.24, 0, [0.8, 1, 0.85], reed({ am: 22 })]]]],
          song: [['クォーン ルゥーン', [[0.6, 0.1, [0.8, 1.2, 1.6, 1.35], soft({ fm: [6, 0.03] })], [0.3, 0.05, [1.6, 1.8], soft()], [0.8, 0, [1.8, 2.4, 2, 1.2], soft({ fm: [6, 0.04] })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
