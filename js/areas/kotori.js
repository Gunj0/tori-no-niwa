/* ことりのへや：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'ことりのへや', base: 480,
    eggs: [
      { id: 'watage', name: 'わたげのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#fbeecb', spot: '#8cc06a' },
      { id: 'shiawase', name: 'しあわせのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#7db8f0', spot: '#fff3b0' },
    ],
    feeder: { at: [57, 86], roof: ['#cf7f8f', '#efaab5'], food: ({ millet }) => millet },
    ground: ['rugB', 'rugF'], water: [],
    zones: ({ between }) => ({
      bar: (r) => [between(r, 110, 400), 212],
      sill: (r) => [between(r, 110, 400), 350],
      shelf: (r) => [between(r, 540, 725), 230],
      chest: (r) => [between(r, 580, 750), 356],
      rugB: (r) => [between(r, 90, 560), between(r, 490, 506)],
      rugF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    }),
    /* 窓の外に空が見える。窓は壁の絵にあけた穴 */
    scene: ({ wrap, cloud, leaf }) => {
      const bulbs = Array.from({ length: 11 }, (_, i) => { const x = 40 + i * 72, t = (x % 260) / 260; return [x, 84 + 64 * t * (1 - t)]; });
      return wrap(`${cloud(120, 150, 0.7)}${cloud(300, 200, 0.5)}<path class="hill1" d="M90 300C170 262 260 268 420 290V350H90Z"/><path class="hill2" d="M90 322C200 300 320 306 420 316V350H90Z"/>${leaf(130, 316, 26, 'l1')}${leaf(388, 318, 30, 'l2')}
    <path class="wall" fill-rule="evenodd" d="M0 0H800V450H0ZM110 104V336H400V104Z"/>
    <g class="wall-dot">${Array.from({ length: 40 }, (_, i) => [440 + (i % 8) * 48 + (i >> 3) % 2 * 24, 90 + (i >> 3) * 72]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
    <path d="M110 104H400V336H110ZM255 104V336M110 220H400" class="frame"/>
    <path class="cloth" d="M66 92H142C146 190 128 270 92 330C84 338 70 338 62 332ZM444 92H368C364 190 382 270 418 330C426 338 440 338 448 332Z"/><path class="crack" d="M84 100C86 190 82 260 76 326M112 100C112 180 104 250 88 316M426 100C424 190 428 260 434 326M398 100C398 180 406 250 422 316"/>
    <path class="wood2" d="M50 84H460V94H50Z"/><path class="wood1" d="M76 346H434V360H76Z"/><path class="wood2" d="M76 356H434V362H76Z"/>
    <path d="M84 0V210M426 0V210" stroke="#b99a6a" stroke-width="4"/><path class="wood1" d="M66 208H444V219H66Z"/><path class="wood2" d="M66 215H444V219H66Z"/>
    <path class="wood2" d="M530 238L530 266L548 238ZM744 238V266L726 238Z"/><path class="wood1" d="M500 226H790V238H500Z"/>
    <path d="M758 190H790L784 226H764Z" fill="#c9744f"/><path class="stem" d="M774 192C750 176 744 196 746 240M776 190C790 170 800 200 796 262"/>${[[746, 200], [745, 222], [747, 246], [796, 214], [798, 240], [795, 266], [768, 178], [784, 174]].map(([x, y], i) => leaf(x, y, 9, i % 2 ? 'l1' : 'l2')).join('')}
    <path class="floor" d="M0 440H800V600H0Z"/><path class="crack" d="M0 478H800M0 522H800M0 568H800M150 440V478M420 440V478M690 440V478M60 478V522M560 478V522M250 522V568M720 522V568"/><path class="frame-fill" d="M0 428H800V442H0Z"/>
    <path class="wood2" d="M566 466H586V482H566ZM756 466H776V482H756Z"/><path class="wood1" d="M556 356H786V468H556Z"/><path class="wood2" d="M546 350H796V362H546Z"/><path class="crack" d="M568 372H774V410H568ZM568 418H774V458H568Z"/><circle cx="671" cy="391" r="6" fill="#f0d9a0"/><circle cx="671" cy="438" r="6" fill="#f0d9a0"/>
    <ellipse class="cloth" cx="290" cy="540" rx="270" ry="52"/><ellipse cx="290" cy="540" rx="244" ry="42" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-dasharray="14 10"/>
    <g transform="translate(40 560)"><circle r="20" fill="#f2b33d"/><path d="M-20 0C-8 -8 8 -8 20 0M0 -20C-8 -8 -8 8 0 20" stroke="#fff" stroke-width="4" fill="none"/></g>
    <path d="M0 84${[0, 1, 2, 3].map((k) => `Q${k * 260 + 130} 116 ${k * 260 + 260} 84`).join('')}" stroke="#7d6a58" stroke-width="2.5" fill="none"/>${bulbs.map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y + 7}" r="24"/><circle cx="${x}" cy="${y + 7}" r="6.5" fill="#ffe9a3"/>`).join('')}`);
    },
    track: { bpm: 108, grid: 6, key: 63, lead: 'box',
      A: ['16253625', '3---5- 8---7- 6---4- 5----- 7---5- 8---6- 9-8-6- 7-----'],
      A2: ['16254511', '3---5- 8---a- 9-8-6- 7-9--- 8---6- 7-6-5- 8----- ......'],
      B: ['44362511', 'a---8- 6-8--- 9---7- 8----- 6-8-9- b---9- a-9-8- 5-----'] },
    yard: {
      items: {
        ktMizu: { name: '水あびのおさら', note: '毎日とりかえる、きれいな水', at: [330, 594, 14], front: true, art: ({ P }) => P.bowl('#f4f7fa', '#7fa8d1') },
        ktWa: { name: 'すずのついた輪', note: 'ゆらすと、ちりんと鳴る', at: [250, 338, 8.5], art: ({ P }) => P.ring('#b99a6a', '#c98a4b', P.el(36, 40, 7, 7, '#f3c13a') + P.line('M36 42v5', '#7d5a20', 2.6)) },
        ktKagami: { name: '小さな鏡', note: 'のぞくと、だれかがいる', at: [665, 356, 9], art: ({ P }) => ['0 0 72 90', P.pa('M18 90L26 76H46L54 90Z', '#a8733f') + P.el(36, 40, 32, 38, '#c08a4e') + P.el(36, 40, 25, 31, '#cfe8f2') + P.line('M24 46L42 20M34 54L50 32', '#ffffffcc', 4)] },
        ktOrugo: { name: 'オルゴール', note: 'おなじ曲を、なんどでも', at: [635, 230, 9], art: ({ P }) => ['0 0 72 50', P.pa('M4 20H68V50H4Z', '#a8553f') + P.pa('M4 20L12 2H60L68 20Z', '#c76b50') + P.el(36, 35, 8, 8, '#f3c13a') + P.line('M10 26H62M10 45H62', '#f0d9a8', 2.4) + P.line('M68 34h8v-8', '#d9b04a', 4)] },
        ktTsumiki: { name: 'つみ木', note: '三角、四角、まる', at: [165, 598, 15], art: ({ P }) => ['0 0 120 84', P.pa('M4 48H40V84H4Z', '#e27a5f') + P.pa('M42 48H78V84H42Z', '#f2c14e') + P.pa('M80 48H116V84H80Z', '#6aa8a0') + P.pa('M24 12H60V48H24Z', '#7f9fd0') + P.pa('M62 48L82 14L102 48Z', '#e8a0b0') + P.el(60, 66, 9, 9, '#fff6dc') + P.line('M12 56V76M88 56V76', '#ffffff66', 4)] },
        ktHimawari: { name: 'ヒマワリのはち', note: '種がおいしい、大きな花', at: [560, 520, 10], art: ({ P }) => ['0 0 80 130', P.line('M40 100V34M40 100Q26 80 20 62M40 100Q56 84 62 66', '#4f8f4a', 5) + P.el(28, 90, 12, 5, '#5da657', 25) + P.el(54, 90, 12, 5, '#5da657', -25) + [[40, 26, 22], [17, 56, 15], [64, 58, 15]].map(([x, y, r]) => Array.from({ length: 10 }, (_, i) => P.el(x + r * 0.7 * Math.cos(i * 0.628), y + r * 0.7 * Math.sin(i * 0.628), r * 0.36, r * 0.24, '#f7c331', i * 36)).join('') + P.el(x, y, r * 0.52, r * 0.52, '#7a4a22')).join('') + P.pa('M20 98H60L54 130H26Z', '#c8714a') + P.pa('M16 94H64V104H16Z', '#dd8558')] },
      },
      scenes: {
        ktTomo: { name: '鏡の中のともだち', items: ['ktKagami'], time: ['hiru'], hint: '昼、ひきだしの上。もう1羽の自分に、しきりに話しかけている。', text: 'セキセイインコが、鏡の自分にあいさつしている。返事がないので、もういちど。', cast: { sekisei: [[600, 358, 'peck'], [600, 358, 'sing'], [730, 358, 'peer', 1]] }, fx: [['note', 640, 270]] },
        ktPasha: { name: 'ぱしゃぱしゃ大会', items: ['ktMizu'], time: ['asa'], hint: '朝いちばんのきれいな水。さくら色のくちばしが、まっさきに飛びこむ。', text: 'ブンチョウは、水あびが大好き。ジュウシマツは、しぶきがかからないところで順番まち。', cast: { buncho: [[330, 580, 'splash'], [235, 592, 'peer']], jushimatsu: [[235, 592, 'peer'], [330, 580, 'splash']] }, fx: [['drop', 330, 550]] },
        ktKeiko: { name: '歌のおけいこ', items: ['ktOrugo'], time: ['asa'], hint: '朝、箱から曲がながれると、黄色い歌い手がうたいだす。', text: 'カナリアは、お手本を聞いて歌をおぼえる。くり返すたびに、少しずつ上手になっていく。', cast: { kanaria: [[570, 232, 'sing'], [705, 232, 'sing', 1], [575, 232, 'sing']] }, fx: [['note', 640, 160]] },
        ktMane: { name: 'オルゴールのまね', items: ['ktOrugo'], time: ['hiru'], hint: '昼、箱はとじているのに、おなじ曲が聞こえてくる。', text: '犯人はキュウカンチョウ。人の声だけでなく、物音もそっくりにまねしてしまう。', cast: { kyukancho: [[700, 232, 'sing', 1], [700, 232, 'peer', 1], [700, 232, 'sing', 1]] }, fx: [['note', 660, 160]] },
        ktKuzushi: { name: 'つみ木くずし', items: ['ktTsumiki'], time: ['hiru'], hint: '昼、せっかくつんだのに。黄色いかんむりのいたずらっ子が来た。', text: 'キバタンは、頭がよくて、くちばしの力も強い。おもしろそうなものは、こわしてたしかめる。', cast: { kibatan: [[255, 592, 'peck', 1], [255, 592, 'wing', 1], [255, 592, 'peck', 1]] }, fx: [] },
        ktHanabira: { name: '花びらのおみやげ', items: ['ktHimawari'], time: ['hiru'], hint: '昼、大きな黄色い花のそば。細くちぎって、腰の羽にさしているのは？', text: 'コザクラインコは、巣の材料を細くちぎって、腰の羽にさしてはこぶ。とちゅうで落ちるのも、いつものこと。', cast: { kozakura: [[600, 358, 'peck', 1], [570, 420, 'peck', 1], [600, 358, 'peer']] }, fx: [['leaf', 570, 400]] },
        ktHumu: { name: '夕ぐれのハミング', items: ['ktOrugo'], time: ['yu'], hint: '夕方、箱の曲にあわせて、ほっぺの赤い鳥が口ぶえをふく。', text: 'オカメインコは、口ぶえが得意。気分がいいと、かんむりの羽も少しゆれる。', cast: { okame: [[565, 232, 'sing'], [705, 232, 'sing', 1]] }, fx: [['note', 640, 160]] },
        ktBuranko: { name: '大さわぎのブランコ', items: ['ktWa'], time: ['asa'], hint: '朝、すずが鳴りやまない。太陽みたいな色の鳥が、のっている。', text: 'コガネメキシコインコは、遊ぶのも、さわぐのも全力。すずの音も、すぐにかきけされる。', cast: { koganemekishiko: [[250, 332, 'wing'], [250, 332, 'splash', 1], [250, 332, 'wing']] }, fx: [['note', 250, 260]] },
        ktAcchi: { name: 'だんだん大きく', items: ['ktHimawari'], time: ['asa'], hint: '朝、黄色い花を見おろして、黄色いくちばしの鳥がさわいでいる。', text: 'ハイイロエボシドリの声は、だんだん速く、だんだん大きくなる。朝いちばんの笑い声みたい。', cast: { haiiroeboshi: [[640, 358, 'sing', 1], [640, 358, 'peer', 1], [640, 358, 'sing', 1]] }, fx: [] },
        ktBaransu: { name: 'つみ木のてっぺん', items: ['ktTsumiki'], time: ['asa'], hint: '朝、いちばん高い四角の上。黒いぼうしの鳥が、ぐらぐら、ぴたり。', text: 'シロハラインコは、ぴょんぴょんはねるおどけもの。あおむけにねころがって遊ぶこともある。', cast: { shiroharainko: [[147, 526, 'splash'], [147, 526, 'peer'], [147, 526, 'wing', 1]] }, fx: [['star', 147, 420]] },
        ktKazu: { name: 'いくつあるかな', items: ['ktTsumiki'], time: ['yu'], hint: '夕方、つみ木をじっと見ている、赤い尾の灰色の鳥。', text: 'ヨウムのなかには、色や形や数を言いあてた鳥もいる。ひとつ、ふたつ、みっつ…。', cast: { yomu: [[265, 592, 'peer', 1], [265, 592, 'peck', 1], [265, 592, 'peer', 1]] }, fx: [] },
        ktYume: { name: '夢の中の歌', items: ['ktOrugo'], time: ['yoru'], hint: '夜、箱の曲がとまったあと。まどべで小さな2羽がねむっている。', text: 'キンカチョウは、ねむっているあいだも、頭の中で歌をおさらいしているらしい。となりのジュウシマツも夢の中。', cast: { kinkacho: [[200, 352, 'sleep'], [200, 352, 'sleep']], jushimatsu: [[270, 352, 'sleep', 1], [270, 352, 'sleep', 1]] }, fx: [['zzz', 240, 270], ['note', 260, 250]] },
        ktYuhan: { name: '種の山わけ', items: ['ktHimawari', 'ktMizu'], time: ['yu'], hint: '夕方、大きな花の種と、きれいな水。食いしんぼうが2羽ならぶ。', text: 'オカメインコとブンチョウの夕ごはん。からをむく音だけが、ぱちぱちとひびく。', cast: { okame: [[250, 592, 'peck'], [250, 592, 'peer']], buncho: [[410, 592, 'peck', 1], [330, 580, 'splash', 1]] }, fx: [] },
        ktAoi: { name: 'ここにいた青い鳥', items: ['ktWa', 'ktKagami', 'ktHimawari'], time: ['asa'], hint: 'すずの輪と、小さな鏡と、大きな花。さがしものは、朝のまどべに。', text: 'ずっとさがしていた幸せの青い鳥は、はじめからこの部屋にいた。', cast: { aoitori: [[340, 352, 'glow', 1], [340, 352, 'glow', 1]], kanaria: [[150, 352, 'peer'], [150, 352, 'peer']] }, fx: [['star', 340, 260]] },
      },
    },
    birds: {
      sekisei: {
        name: 'セキセイインコ', r: 0,
        note: 'ふるさとはオーストラリアの草原。大きな群れでくらす。人の言葉をまねる鳥もいる。',
        zones: ['bar', 'sill', 'shelf', 'rugB'], at: [160, 212, 12],
        chick: ['#a5cf6a', '#f0eca0'], flap: ['#d9cf3e'],
        art: ({ song, pa, el, INK }) => song({ back: '#6fc043', belly: '#7fce4e', wing: '#d9cf3e', tail: 'long', tailC: '#2b5f9e', leg: '#9aa3b5',
          inside: pa('M30 8H90V52C74 60 58 56 48 46Z', '#f7e04a') + '<path d="M40 40Q48 34 52 24M36 48Q48 42 56 30M36 56Q46 52 52 44" stroke="#3a3c2c" stroke-width="2.6" fill="none"/>' + el(72, 53, 4.6, 3.6, '#5a5fc0') + el(80, 56, 2, 2, INK) + el(64, 56, 2, 2, INK),
          over: `<path d="M50 59L44 64M42 62L36 69M54 65L46 71M40 71L30 72" stroke="#3a3c2c" stroke-width="3" stroke-linecap="round"/>${el(79, 34, 3.6, 2.8, '#4a7fd0')}`, beakD: 'M79 35C87 33 91 40 86 49C84 45 82 46 79 46Q75 40 79 35Z', beak: '#e6b84a' }),
        model({ hex, parrot, ss, paint, near, K, cere }) {
          const green = hex('#58b335'), yel = hex('#f3da35'), dark = hex('#33351f');
          return parrot({
            beak: { c: hex('#d9b256') }, stand: { c: hex('#8d98ad') }, lid: hex('#e3d06a'),
            extra(m, { beakAt }) { cere(m, beakAt, hex('#4a7fd8'), hex('#1d2f5c')); },
            wing: { flight: [hex('#2f4a2c'), hex('#3a5a33')], edge: hex('#d8d25a'), covert: dark, covertEdge: hex('#e8d948') }, tail: { len: 0.95, width: 0.06, n: 7, c: (a) => (a < 0.4 ? [hex('#1f4c8c'), hex('#2f6aad')] : [hex('#3f8f5a'), hex('#d8d25a')]) },
            color: (c) => { const bars = ss(-0.1, 0.35, Math.sin(c.y * 62 + c.z * 8)); return paint(green, [yel, c.B * ss(1.2, 0.6, c.t) * ss(-0.45, -0.2, c.x)], [dark, c.B * bars * ss(-0.35, -0.1, c.x)], [yel, c.H], [dark, ss(0.05, 0.3, c.t) * bars * ss(82, 104, c.a)], [hex('#4a4fb8'), ss(-0.05, 0.1, c.t) * near((c.a - 44) / 13, (c.e + 34) / 9, 1)], [K, ss(-0.2, 0, c.t) * near((c.a - 20) / 7, (c.e + 47) / 6, 1)]); },
          });
        },
        voice: ({ raw, rep, soft }) => ({ call: [['ピュイッ', [[0.12, 0, [2.6, 3.6, 3]]]], ['ジュクッ', [[0.05, 0.03, [3.2, 2.6], raw({ am: 80 })], [0.07, 0, [2.8, 3.6]]]]],
          song: [['ジュクジュク ピュロリ', [...rep(3, [0.05, 0.03, [3.2, 2.6], raw({ am: 85 })], [0.05, 0.04, [2.8, 3.7]]), [0.13, 0.03, [2.4, 3.6]], [0.18, 0, [3.6, 2.8], { fm: [22, 0.35] }]]], ['ピーチャン', [[0.24, 0.05, [2.6, 2.8], soft()], [0.07, 0.01, [3.3, 2.7], raw({ am: 70 })], [0.2, 0, [2.6, 2.1], soft()]]]] }),
      },
      buncho: {
        name: 'ブンチョウ', r: 0,
        note: 'ふるさとはインドネシアの島。日本では江戸時代から飼われ、「手のり文鳥」でおなじみ。',
        zones: ['bar', 'sill', 'rugB', 'rugF'], at: [260, 350, 11.5],
        chick: ['#a59c98', '#ecdcd4'], flap: ['#78858f'],
        art: ({ song, INK, el, pa }) => song({ back: '#8b98a6', belly: '#d9a9a2', wing: '#78858f', tail: 'mid', tailC: INK, leg: '#eba199',
          inside: el(70, 60, 20, 8, '#8b98a6') + pa('M34 44C44 48 62 58 86 52V8H30Z', INK) + el(66, 47, 12, 7.5, '#fff'), over: '<circle cx="69" cy="37" r="5.4" fill="#e2574c"/>', beakD: 'M77 31C88 32 95 38 97 43C90 47 84 48 77 48Z', beak: '#ea6a62' }),
        model({ hex, song, V, ss, K, paint, WHITE, near }) {
          const grey = hex('#7f8c99'), wine = hex('#cf9a94'), pink = hex('#e0564f');
          return song({
            balls: [[0, -0.06, 0, 0.54, 0.45, 0.44], [0.33, 0.41, 0, 0.35, 0.32, 0.33], [-0.46, -0.16, 0, 0.37, 0.22, 0.22]],
            beak: { len: 0.22, r: 0.115, sharp: 0.72, curve: 0.02, c: (t) => V.mix(pink, hex('#f3b9ad'), ss(0.5, 1, t)), e: -8 }, eye: { r: 0.05, iris: hex('#5a1f18'), ring: hex('#e0564a') }, stand: { c: hex('#e79a92') }, lid: hex('#4a4a4e'),
            wing: { flight: [hex('#525d67'), hex('#5d6973')], edge: hex('#8d9aa6'), covert: grey, covertEdge: hex('#93a0ac') }, tail: { len: 0.62, c: () => [K] },
            color: (c) => paint(wine, [hex('#f3ece6'), ss(-0.35, -0.6, c.x)], [grey, c.B], [grey, ss(-0.55, -0.3, c.t) * ss(0.1, 0.25, c.x)], [K, ss(-0.05, 0.12, c.t)], [WHITE, ss(-0.05, 0.1, c.t) * near((c.a - 74) / 32, (c.e + 20) / 16, 1)]),
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['チュン', [[0.09, 0, [2.8, 3.6, 2.5], soft()]]], ['ピッ', [[0.06, 0, [3.1, 3.4]]]], ['キャルルル', [[0.4, 0, [2.2, 1.8], raw({ am: 30 })]]]],
          song: [['ホチョチョン ホチョチョン', rep(2, [0.12, 0.03, [1.9, 2.1], soft()], [0.06, 0.03, [3.2, 2.6]], [0.06, 0.03, [3.2, 2.6]], [0.13, 0.08, [2.8, 2.2], soft()])]] }),
      },
      jushimatsu: {
        name: 'ジュウシマツ', r: 0,
        note: '人に飼われるなかで生まれた鳥で、野生にはいない。仲よく寄りそってねむる。',
        zones: ['sill', 'shelf', 'rugF'], at: [330, 580, 11],
        chick: ['#c9a88c', '#fbf4e8'], flap: ['#8a5f43'],
        art: ({ song, pa, el }) => song({ back: '#fbf6ec', belly: '#fffdf8', wing: '#8a5f43', tail: 'mid', tailC: '#6b4632', leg: '#d9a08f',
          edge: '#e4d8c4', inside: pa('M40 34C48 16 70 12 84 26L80 34C68 32 56 38 48 50Z', '#8a5f43') + el(46, 60, 12, 10, '#a87a59') + el(74, 58, 9, 6, '#b98d6c'), beakD: 'M78 33C87 34 92 39 93 43C88 46 83 47 78 46Z', beak: '#c9bcc0' }),
        model({ hex, song, paint, ss }) {
          const brown = hex('#7d5238'), cream = hex('#fbf5e9');
          return song({
            balls: [[0, -0.05, 0, 0.53, 0.44, 0.43], [0.32, 0.38, 0, 0.33, 0.3, 0.31], [-0.45, -0.15, 0, 0.36, 0.21, 0.21]], beak: { len: 0.16, r: 0.085, sharp: 0.7, c: hex('#b9acb4') }, stand: { c: hex('#d39a8c') }, lid: hex('#c9ab92'),
            wing: { flight: [hex('#5d3c29'), hex('#6b4630')], edge: hex('#a57e60'), covert: brown, covertEdge: hex('#a57e60') }, tail: { len: 0.66, c: () => [hex('#4d3223'), brown] },
            color: (c) => { const u = Math.sin(c.p[0] * 7 + c.p[2] * 5 + 1) + Math.sin(c.p[1] * 8 - c.p[2] * 6); return paint(cream, [brown, c.B * ss(0.1, 0.5, u + 0.5)], [hex('#b58a6a'), (1 - c.B) * ss(0.9, 1.3, u) * 0.8], [brown, c.H * ss(6, 16, c.e) * ss(150, 120, c.a)], [cream, c.H * ss(125, 150, c.a)]); },
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ピピッ', rep(2, [0.05, 0.04, [3.6, 4]])], ['ジュルッ', [[0.13, 0, [2.8, 2.4], raw({ am: 48 })]]]],
          song: [['ジュクチュク ピリリ', [...rep(3, [0.05, 0.03, [2.6, 3.2], raw({ am: 60 })], [0.05, 0.03, [4, 3.3]]), [0.24, 0, [3.8, 3.4], { fm: [26, 0.4] }]]]] }),
      },
      kinkacho: {
        name: 'キンカチョウ', r: 1,
        note: 'ほおのオレンジ色はオスのしるし。若いオスは、父親の歌を手本にして歌をおぼえる。',
        zones: ['bar', 'sill', 'rugF'], at: [180, 350, 10.5],
        chick: ['#a8a39c', '#f2ece0'], flap: ['#7d7772'],
        art: ({ song, INK, el, pa }) => song({ back: '#98a0a6', belly: '#fbf8f0', wing: '#7d7772', tail: 'mid', tailC: INK, leg: '#e8894a',
          inside: el(70, 58, 18, 9, '#c3c8cb') + '<path d="M56 54Q70 60 86 54M56 59Q70 65 86 59" stroke="#3a4144" stroke-width="1.8" fill="none"/>' + pa('M56 66Q70 72 86 65V60Q70 66 56 61Z', INK) + el(60, 45, 8.5, 7, '#e8812e') + pa('M72 40L77 40L77 54L73 53Z', '#fff') + '<path d="M72 40V53M77.5 42V54" stroke="#26312f" stroke-width="2"/>' + el(46, 82, 14, 8, '#b0592c') + [[38, 80], [45, 84], [52, 80], [54, 87]].map(([x, y]) => el(x, y, 1.8, 1.8, '#fff')).join(''),
          over: '<path d="M22 65L25 73M15 68L18 76M8 71L11 78" stroke="#fff" stroke-width="2.6"/>', beakD: 'M78 32C87 33 93 38 95 43C89 46 84 47 78 47Z', beak: '#e5482f' }),
        model({ hex, song, K, WHITE, box, ss, paint, near }) {
          const grey = hex('#8d959b'), orange = hex('#df7424'), rust = hex('#a4502a');
          return song({
            balls: [[0, -0.05, 0, 0.51, 0.44, 0.43], [0.31, 0.39, 0, 0.34, 0.31, 0.32], [-0.42, -0.14, 0, 0.35, 0.21, 0.21]], zoom: 1.12, beak: { len: 0.19, r: 0.1, sharp: 0.72, c: hex('#dc3f26') }, eye: { r: 0.05, iris: hex('#8a2a1c') }, stand: { c: hex('#e5823c') }, lid: hex('#a5abb0'),
            wing: { flight: [hex('#57524d'), hex('#645e58')], edge: hex('#918a82'), covert: hex('#77716b'), covertEdge: hex('#948d85') }, tail: { len: 0.55, c: () => [K], tip: { c: WHITE, from: 0.5, to: 0.62 } },
            color: (c) => { const chest = box(c.t, -0.62, 0, 0.06) * ss(0.05, 0.2, c.x), dots = ss(0.55, 0.75, Math.sin(c.x * 30) * Math.sin(c.y * 34)); return paint(hex('#f7f2e8'), [rust, ss(0.22, 0.32, c.z) * box(c.by, -0.85, 0.15, 0.12) * ss(0.22, 0.06, c.x)], [WHITE, dots * ss(0.22, 0.32, c.z) * box(c.by, -0.85, 0.15, 0.12) * ss(0.22, 0.06, c.x)], [grey, c.B], [hex('#c2c7ca'), chest], [K, chest * ss(0.1, 0.5, Math.sin(c.y * 70)) * 0.85], [K, box(c.t, -0.66, -0.5, 0.05) * ss(0.12, 0.26, c.x)], [grey, c.H], [orange, ss(-0.05, 0.1, c.t) * near((c.a - 82) / 28, (c.e + 16) / 19, 1)], [WHITE, c.H * box(c.a, 27, 42, 2.5) * box(c.e, -46, 2, 4)], [K, c.H * (box(c.a, 21, 27, 2) + box(c.a, 42, 48, 2)) * box(c.e, -46, 2, 4)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ミャッ', [[0.09, 0, [2.6, 3, 2.4], reed({ am: 60 })]]], ['ペッ', [[0.05, 0, [2.4, 2.9], reed()]]]],
          song: [['ミミミ ミャッミャー', [...rep(3, [0.05, 0.05, [2.5, 2.8], reed()]), [0.09, 0.04, [2.8, 2.3], reed({ am: 70 })], [0.05, 0.02, [4.4, 3.8]], [0.22, 0, [2.9, 3.1, 2.4], reed({ am: 55 })]]]] }),
      },
      kanaria: {
        name: 'カナリア', r: 1,
        note: '歌の名手。名前は、先祖の鳥がすむ大西洋のカナリア諸島から。',
        zones: ['bar', 'shelf', 'sill'], at: [340, 212, 11.5],
        chick: ['#f2d766', '#fdf3bc'], flap: ['#e6b51f'],
        art: ({ song }) => song({ back: '#f6cf2e', belly: '#fbe36a', wing: '#e6b51f', bar: '#fff3b8', tail: 'fork', tailC: '#e0ad1c', leg: '#e0a090', beakD: 'M79 35L91 41L79 46Z', beak: '#efc3a4' }),
        model({ hex, song, paint, ss }) {
          const yel = hex('#f3c51f'), pale = hex('#fbe37a');
          return song({
            beak: { len: 0.15, r: 0.062, sharp: 0.75, c: hex('#eab898') }, stand: { c: hex('#dd9c8c') }, lid: hex('#f3dc84'), eye: { r: 0.05 },
            wing: { flight: [hex('#dfa91a'), hex('#e8b827')], edge: hex('#fdf0b4'), covert: hex('#eebd22'), covertEdge: hex('#fbe282') }, tail: { len: 0.74, fork: 0.15, c: () => [hex('#dca61a'), hex('#fbe282')] },
            color: (c) => paint(yel, [pale, ss(-0.2, -0.8, c.by) * 0.8], [hex('#e9b71e'), c.B * 0.6], [hex('#f8d02c'), c.H]),
          });
        },
        voice: ({ rep }) => ({ call: [['チュイ', [[0.12, 0, [3.2, 4.4]]]], ['チュッ', [[0.06, 0, [4, 3.4]]]]],
          song: [['ピーヨ ピロロロロ', [[0.2, 0.04, [3.6, 3.2]], [0.14, 0.06, [2.8, 3.6]], [0.6, 0.05, [3, 3.9], { fm: [18, 0.4] }], [0.18, 0, [4.2, 3.4]]]], ['コロコロコロ チュイチュイ', [[0.6, 0.06, [2.1, 2.5], { fm: [15, 0.25], am: 15 }], ...rep(3, [0.1, 0.05, [3.2, 4.6]])]]] }),
      },
      kozakura: {
        name: 'コザクラインコ', r: 1,
        note: 'ふるさとはアフリカ南西部。メスは、巣の材料を腰の羽にはさんで運ぶ。',
        zones: ['bar', 'shelf', 'chest'], at: [600, 230, 12.5],
        chick: ['#8fc070', '#f2c8a8'], flap: ['#3f9a3e'],
        art: ({ song, pa, el }) => song({ back: '#5fb445', belly: '#8acb55', wing: '#3f9a3e', tail: 'short', tailC: '#3a8fc0', leg: '#a3a6a8',
          inside: pa('M60 12C76 12 88 24 88 44V58C74 64 60 58 58 46C58 34 56 24 60 12Z', '#f08a74') + pa('M58 14C72 12 84 20 88 32C76 26 66 26 58 30Z', '#e4452f') + el(34, 66, 10, 8, '#4aa8d8'), over: '<circle cx="69" cy="37" r="5.4" fill="#fbeee4"/>', beakD: 'M79 31C89 30 95 38 90 51C87 46 84 47 79 47Q74 39 79 31Z', beak: '#ecdcb0' }),
        model({ hex, parrot, paint, ss }) {
          const green = hex('#4fa336'), pink = hex('#ee8570'), red = hex('#da3a28');
          return parrot({
            balls: [[0, -0.1, 0, 0.46, 0.47, 0.43], [0.18, 0.42, 0, 0.38, 0.35, 0.35], [-0.28, -0.36, 0, 0.3, 0.27, 0.26]], beak: { len: 0.14, r: 0.13, hook: 0.13, c: hex('#e6d3a0') }, eye: { r: 0.056, ring: hex('#f7ebe0') }, stand: { c: hex('#9a9da0') }, lid: hex('#e9a08c'),
            wing: { flight: [hex('#2f4a34'), hex('#365a3a')], edge: hex('#4f9a44'), covert: hex('#439038'), covertEdge: hex('#6cb84a') }, tail: { len: 0.4, width: 0.08, c: (a) => (a > 0.5 ? [hex('#3f9a4a')] : [hex('#2f86bd')]), tip: { c: hex('#58b0dc'), from: 0.8 } },
            color: (c) => paint(hex('#86c44c'), [green, c.B], [hex('#3f9fd4'), c.B * ss(-0.28, -0.4, c.x)], [green, c.H], [pink, ss(-0.3, -0.05, c.t) * ss(100, 78, c.a)], [red, c.H * ss(14, 26, c.e) * ss(104, 84, c.a)]),
          });
        },
        voice: ({ reed, rep, raw }) => ({ call: [['ピチッ', [[0.07, 0, [3.8, 4.6, 3.4], reed()]]], ['チャッチャッ', rep(2, [0.07, 0.06, [3.4, 2.8], raw({ am: 90 })])]],
          song: [['ピチピチ ピィーッ', [...rep(4, [0.05, 0.05, [3.6, 4.4], reed()]), [0.24, 0, [3.6, 4.6, 4], reed({ am: 80 })]]]] }),
      },
      okame: {
        name: 'オカメインコ', r: 2,
        note: '名前はインコでも、オウムのなかま。冠羽の立て方で、気持ちがわかる。',
        zones: ['bar', 'chest', 'rugB'], at: [240, 212, 15],
        chick: ['#d6d3b4', '#f7efa8'], flap: ['#868c90'],
        art: ({ song, pa, el }) => song({ back: '#a3a8ab', belly: '#b6babc', wing: '#868c90', bar: '#fff', tail: 'long', tailC: '#73797d', leg: '#7a7472',
          under: '<g fill="none" stroke="#f3dc55" stroke-width="4.6" stroke-linecap="round"><path d="M64 20C60 8 52 0 42 -4"/><path d="M58 21C54 11 46 5 36 3"/><path d="M53 24C48 16 42 12 34 11"/></g>',
          inside: pa('M50 8H90V50C76 56 62 54 54 44C50 34 48 20 50 8Z', '#f7e673') + el(63, 48, 7.4, 6.4, '#ee7a35'), over: el(79.6, 33, 3.6, 2.9, '#aaa6a8') + el(80.6, 32.8, 0.9, 0.9, '#3c3a3c'), beakD: 'M79 33C87 32 91 40 87 49C84 45 82 46 79 46Q74 39 79 33Z', beak: '#8e8f92' }),
        model({ hex, parrot, WHITE, V, paint, ss, near, cere }) {
          const grey = hex('#92989c'), yel = hex('#f3df5c');
          return parrot({
            zoom: 0.86, view: [0.12, 0.02], beak: { c: hex('#85868a') }, stand: { c: hex('#77706e') }, lid: hex('#e6dc9a'),
            wing: { flight: [hex('#5d6367'), hex('#686f73')], edge: hex('#8a9195'), covert: [WHITE, hex('#eceeee')], covertEdge: hex('#d3d7d9') }, tail: { len: 1.05, width: 0.065, c: () => [hex('#5f666a'), hex('#8d9498')] },
            extra(m, { hc, beakAt }) { cere(m, beakAt, hex('#a9a5a6'), hex('#3c3a3c'), [0.048, 0.032]); for (let i = 0; i < 9; i++) { const k = i / 8, s = (i % 3 - 1) * 0.03; m.feather((t) => ({ p: V.add(hc, [0.16 - 0.26 * k - (0.3 - 0.06 * k) * t * t - 0.05 * t, 0.27 - 0.03 * k + (0.44 - 0.2 * k) * t - 0.04 * t * t, s * (1 + t)]), n: V.norm([-1, 0.3, s * 9]) }), 0.046, yel, { c: hex('#cfc67c'), from: 0.6, both: true }, 1); } },
            color: (c) => paint(grey, [hex('#a9aeb1'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.02, 0.25, c.t) * ss(122, 96, c.a)], [hex('#e8692a'), ss(-0.05, 0.1, c.t) * near((c.a - 76) / 22, (c.e + 16) / 17, 1)]),
          });
        },
        voice: ({ soft }) => ({ call: [['ピュイ', [[0.2, 0, [1.9, 2.9], soft()]]], ['ホヒョ', [[0.09, 0.02, [1.6, 1.9], soft()], [0.12, 0, [2.6, 2.1], soft()]]]],
          song: [['ピーヒョロ ピュイー', [[0.26, 0.03, [2.3, 2.4]], [0.13, 0.02, [2.9, 2.2]], [0.12, 0.09, [2.1, 2.6]], [0.36, 0, [1.9, 3, 2.7]]]]] }),
      },
      kyukancho: {
        name: 'キュウカンチョウ', r: 2,
        note: '人の声まねがとてもじょうず。目の下から後ろ頭へ、黄色いひだがある。',
        zones: ['chest', 'shelf', 'rugB'], at: [700, 356, 15],
        chick: ['#4c4a5c', '#86849a'], flap: ['#1c1b2c'],
        art: ({ song }) => song({ back: '#25233a', belly: '#2d2b47', wing: '#1c1b2c', bar: '#fff', tail: 'short', tailC: '#1c1b2c', leg: '#f0b52c',
          inside: '<path d="M52 24C56 30 58 38 56 46" stroke="#5a4f8f" stroke-width="4" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#8478b8"/><path d="M71 45C62 50 54 46 47 36" stroke="#f5c431" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M57 48C55 53 51 54 48 51" stroke="#f5c431" stroke-width="5" stroke-linecap="round" fill="none"/>', beakD: 'M77 33C88 33 97 38 101 44C94 47 86 48 77 47Z', beak: '#f08a2c' }),
        model({ hex, bird, V, ss, WHITE, polar, onSurface, KIND, paint }) {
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
        voice: ({ raw, reed }) => ({ call: [['ヒュー', [[0.34, 0, [1.4, 2.5, 1.7]]]], ['ギャッ', [[0.11, 0, [1.7, 1.3], raw({ am: 60 })]]]],
          song: [['オハヨウ', [[0.14, 0.02, [0.42, 0.45], reed()], [0.13, 0.02, [0.5, 0.56], reed()], [0.36, 0, [0.58, 0.5, 0.4], reed()]]], ['キュウチャン ヒュー', [[0.24, 0.05, [0.7, 0.62], reed()], [0.2, 0.12, [0.6, 0.44], reed()], [0.36, 0, [1.5, 2.6, 1.8]]]]] }),
      },
      koganemekishiko: {
        name: 'コガネメキシコインコ', r: 1,
        note: '太陽のような黄色とオレンジ色のインコ。名前に「メキシコ」とつくが、ふるさとは南アメリカの北東部。',
        zones: ['bar', 'shelf', 'chest'], at: [560, 230, 13],
        chick: ['#c9cf6a', '#f3e39a'], flap: ['#f0b81f'],
        art: ({ song, el, pa }) => song({ back: '#f8c62c', belly: '#f79a2a', wing: '#f0b81f', bar: '#5aa83e', tail: 'long', tailC: '#6f9a3a', leg: '#9a8f88',
          inside: el(66, 34, 24, 18, '#f58a26') + pa('M34 24C44 14 60 12 74 18C62 22 50 30 40 42Z', '#fbd342') + '<path d="M52 66q5 3 10 0M62 74q5 3 10 0M52 82q5 3 10 0" stroke="#fbc94a" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
          over: `${pa('M22 72C28 64 36 60 42 60C40 66 34 73 22 72Z', '#3f8f3c')}${pa('M22 72L30 68L31 73Z', '#2c5fae')}<circle cx="69" cy="37" r="6.6" fill="#fbf6ea"/>`, beakD: 'M78 31C89 30 95 39 90 52C86 46 83 47 78 47Q73 39 78 31Z', beak: '#2e2c2c' }),
        model({ hex, parrot, ss, paint, near }) {
          const yellow = hex('#f3bd22'), orange = hex('#ee7a1c'), green = hex('#3f8f38'), blue = hex('#274f9c');
          return parrot({
            beak: { len: 0.12, r: 0.108, hook: 0.13, c: hex('#262527') }, eye: { r: 0.048, iris: hex('#3b2a20'), ring: hex('#f6f1e6') }, stand: { c: hex('#8f8680') }, lid: hex('#f2ede2'), zoom: 0.86, view: [0.0, -0.06],
            wing: { flight: [blue, hex('#33609f')], edge: green, covert: [yellow, hex('#eab01c')], covertEdge: hex('#fbdc62'), inner: green, innerEdge: hex('#8cc04a') }, tail: { len: 0.98, width: 0.07, spread: 0.014, c: (a) => (a < 0.35 ? [hex('#5f8f34'), hex('#8aa83c')] : [hex('#3f6f9a')]), tip: { c: blue, from: 0.75 } },
            color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.z * 22) * Math.sin(c.y * 20 + c.x * 8)); return paint(yellow, [orange, ss(0.0, 0.12, c.x) * ss(0.25, -0.1, c.t) * (0.55 + 0.45 * s)], [hex('#fbd23c'), c.H * 0.8], [orange, ss(0.15, 0.4, c.t) * near((c.a - 48) / 50, (c.e + 4) / 30, 1) * 0.95]); },
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['キィッ', [[0.16, 0, [2.2, 2.9, 2.1], raw({ am: 75 })]]], ['キュイ', [[0.14, 0, [1.9, 2.8], reed({ am: 45 })]]]],
          song: [['キィーキィー キャッキャッ', [...rep(2, [0.28, 0.06, [2.1, 3, 2.3], raw({ am: 70 })]), ...rep(3, [0.11, 0.06, [2.5, 3, 2.2], raw({ am: 80 })])]]] }),
      },
      shiroharainko: {
        name: 'シロハラインコ', r: 2,
        note: 'ふるさとはアマゾンの森。あそぶのが大好きで、あおむけにころがったり、ぴょんぴょんはねたりする。',
        zones: ['sill', 'rugB', 'rugF', 'chest'], at: [300, 350, 13],
        chick: ['#c9d79a', '#fbf4dc'], flap: ['#3d8c36'],
        art: ({ song, pa, el }) => song({ back: '#4fa33c', belly: '#fdf8ea', wing: '#3d8c36', bar: '#86c95f', tail: 'short', tailC: '#4fa33c', leg: '#e2b6a0',
          inside: pa('M32 40C46 46 62 58 88 50V8H28Z', '#fbd650') + pa('M34 40C44 40 56 38 66 26C74 24 84 26 88 30V6H28Z', '#f2913a') + el(50, 90, 15, 11, '#f6c93c'),
          over: '<circle cx="69" cy="37" r="5.8" fill="#f7d9c6"/>', beakD: 'M78 31C89 30 95 39 90 52C86 46 83 47 78 47Q73 39 78 31Z', beak: '#ecd3bb' }),
        model({ hex, parrot, paint, ss }) {
          const green = hex('#3f9434'), white = hex('#fbf5e6'), yellow = hex('#f7cb3c'), orange = hex('#ee8730');
          return parrot({
            beak: { len: 0.12, r: 0.105, hook: 0.12, c: hex('#e4c8ae') }, eye: { r: 0.05, iris: hex('#a8452c'), ring: hex('#f0cdb8') }, stand: { c: hex('#d9a78f') }, lid: hex('#f3b98e'),
            wing: { flight: [hex('#2a4f86'), hex('#336092')], edge: green, covert: green, covertEdge: hex('#7cc05a') }, tail: { len: 0.42, width: 0.08, c: () => [green, hex('#6fb552')] },
            color: (c) => paint(white, [yellow, ss(-0.35, -0.6, c.y)], [green, ss(0.02, -0.12, c.x) * ss(0.3, 0.12, c.t)], [yellow, ss(0.12, 0.3, c.t)], [orange, ss(0.2, 0.42, c.t) * ss(-2, 12, c.e + 24 * ss(80, 130, c.a))]),
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['ピィッ', [[0.14, 0, [2.4, 3.2, 2.7], soft()]]], ['キュッ', [[0.09, 0, [2, 2.7], reed({ am: 40 })]]]],
          song: [['ピィーヨ ピッピッ キュルル', [[0.24, 0.02, [2.4, 3.3], soft()], [0.18, 0.08, [3.1, 2.3], soft()], ...rep(2, [0.09, 0.06, [2.9, 3.3], soft()]), [0.3, 0, [2.6, 2], reed({ am: 38 })]]]] }),
      },
      haiiroeboshi: {
        name: 'ハイイロエボシドリ', r: 2,
        note: '西アフリカの林や庭にすむ。黄色いくちばしで、イチジクなどの木の実を食べる。声はだんだん速く、大きくなる。',
        zones: ['bar', 'shelf', 'chest'], at: [650, 356, 17],
        chick: ['#5d4d44', '#a89c92'], flap: ['#77736f'],
        art: ({ song, pa }) => song({ back: '#8f8b87', belly: '#ece7df', wing: '#77736f', bar: '#aba6a0', tail: 'long', tailC: '#35322f', leg: '#4a4745',
          under: '<g fill="none" stroke-linecap="round" stroke-width="4"><path d="M58 21C52 14 46 11 39 10M50 25C44 19 38 17 31 18M44 32C38 28 32 27 26 30M40 41C35 38 30 38 25 42" stroke="#4d3b31"/><path d="M54 23C48 16 42 14 35 14M47 28C41 23 35 22 28 24" stroke="#948a80" stroke-width="2.4"/></g>',
          inside: pa('M28 8H90V58C82 64 66 64 56 58C48 54 40 52 34 50Z', '#4d3b31') + '<path d="M44 38l5 -5M46 47l5 -4M54 30l4 -5M55 40l4 -4M54 51l4 -4M63 56l3 -5M72 57l2 -5" stroke="#b3a89c" stroke-width="1.8" stroke-linecap="round"/><path d="M58 67v5M66 68v5M74 67v5M54 76v5M62 77v5M70 77v5M59 85v4M67 85v3" stroke="#6b5649" stroke-width="2.4" stroke-linecap="round"/>', beakD: 'M78 34C87 32 93 38 92 47C88 43 84 45 78 45Z', beak: '#edc23c' }),
        model({ hex, song, V, ss, paint }) {
          const grey = hex('#8c8884'), brown = hex('#4a382e'), silver = hex('#b5aa9e'), pale = hex('#ece7dd');
          return song({
            balls: [[0, -0.08, 0, 0.54, 0.4, 0.38], [0.38, 0.5, 0, 0.27, 0.25, 0.25], [0.26, 0.2, 0, 0.27, 0.32, 0.26], [-0.46, -0.16, 0, 0.36, 0.22, 0.21]], neck: [0.26, 0.16, 0], zoom: 0.84, view: [-0.02, 0.12],
            beak: { len: 0.16, r: 0.085, hook: 0.06, curve: 0.03, sharp: 0.45, c: hex('#e9bd36') }, eye: { iris: hex('#3a2f28') }, stand: { c: hex('#3d3b3a'), r: 0.03 }, lid: hex('#6b574a'),
            wing: { flight: [hex('#3b3735'), hex('#45413e')], edge: hex('#7d7772'), covert: [hex('#7f7a76'), hex('#8c8783')], covertEdge: hex('#aca7a1') }, tail: { len: 1.15, width: 0.085, c: () => [hex('#2f2c2a'), hex('#4c4845')] },
            extra(m, { hc }) { for (let i = 0; i < 28; i++) { const k = (i % 7) / 3 - 1, r = Math.floor(i / 7); m.feather((t) => ({ p: V.add(hc, [-0.02 - 0.07 * r - 0.22 * t, 0.22 - 0.075 * r - 0.05 * k * k + (0.17 - 0.06 * r) * t - 0.08 * t * t, k * (0.11 + 0.02 * r + 0.08 * t)]), n: V.norm([-0.7, 0.7, k]) }), 0.03, brown, { c: silver, from: 0.6, both: true }, 1); } }, // 後ろ頭の、ぼさぼさのかんむり
            color: (c) => {
              const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.25, 0.7, Math.sin(w * 22)) * ss(-0.7, 0, Math.sin(c.y * 19 + 1.5 * Math.cos(w * 11))), neck = ss(-0.02, 0.2, c.t);
              return paint(pale, [hex('#6b5649'), s * 0.9], [grey, c.B], [brown, c.B * s * 0.4], [brown, neck], [silver, neck * (1 - c.H * ss(80, 40, c.a)) * ss(0.45, 0.85, Math.sin(c.z * 34 + Math.sin(c.y * 11)) * Math.sin(c.y * 27 + c.x * 12)) * 0.75]);
            },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['コウッ', [[0.16, 0, [0.75, 1.15, 0.8], raw({ am: 40 })]]], ['コウコウッ', rep(2, [0.13, 0.08, [0.8, 1.2, 0.85], raw({ am: 40 })])]],
          song: [['コウ コウ コウコウコウッ', [0, 1, 2, 3, 4, 5, 6].map((i) => [0.18 - i * 0.012, 0.2 - i * 0.026, [0.72 + i * 0.04, 1.1 + i * 0.06, 0.78 + i * 0.04], raw({ am: 40, v: 0.45 + i * 0.09 })])]] }),
      },
      yomu: {
        name: 'ヨウム', r: 3,
        note: 'アフリカの森にすむ、かしこい鳥。色や数を言葉で答えた「アレックス」が有名。',
        zones: ['chest', 'bar', 'rugF'], at: [620, 356, 17],
        chick: ['#b3b8bc', '#e6e8e9'], flap: ['#6d757c'],
        art: ({ song, el }) => song({ back: '#8c949b', belly: '#aab1b6', wing: '#6d757c', tail: 'mid', tailC: '#d8322b', leg: '#6d7276',
          inside: el(72, 38, 13, 11, '#f0f1f0') + '<path d="M54 60q5 5 10 0t10 0t10 0M46 68q5 5 10 0t10 0t10 0t10 0M50 76q5 5 10 0t10 0t10 0M46 30q4 5 8 0M42 40q5 5 10 0M40 50q5 5 10 0t10 2" stroke="#dfe3e5" stroke-width="2.2" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#f3e39a"/>', beakD: 'M79 30C91 29 97 39 92 54C88 47 84 48 79 48Q74 39 79 30Z', beak: '#2b2e31' }),
        model({ hex, parrot, ss, paint, near }) {
          const grey = hex('#7d868e'), pale = hex('#c9ced1'), red = hex('#cf2a22');
          return parrot({
            zoom: 0.96, beak: { len: 0.18, r: 0.14, hook: 0.17, curve: 0.06, c: hex('#26282b') }, eye: { r: 0.046, iris: hex('#ece09a') }, stand: { c: hex('#5f6468'), r: 0.034, toe: 1.4 }, lid: hex('#d9dcdc'),
            wing: { flight: [hex('#454c52'), hex('#50585e')], edge: hex('#6d767d'), covert: [hex('#737c84'), grey], covertEdge: hex('#a3abb1') }, tail: { len: 0.46, width: 0.1, c: () => [red, hex('#e0483c')] },
            color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.y * 34 + Math.sin(c.a * 0.2)) * Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 12)); return paint(grey, [hex('#aab1b5'), ss(0, -0.8, c.by) * 0.6], [pale, s * 0.55 * ss(-0.8, -0.2, c.t)], [red, ss(-0.44, -0.54, c.x)], [hex('#f1f1ee'), ss(0.1, 0.3, c.t) * near((c.a - 38) / 34, (c.e - 2) / 24, 1)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ヒュイッ', [[0.18, 0, [1.3, 2.4]]]], ['クァッ', [[0.12, 0, [1.2, 0.9], reed({ am: 50 })]]]],
          song: [['モシモシ', rep(2, [0.13, 0.02, [0.46, 0.5], reed()], [0.13, 0.05, [0.56, 0.48], reed()])], ['ヒュー ヒュイ', [[0.4, 0.08, [1.5, 1.4]], [0.3, 0, [1.4, 2.6]]]]] }),
      },
      kibatan: {
        name: 'キバタン', r: 3,
        note: 'オーストラリアなどにすむ大きなオウム。黄色い冠羽を、おうぎのように広げる。',
        zones: ['chest', 'shelf', 'rugB'], at: [700, 230, 18.5],
        chick: ['#f2ecc8', '#fffdf0'], flap: ['#eef1f2'],
        art: ({ song, el }) => song({ back: '#fff', belly: '#fff', wing: '#eef1f2', tail: 'short', tailC: '#f6efc0', leg: '#6d7276',
          under: '<g fill="none" stroke="#f6cf2e" stroke-width="6" stroke-linecap="round"><path d="M66 20C62 6 52 -4 38 -8"/><path d="M60 21C54 10 44 3 31 1"/><path d="M54 24C48 16 40 11 29 11"/></g>',
          edge: '#cfdae2', inside: el(60, 48, 8, 6, '#fbf0b0'), beakD: 'M79 28C94 28 99 39 93 55C89 48 85 49 79 49Q73 38 79 28Z', beak: '#34383b' }),
        model({ hex, parrot, V, paint, ss, near }) {
          const yel = hex('#f3c820'), snow = hex('#fbfbf8');
          return parrot({
            zoom: 0.84, view: [0.06, 0.12], fur: [0.1, 0.06], beak: { len: 0.19, r: 0.15, hook: 0.18, curve: 0.06, c: hex('#2c2f32') }, eye: { r: 0.05, iris: hex('#2a1a14'), ring: hex('#e8eaea') }, stand: { c: hex('#5a5f63'), r: 0.036, toe: 1.45 }, lid: hex('#e6e8e8'),
            wing: { flight: [snow, hex('#f1f2ee')], edge: hex('#e0e4e4'), covert: snow, covertEdge: hex('#e6e9e8') }, tail: { len: 0.46, width: 0.1, c: () => [snow, hex('#f8efbc')] },
            extra(m, { hc }) { for (let i = 0; i < 11; i++) { const k = i / 10, s = (i % 3 - 1) * 0.04; m.feather((t) => ({ p: V.add(hc, [0.16 - 0.34 * k - (0.12 + 0.26 * k) * t - 0.16 * t * t, 0.28 - 0.06 * k + (0.56 - 0.32 * k) * t + 0.06 * t * t, s * (1 + t)]), n: V.norm([-1, 0.4, s * 8]) }), 0.075, yel, { c: hex('#fbe37a'), from: 0.6, both: true }, 1); } },
            color: (c) => paint(snow, [hex('#dfe4e6'), ss(0, -0.8, c.by) * 0.5], [hex('#f8eca8'), ss(0, 0.15, c.t) * near((c.a - 92) / 22, (c.e + 14) / 16, 1) * 0.8]),
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['ギャー', [[0.34, 0, [1.4, 1.9, 1.1], raw({ am: 60 })]]], ['クワッ', [[0.12, 0, [1.1, 1.5, 0.9], reed()]]]],
          song: [['ギャーッ ギャーッ', rep(2, [0.4, 0.12, [1.4, 2, 1.1], raw({ am: 55 })])]] }),
      },
      aoitori: {
        name: 'あおいとり', r: 4,
        note: '遠くまでさがしに行った幸せの青い鳥は、家の中にいた。メーテルリンクの劇のお話。',
        zones: ['bar', 'sill', 'chest'], at: [380, 212, 14],
        chick: ['#8fc4f5', '#eaf6ff'], flap: ['#1f5fc4'],
        art: ({ song, el }) => `<circle cx="54" cy="54" r="50" fill="#a9d8ff" fill-opacity=".2"/>` + song({ back: '#2f7fe0', belly: '#bfe3ff', wing: '#1f5fc4', bar: '#fff3b0', tail: 'mid', tailC: '#1f5fc4', leg: '#7a86b0',
          under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C12 66 -2 56 -8 42C-10 34 0 32 1 40" stroke="#5aa8f5"/><path d="M30 74C12 82 -4 80 -12 70C-16 62 -6 58 -3 66" stroke="#2f7fe0"/></g>',
          inside: el(74, 50, 9, 6, '#dff1ff') + '<path d="M56 68q5 5 10 0t10 0t10 0M54 78q5 5 10 0t10 0t10 0" stroke="#7dbdf5" stroke-width="2.4" fill="none"/>',
          over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M60 19C56 8 48 4 42 8" stroke="#5aa8f5"/><path d="M66 18C66 6 58 -2 50 0" stroke="#2f7fe0"/></g><path d="M94 14l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3ZM12 22l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2ZM98 70l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2Z" fill="#ffe27a"/>', beakD: 'M79 36L91 41L79 45Z', beak: '#f2b63c' }),
        model({ hex, song, V, ss, paint }) {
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
        voice: ({ soft }) => ({ call: [['ルリン', [[0.1, 0.02, [2.35, 2.35], soft()], [0.28, 0, [3.14, 3.14], soft()]]], ['ピルル', [[0.24, 0, [3.6, 4.2], { fm: [20, 0.3] }]]]],
          song: [['ルリルリ ルリーン', [2.09, 2.64, 2.35, 3.14, 2.64, 3.95].map((f, i) => [i > 4 ? 0.55 : 0.13, 0.02, [f, f], soft({ fm: [6, 0.02] })])]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
