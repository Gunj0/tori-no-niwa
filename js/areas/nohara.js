/* のはら：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'のはら', base: 1400,
    eggs: [
      { id: 'tsukushi', name: 'つくしのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#e6d9a8', spot: '#7d9a45' },
      { id: 'kogane', name: 'こがねのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f2c230', spot: '#c4452f' },
    ],
    feeder: { at: [56, 88], roof: ['#9a7b2f', '#cfae4e'], food: ({ millet }) => millet },
    ground: ['grassB', 'grassF'], water: [],
    zones: ({ between }) => ({
      nireUp: (r) => { const x = between(r, 530, 690); return [x, 226 + (x - 510) * 0.07]; },
      nireLow: (r) => { const x = between(r, 590, 700); return [x, 350 + (x - 570) * 0.08]; },
      mound: (r) => [between(r, 90, 230), 383],
      fence: (r) => [between(r, 330, 550), 416],
      grassB: (r) => [between(r, 90, 560), between(r, 490, 506)],
      grassF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    }),
    /* 畑のある草原。左に古い塚、右にニレの木 */
    scene: ({ wrap, cloud, tuft, leaf }) => wrap(`<circle class="sun" cx="420" cy="96" r="34"/>${cloud(110, 70)}${cloud(500, 130, 0.7)}<path class="hill1" d="M0 380C120 300 260 320 380 360C520 290 660 300 800 350V600H0Z"/><path class="hill2" d="M0 400C200 372 420 384 800 384V600H0Z"/>
    <path class="ground" d="M0 426C240 408 520 412 800 420V600H0Z"/><path style="fill:var(--sand)" d="M300 420L548 416L640 466L286 474Z"/><g class="stem" style="stroke-width:3.5">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${318 + i * 31} 420L${312 + i * 43} 470"/>`).join('')}</g><path class="hill2" d="M560 414L800 410V444L640 454Z"/><path class="ripple" d="M610 426h60M690 432h70M650 442h50"/>
    <path class="hill2" d="M0 486C16 410 60 378 104 378H226C262 378 306 412 326 486Z"/><path d="M0 486C16 410 60 378 104 378H226C262 378 306 412 326 486" class="tuft" style="stroke-width:3"/><path class="rock2" d="M34 410L38 366Q48 356 58 366L62 410Z"/><path class="rock1" d="M28 408H68V418H28Z"/>${tuft(104, 382)}${tuft(236, 386)}${tuft(170, 440)}
    <path class="wood2" d="M330 410h12v72h-12ZM400 410h12v72h-12ZM470 410h12v72h-12ZM540 410h12v72h-12Z"/><path class="wood1" d="M316 412H566V422H316ZM316 440H566V449H316Z"/>
    <path class="wood2" d="M632 372h7v90h-7ZM604 392h64v6h-64Z"/><path d="M606 388H666L662 426H610Z" fill="#c9654a" fill-opacity=".85"/><circle cx="635" cy="372" r="13" fill="#f3e3c4"/><path d="M612 368Q635 336 658 368Z" fill="#d8b35e"/><path d="M630 372v2M640 372v2M631 379q4 3 8 0" stroke="#4a3a2c" stroke-width="2" fill="none"/>
    <g class="bark"><path d="M728 600C742 480 736 260 744 60H792C790 240 792 460 800 600Z"/><path d="M750 246C680 236 600 232 510 224C505 224 505 233 510 235C600 246 690 264 750 292Z"/><path d="M750 366C700 358 640 354 574 348C569 348 569 357 574 359C640 368 700 382 750 408Z"/></g>
    ${leaf(690, 40, 66, 'l1')}${leaf(780, 20, 90, 'l1')}${leaf(740, 96, 48, 'l2')}${leaf(630, 20, 40, 'l2')}${leaf(796, 130, 44, 'l1')}${leaf(508, 222, 16, 'l2')}${leaf(524, 210, 11, 'l1')}${leaf(572, 346, 14, 'l1')}${leaf(724, 226, 20, 'l2')}${leaf(730, 350, 16, 'l2')}
    ${[[30, 530], [150, 524], [250, 530], [360, 512], [590, 506], [700, 500], [500, 596], [180, 598], [330, 598]].map(([x, y]) => tuft(x, y)).join('')}<g class="flowers">${[[60, 548], [120, 590], [212, 540], [300, 520], [404, 592], [520, 520], [640, 488], [690, 520], [780, 500]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${['#f6c945', '#e58ab8', '#fff'][i % 3]}"/><circle cx="${x}" cy="${y}" r="2.4" fill="${i % 3 === 2 ? '#f6c945' : '#fff'}"/>`).join('')}</g>`),
    track: { bpm: 92, grid: 6, key: 65, lead: 'flute',
      A: ['14561451', '5-6-8- b---a- 9-7-5- 6---8- a-9-8- 6---8- 9-a-9- 8-----'],
      A2: ['14561451', '5-6-8- b---a- 9-7-5- 6---8- a-9-8- 6-8-b- 9---7- 8-----'],
      B: ['46254655', 'b-a-8- 6---8- 9-8-6- 7---5- b-a-8- a---8- 9-a-9- 7---5-'] },
    yard: {
      items: {
        nhTanpo: { name: 'タンポポ', note: '花と綿毛が、いっしょにゆれる', at: [120, 600, 16], art: ({ P }) => P.flowers('#4f8f4a', (x, y) => (Math.round(x) % 3 ? P.petals(x, y, 6, '#f7cf35', '#f0b21e') : P.el(x, y, 10, 10, '#ffffffcc') + P.el(x, y, 3, 3, '#c9b48a'))) },
        nhSusuki: { name: 'ススキ', note: '夕日で金色になる', at: [575, 534, 11], art: ({ P }) => P.stalks('#8f9a4a', '#a8a552', (x, y) => P.line(`M${x} ${y + 26}Q${x - 2} ${y + 8} ${x + 7} ${y}M${x} ${y + 26}Q${x + 2} ${y + 12} ${x + 13} ${y + 8}M${x} ${y + 26}Q${x - 5} ${y + 12} ${x - 4} ${y + 2}`, '#efe0b4', 5)) },
        nhSuna: { name: '砂場', note: 'さらさらの、かわいた砂', at: [360, 598, 16], art: ({ P }) => P.puddle('#d9c28d', '#e8d6a8', null, P.line('M36 14q14 5 28 0M60 21q14 4 30 0', '#c4aa70', 2.4)) },
        nhWara: { name: 'わらの山', note: 'お日さまのにおい', at: [215, 524, 17], art: ({ P }) => P.mound('#e2bf62', '#c9a244', '#e2bf62', P.line('M40 40l16 -14M60 60l20 -10M92 34l18 12M50 74l22 -8M100 66l22 6M74 22l16 4M20 70l12 -14', '#f4dc93', 3.4)) },
        nhIwa: { name: '大きな石', note: '見はり台にも、舞台にも', at: [240, 598, 14], art: ({ P }) => P.rock('#9a958b', '#7c776e', '#b5b0a5', P.el(120, 20, 22, 6, '#7ea14f')) },
        nhKui: { name: 'とがったくい', note: '先がするどい、古いくい', at: [320, 520, 5], art: ({ P }) => P.post('#93755a', '#745a43', P.pa('M9 10L20 -14L31 10Z', '#a98a6b') + P.line('M9 40L-4 28M31 60L44 48', '#745a43', 4)) },
      },
      scenes: {
        nhSora: { name: '空へのぼる歌', items: ['nhTanpo'], time: ['asa'], hint: '朝、黄色い花のあいだから、歌いながらまっすぐ空へ。', text: 'ヒバリは、羽ばたきながら空高くのぼって歌う。小さな点になっても、歌は聞こえてくる。', cast: { hibari: [[170, 592, 'sing'], [200, 330, 'wing'], [220, 210, 'wing'], [170, 592, 'peer']] }, fx: [['note', 200, 330]] },
        nhFude: { name: '一筆啓上', items: ['nhKui'], time: ['asa'], hint: '朝、くいの先で、手紙の書きだしを読みあげる小鳥。', text: 'ホオジロの歌は「一筆啓上つかまつりそうろう」と聞こえるという。さて、だれへの手紙だろう。', cast: { hoojiro: [[320, 394, 'sing'], [320, 394, 'sing', 1]] }, fx: [['note', 320, 310]] },
        nhHaya: { name: 'はやにえの夕べ', items: ['nhKui'], time: ['yu'], hint: '夕方、とがったところに、なにかをさしている鳥がいる。', text: 'モズは、つかまえた虫を枝先にさしてとっておく。これを「はやにえ」という。', cast: { mozu: [[320, 394, 'peck'], [320, 394, 'peer', 1], [320, 394, 'peck']] }, fx: [] },
        nhKen: { name: 'ケーン、ばたたっ', items: ['nhIwa'], time: ['asa'], hint: '朝、大きな石の舞台で、ひと声鳴いて翼をうちならす。', text: 'キジは「ケーン」と鳴いて、翼でばたたっと音をたてる。「ほろ打ち」とよばれる、なわばりの合図。', cast: { kiji: [[240, 556, 'sing'], [240, 556, 'wing'], [240, 556, 'sing', 1]] }, fx: [['note', 240, 420]] },
        nhSunaabi: { name: '砂のおふろ', items: ['nhSuna'], time: ['hiru'], hint: '昼、かわいた砂から、もくもくと砂けむり。', text: 'コジュケイは、水ではなく砂をあびる。羽についた虫や、よごれを落としている。', cast: { kojukei: [[360, 590, 'splash'], [360, 590, 'splash', 1], [270, 592, 'peer']] }, fx: [] },
        nhDaruma: { name: 'だるまさんがころんだ', items: ['nhTanpo'], time: ['hiru'], hint: '昼、花のそばを、とことこ、ぴたっ。胸をはって、また、とことこ。', text: 'ツグミは、少し歩いては止まり、胸をはってあたりを見る。まるで「だるまさんがころんだ」。', cast: { tsugumi: [[100, 592, 'peer'], [180, 592, 'peck'], [265, 592, 'peer'], [340, 592, 'peck']] }, fx: [] },
        nhKurumi: { name: 'くるみわりの工夫', items: ['nhIwa'], time: ['hiru'], hint: '昼、かたい石をめがけて、空からなにかが落ちてくる。', text: 'ハシボソガラスは、くるみを高いところから落としてわる。われるまで、なんどでも。', cast: { hashibosogarasu: [[150, 592, 'peck'], [240, 330, 'wing'], [155, 592, 'peck'], [155, 592, 'peer']] }, fx: [] },
        nhKakko: { name: 'じぶんの名前', items: ['nhWara'], time: ['asa'], hint: '朝、わらの上から、自分の名前をくり返す鳥。', text: 'カッコウは、鳴き声がそのまま名前になった。英語でもドイツ語でも、にた名前でよばれている。', cast: { kakkou: [[215, 452, 'sing'], [215, 452, 'sing', 1]] }, fx: [['note', 215, 350]] },
        nhTeiku: { name: '金色の低空飛行', items: ['nhSusuki'], time: ['yu'], hint: '夕方、金色の穂の上を、音もなくすべる翼。', text: 'コミミズクは、日ぐれの草原を低く飛んで、ネズミをさがす。羽音は、ほとんどしない。', cast: { komimizuku: [[640, 410, 'wing', 1], [400, 360, 'wing', 1], [160, 384, 'peer'], [440, 416, 'peer']] }, fx: [] },
        nhKiiro: { name: '穂先の黄色いむね', items: ['nhSusuki'], time: ['asa'], hint: '朝、ゆれる穂の先で、黄色いむねをはって歌っている。', text: 'シマアオジは、夏の北海道にわたってくる。いまではとても少なくなった、だいじな鳥。', cast: { shimaaoji: [[592, 386, 'sing', 1], [592, 386, 'peer', 1], [592, 386, 'sing', 1]] }, fx: [['note', 580, 300]] },
        nhWaraneru: { name: 'わらのふとん', items: ['nhWara'], time: ['yoru'], hint: '夜、お日さまのにおいがのこる山のふもと。地面でねむる2羽。', text: 'コジュケイとヒバリが、わらによりかかっている。昼のぬくもりが、まだ少しのこっている。', cast: { kojukei: [[175, 524, 'sleep'], [175, 524, 'sleep']], hibari: [[270, 526, 'sleep', 1], [270, 526, 'sleep', 1]] }, fx: [['zzz', 220, 430]] },
        nhJunban: { name: '砂場のゆずりあい', items: ['nhSuna', 'nhIwa'], time: ['yu'], hint: '夕方、石の上と砂の中。長い尾の鳥と、まるい鳥が、おふろの順番をまっている。', text: 'キジも砂あびが好き。コジュケイがおわるまで、石の上で待っている。', cast: { kojukei: [[360, 590, 'splash'], [440, 592, 'peer', 1]], kiji: [[235, 556, 'peer'], [350, 590, 'splash']] }, fx: [] },
        nhGantan: { name: '金のにわとりの朝', items: ['nhWara', 'nhIwa', 'nhTanpo'], time: ['asa'], hint: 'わらと、大きな石と、黄色い花。古い塚のあたりから、朝をつげる声。', text: 'きんけいが、ひと声鳴いて朝をつげた。いつもは塚の中でねむっている、金色のにわとり。', cast: { kinkei: [[350, 590, 'glow', 1], [350, 590, 'glow', 1]], hibari: [[500, 416, 'peer', 1], [500, 416, 'peer', 1]] }, fx: [['star', 350, 440]] },
      },
    },
    birds: {
      hibari: {
        name: 'ヒバリ', r: 0,
        note: '春の空高くまいあがり、長いあいださえずりつづける。頭の短いかんむりが目じるし。',
        zones: ['grassB', 'grassF', 'mound', 'fence'], at: [140, 383, 12],
        chick: ['#c7ab82', '#f1e4cb'], flap: ['#8a6843'],
        art: ({ song, pa, el }) => song({ back: '#b08d62', belly: '#f3e6cd', wing: '#8a6843', bar: '#d6b88b', tail: 'mid', tailC: '#6f5338', leg: '#d3a083', under: pa('M49 26L42 12L53 17L53 10L66 20Z', '#a07c52'),
          inside: '<path d="M54 30C64 26 76 28 86 32" stroke="#f3e6cd" stroke-width="3.4" fill="none"/><path d="M56 58v4M63 60v4M70 59v4M60 67v4M67 67v4M46 24l5 5M55 18l5 5M36 54l6 4" stroke="#6f5338" stroke-width="2.4" stroke-linecap="round"/>' + el(66, 45, 7, 4, '#c19a6c'), beakD: 'M79 37L93 41L79 45Z', beak: '#a58468' }),
        model({ hex, song, WHITE, V, ss, paint, box, near }) {
          const brown = hex('#a07d54'), dark = hex('#5b4430'), buff = hex('#f0e2c6');
          return song({
            beak: { len: 0.18, r: 0.045, c: hex('#96765c') }, stand: { c: hex('#c99678') }, lid: hex('#d8c19a'),
            wing: { flight: [hex('#5f4833'), hex('#6d543c')], edge: hex('#c9a97c'), covert: hex('#86684a'), covertEdge: hex('#d2b58a') }, tail: { len: 0.62, c: (a) => (a > 0.7 ? [WHITE] : [hex('#4f3c2b'), hex('#9a7a56')]) },
            extra(m, { hc }) { for (let i = 0; i < 14; i++) { const k = (i % 7) / 3 - 1, r = i > 6 ? 0.07 : 0; m.feather((t) => ({ p: V.add(hc, [0.04 - r - 0.2 * t, 0.24 - r * 0.2 - 0.05 * k * k + 0.24 * t - 0.05 * t * t, k * (0.11 + 0.02 * t)]), n: V.norm([-0.4, 1, k]) }), 0.042, dark, { c: hex('#b8946a'), from: 0.45, both: true }, 1); } },
            color: (c) => { const s = ss(0.45, 0.8, Math.sin(c.z * 30) * Math.sin(c.y * 15 + c.x * 12)); return paint(buff, [dark, s * box(c.y, -0.05, 0.3, 0.08) * 0.8], [brown, Math.max(c.B, c.H * 0.8)], [dark, s * c.B * 0.8], [buff, c.H * box(c.a, 25, 140, 10) * box(c.e, 17, 27, 4)], [hex('#8a6641'), c.H * near((c.a - 88) / 26, (c.e + 8) / 13, 1)], [dark, c.H * ss(30, 44, c.e) * s]); },
          });
        },
        voice: ({ rep }) => ({ call: [['ビュルッ', [[0.14, 0, [2.6, 3.6, 2.8], { fm: [40, 0.3] }]]], ['ピルッ', [[0.06, 0.02, [3.4, 4.2]], [0.07, 0, [4, 3.2]]]]],
          song: [['ピーチク パーチク ピュルピュル', [...rep(2, [0.09, 0.02, [3.6, 4.6]], [0.05, 0.02, [4.8, 3.8]], [0.05, 0.03, [3.4, 4.4]]), ...rep(5, [0.05, 0.02, [3, 4.4]], [0.05, 0.02, [4.8, 3.6]]), [0.24, 0.02, [3.8, 3.4], { fm: [30, 0.4] }], ...rep(4, [0.06, 0.02, [4.2, 5.2]])]]] }),
      },
      hoojiro: {
        name: 'ホオジロ', r: 0,
        note: 'さえずりは「一筆啓上つかまつりそうろう」と聞きなされる。ほおの白が目じるし。',
        zones: ['fence', 'nireLow', 'nireUp', 'grassB'], at: [360, 416, 12],
        chick: ['#b18b68', '#e9d1b2'], flap: ['#7b4a2b'],
        art: ({ song, pa, INK }) => song({ back: '#a4663a', belly: '#c98a55', wing: '#7b4a2b', bar: '#d3a274', tail: 'long', tailC: '#5d3a25', leg: '#cf9a83',
          inside: `${pa('M40 44C52 54 72 56 86 48V8H34Z', '#fbf6ea')}${pa('M38 30C50 12 74 12 86 30C74 24 56 24 42 38Z', '#6a3f27')}<path d="M44 41C56 38 70 37 86 38" stroke="${INK}" stroke-width="5.4" fill="none"/><path d="M50 53C60 55 72 53 84 46" stroke="${INK}" stroke-width="3" fill="none"/>`, beakD: 'M79 35L92 41L79 46Z', beak: '#4a4f55' }),
        model({ hex, song, WHITE, ss, paint, K, box }) {
          const rust = hex('#b57440'), brown = hex('#8d552f'), dark = hex('#4a2f20');
          return song({
            beak: { len: 0.15, r: 0.062, sharp: 0.85, c: hex('#4a5058') }, stand: { c: hex('#c78f78') }, lid: hex('#4a3a30'),
            wing: { flight: [hex('#4b3425'), hex('#573d2c')], edge: hex('#b98a5e'), covert: hex('#7a4c2d'), covertEdge: hex('#c49468') }, tail: { len: 0.82, c: (a) => (a > 0.7 ? [WHITE] : [hex('#4a3325'), hex('#8d6443')]) },
            color: (c) => { const s = ss(0.4, 0.8, Math.sin(c.z * 26) * Math.sin(c.x * 9 + 1)); return paint(hex('#c48a58'), [rust, ss(0.0, 0.3, c.y)], [brown, c.B], [dark, c.B * s * (1 - c.H)], [WHITE, ss(0.18, 0.36, c.t)], [brown, c.H * ss(28, 36, c.e)], [K, c.H * box(c.a, 24, 140, 8) * box(c.e, -7, 11, 4)], [K, c.H * box(c.a, 24, 110, 8) * box(c.e, -37, -29, 3)]); },
          });
        },
        voice: ({ rep }) => ({ call: [['チチッ', rep(2, [0.03, 0.05, [6.4, 6.9]])], ['チチチッ', rep(3, [0.03, 0.05, [6.3, 6.8]])]],
          song: [['チョッピー チリーチョ', [[0.07, 0.03, [3.6, 4.4]], [0.2, 0.04, [4.9, 4.5]], [0.06, 0.02, [4, 5.2]], [0.18, 0.03, [5.4, 4.6], { fm: [36, 0.3] }], [0.07, 0.02, [3.9, 4.7]], [0.12, 0, [4.4, 3.5]]]]] }),
      },
      hashibosogarasu: {
        name: 'ハシボソガラス', r: 0,
        note: '田畑や河原を歩いてえさをさがすカラス。くちばしが細く、おでこはなだらか。おじぎをしながら「ガァー」と鳴く。',
        zones: ['grassB', 'grassF', 'fence', 'nireUp'], at: [420, 580, 15.5],
        chick: ['#45474e', '#74777f'], flap: ['#1c1e25'],
        art: ({ song }) => song({ back: '#2b2e36', belly: '#343842', wing: '#1c1e25', bar: '#46567f', tail: 'mid', leg: '#1d1f24',
          inside: '<path d="M44 38C50 28 60 24 71 26" stroke="#4d587c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M58 60l3 6M66 59l2 7M74 60l0 6M62 70l3 6M71 70l1 6" stroke="#4a5063" stroke-width="2.2" stroke-linecap="round"/>', beakD: 'M78 34C87 33 96 37 101 43C93 43.5 86 45 78 45Z', beak: '#17181c',
          over: '<path d="M80 40C87 39.5 93 41 98 42.5" stroke="#4a4e59" stroke-width="1.2" fill="none"/><circle cx="69" cy="37" r="5" fill="#747b8d"/>' }),
        model: ({ hex, build }) => build.karasu({ more: { zoom: 0.96,
          balls: [[0, -0.08, 0, 0.6, 0.42, 0.41], [0.4, 0.39, 0, 0.31, 0.24, 0.25], [0.28, 0.14, 0, 0.27, 0.28, 0.27], [-0.5, -0.16, 0, 0.38, 0.22, 0.22]],
          beak: { len: 0.37, r: 0.066, hook: 0.015, curve: 0.02, sharp: 0.72, wide: 0.8, c: hex('#1b1c20') } } }),
        voice: ({ raw, rep }) => ({ call: [['ガァ', [[0.24, 0, [0.8, 0.95, 0.75], raw({ am: 88 })]]], ['ガッ', [[0.11, 0, [0.9, 0.72], raw({ am: 95 })]]]],
          song: [['ガァー ガァー', rep(2, [0.42, 0.18, [0.78, 0.96, 0.88, 0.7], raw({ am: 85 })])], ['ガァ ガァ ガァ', rep(3, [0.24, 0.14, [0.82, 0.98, 0.74], raw({ am: 92 })])]] }),
      },
      mozu: {
        name: 'モズ', r: 1,
        note: 'ほかの鳥の声をまねるのがじょうず。つかまえた虫を枝にさす「はやにえ」をつくる。',
        zones: ['nireUp', 'fence', 'nireLow'], at: [560, 230, 13],
        chick: ['#b99a80', '#f0dcc4'], flap: ['#33302f'],
        art: ({ song, pa, INK }) => song({ back: '#8d9499', belly: '#e9b684', wing: '#33302f', bar: '#f5f1e8', tail: 'long', tailC: '#38332f', leg: '#4b4340',
          inside: pa('M34 42C46 46 56 38 86 34V8H30Z', '#bd6f3d') + pa('M80 44C78 54 70 56 60 53L64 45Z', '#fbf3e6') + `<path d="M50 41C60 36 72 35 86 37" stroke="${INK}" stroke-width="7" fill="none"/><path d="M52 32C62 28 74 28 86 31" stroke="#fbf3e6" stroke-width="2.6" fill="none"/>`, beakD: 'M78 34C88 33 94 38 92 47C88 43 84 45 78 45Z', beak: '#3b4046' }),
        model({ hex, song, paint, box, ss, WHITE, K }) {
          const rust = hex('#b0602f'), grey = hex('#7f868c');
          return song({
            balls: [[0, -0.06, 0, 0.5, 0.42, 0.4], [0.32, 0.42, 0, 0.36, 0.33, 0.33], [-0.42, -0.16, 0, 0.35, 0.21, 0.21]], beak: { len: 0.18, r: 0.062, hook: 0.07, curve: 0.02, sharp: 0.55, c: hex('#33383d') }, stand: { c: hex('#3f3936') }, lid: hex('#2a2422'),
            wing: { flight: [hex('#262322'), hex('#302c2a')], edge: hex('#7a6a5c'), covert: hex('#3a3432'), covertEdge: hex('#8a7867'), inner: hex('#efe9dd'), innerEdge: hex('#3a3432') }, tail: { len: 0.95, c: () => [hex('#2c2826'), hex('#5d5550')] },
            color: (c) => paint(hex('#f0dcc0'), [hex('#dd9c65'), box(c.z, 0.16, 0.6, 0.1) * (1 - c.B)], [grey, c.B * ss(0.2, -0.05, c.x)], [rust, ss(0.05, 0.3, c.t) * ss(-2, 14, c.e + 34 * ss(95, 130, c.a))], [WHITE, c.H * ss(-14, -24, c.e) * ss(130, 90, c.a)], [WHITE, c.H * box(c.a, 20, 105, 8) * box(c.e, 17, 23, 3)], [K, c.H * box(c.a, 14, 128, 8) * box(c.e, -9, 14, 4)]),
          });
        },
        voice: ({ raw, rep }) => ({ call: [['キィッ', [[0.12, 0, [2.8, 3.6, 2.9], raw({ am: 70 })]]], ['ギチギチ', rep(5, [0.05, 0.03, [2.4, 1.9], raw({ am: 90 })])]],
          song: [['キィーキィー キチキチキチ', [...rep(2, [0.2, 0.07, [2.8, 3.7, 3], raw({ am: 60 })]), ...rep(9, [0.05, 0.03, [2.7, 2.1], raw({ am: 90 })])]]] }),
      },
      tsugumi: {
        name: 'ツグミ', r: 1,
        note: '秋に北の国から渡ってくる。とことこ走っては立ち止まり、胸をはる。',
        zones: ['grassB', 'grassF'], at: [300, 500, 13],
        chick: ['#a08a72', '#efe3cf'], flap: ['#a5643a'],
        art: ({ song, pa, el }) => song({ back: '#7a6148', belly: '#faf3e4', wing: '#a5643a', bar: '#d59a68', tail: 'mid', tailC: '#5a4534', leg: '#b98a6d',
          inside: pa('M34 40C48 44 58 36 86 34V8H30Z', '#5a4736') + '<path d="M54 29C64 25 76 27 87 31" stroke="#faf0dc" stroke-width="4.4" fill="none"/>' + el(64, 44, 9, 5, '#5a4736') + `<g fill="#3f342b">${[[60, 56], [68, 57], [76, 55], [56, 62], [64, 63], [72, 63], [60, 70], [68, 70], [76, 69], [64, 77], [72, 77], [57, 78]].map(([x, y]) => `<path d="M${x - 3} ${y - 2}h6l-3 5Z"/>`).join('')}</g>`, beakD: 'M79 36L95 41L79 45Z', beak: '#5b5138' }),
        model({ hex, song, ss, paint, box }) {
          const brown = hex('#6f563f'), cream = hex('#f7eeda'), dark = hex('#362c25');
          return song({
            beak: { len: 0.22, r: 0.046, c: (t) => (t < 0.45 ? hex('#c0a04c') : hex('#4a4034')) }, stand: { c: hex('#b08065') }, lid: hex('#5a4736'),
            wing: { flight: [hex('#7b4a2c'), hex('#8c5533')], edge: hex('#c98d5a'), covert: hex('#9b5f39'), covertEdge: hex('#d8a878') }, tail: { len: 0.66, c: () => [hex('#4a392b'), hex('#7a5f49')] },
            color: (c) => { const s = ss(0.15, 0.5, Math.sin(c.z * 27 + 0.6) * Math.sin(c.y * 25 + c.x * 6)); return paint(cream, [dark, s * box(c.y, -0.42, 0.32, 0.08)], [brown, Math.max(c.B, ss(0.12, 0.35, c.t) * ss(-20, -8, c.e))], [cream, c.H * box(c.a, 16, 142, 8) * box(c.e, 18, 30, 4)], [cream, c.H * ss(-14, -24, c.e)], [dark, c.H * box(c.a, 20, 60, 8) * box(c.e, -34, -27, 3)]); },
          });
        },
        voice: ({ rep, reed }) => ({ call: [['クィックィッ', rep(2, [0.09, 0.07, [2.3, 3.1, 2.6], reed()])], ['クワッ', [[0.12, 0, [1.7, 2.2, 1.6], reed({ am: 50 })]]]],
          song: [['キョロン キョロン ツィー', [...rep(2, [0.1, 0.02, [2.2, 2.9]], [0.12, 0.1, [2.6, 2]]), [0.26, 0, [5.2, 4.8]]]]] }),
      },
      kojukei: {
        name: 'コジュケイ', r: 1,
        note: '「チョットコイ、チョットコイ」と大きな声で鳴く。中国から来て日本にすみついた、ずんぐりしたキジのなかま。',
        zones: ['grassB', 'grassF', 'mound'], at: [420, 498, 14],
        chick: ['#b08a5a', '#efdcb0'], flap: ['#7a6448'],
        art: ({ song, pa, el }) => song({ back: '#8a7150', belly: '#e6b878', wing: '#7a6448', bar: '#b5552e', tail: 'mid', tailC: '#a5562f', leg: '#8a9068',
          inside: pa('M46 48C58 54 76 54 90 46V58C76 66 56 64 46 56Z', '#8fa3b0') + pa('M60 36C70 32 84 34 90 40V50C78 54 64 52 58 45Z', '#c0602f') + '<path d="M52 27C62 23 74 24 84 29" stroke="#9db0bc" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 74l5 4M44 78l5 4M54 76l5 4M66 74l5 4M58 84l5 3M46 88l5 2" stroke="#6b4428" stroke-width="3" stroke-linecap="round"/><path d="M30 58l4 5M38 52l4 5M46 46l4 5" stroke="#b5552e" stroke-width="3.4" stroke-linecap="round"/>', beakD: 'M79 36C87 36 91 40 90 45C86 44 83 46 79 45Z', beak: '#4a4a4c' }),
        model({ hex, bird, ss, paint, box }) {
          const brown = hex('#7b6243'), buff = hex('#deab66'), rust = hex('#a94c22'), blue = hex('#859cab'), dark = hex('#54351f');
          return bird({
            balls: [[-0.02, -0.12, 0, 0.58, 0.48, 0.47], [0.38, 0.42, 0, 0.25, 0.23, 0.23], [0.28, 0.14, 0, 0.29, 0.32, 0.29], [-0.48, -0.18, 0, 0.34, 0.27, 0.28]], neck: [0.26, 0.1, 0], fur: [0.065, 0.04], zoom: 0.9, view: [0.06, 0.02],
            beak: { len: 0.14, r: 0.055, hook: 0.03, c: hex('#444548') }, eye: { a: 58, e: 8, r: 0.043, iris: hex('#4a2a18') }, lid: hex('#a9643c'), stand: { on: 'rock', y: -0.92, hip: [0, -0.48], r: 0.034, toe: 1.35, c: hex('#87906a'), rock: hex('#8aa05a') },
            wing: { root: [0.12, 0.0], tip: [-0.7, -0.22], spread: 0.44, flight: [hex('#5f4a32'), hex('#6d563b')], edge: hex('#a58a62'), covert: brown, covertEdge: hex('#a58a62'), bar: 2, barColor: rust }, tail: { root: [-0.62, -0.16], dir: [-1, -0.32], len: 0.44, width: 0.085, c: (a) => (a > 0.4 ? [rust, hex('#c46a3a')] : [brown, hex('#9a7d55')]) },
            color: (c) => { const s = ss(0.55, 0.78, Math.sin(c.y * 26 + c.x * 8) * Math.sin(c.z * 24 + c.x * 14)); return paint(buff, [dark, s * ss(-0.1, -0.3, c.t)], [brown, c.B], [rust, c.B * s * 0.9], [blue, box(c.t, -0.32, 0.12, 0.1) * ss(0.02, 0.18, c.x)], [rust, ss(0.12, 0.26, c.t) * ss(120, 95, c.a)], [blue, c.H * box(c.e, 18, 34, 5)], [hex('#6b5238'), c.H * ss(36, 44, c.e)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ピョッ', [[0.09, 0, [1.7, 2.6], reed()]]], ['コッコッ', rep(2, [0.06, 0.08, [1, 0.8], reed()])]],
          song: [['チョットコイ チョットコイ', rep(3, [0.1, 0.05, [2, 2.4], reed()], [0.07, 0.04, [2.3, 2.1], reed()], [0.24, 0.16, [2, 3.1, 2.3], reed()])]] }),
      },
      kiji: {
        name: 'キジ', r: 2,
        note: '日本の国鳥。オスは「ケーン」と鳴き、翼をはげしく打ち鳴らす。',
        zones: ['grassB', 'grassF', 'mound'], at: [200, 580, 18],
        chick: ['#b39468', '#eedcb4'], flap: ['#8c8f78'],
        art: ({ song, pa, el }) => song({ back: '#6d5a3c', belly: '#1f6b4a', wing: '#8c8f78', bar: '#c9c4a0', tail: 'long', tailC: '#a8925f', leg: '#8d8577',
          under: '<path d="M34 68C10 70 -10 78 -26 92" stroke="#a8925f" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M16 67l3 8M4 70l3 8M-8 76l4 7M-18 82l4 6" stroke="#4a3c28" stroke-width="2.8" stroke-linecap="round"/>' + pa('M48 24L34 12L54 16Z', '#1d4f47'),
          inside: pa('M38 42C50 52 70 54 86 48V8H30Z', '#1d4f6b') + pa('M44 48C56 56 72 58 86 52L84 60C70 64 54 60 42 54Z', '#2f3f8a') + '<path d="M52 66q5 4 10 0t10 0t10 0M50 75q5 4 10 0t10 0t10 0" stroke="#3f9a6c" stroke-width="2.4" fill="none"/>' + el(71, 39, 11, 10, '#d8312c'), beakD: 'M79 36C88 35 93 39 92 45C88 43 84 45 79 45Z', beak: '#d9cfae' }),
        model({ hex, bird, V, ss, paint, box, near }) {
          const green = hex('#1c5a40'), blue = hex('#24407e'), teal = hex('#14494f'), gold = hex('#b39a62');
          return bird({
            balls: [[0, -0.1, 0, 0.6, 0.43, 0.42], [0.46, 0.56, 0, 0.22, 0.2, 0.2], [0.36, 0.22, 0, 0.22, 0.36, 0.21], [-0.52, -0.1, 0, 0.36, 0.23, 0.23]], neck: [0.34, 0.14, 0], fur: [0.05, 0.03], zoom: 0.78, view: [-0.16, 0.06],
            beak: { len: 0.15, r: 0.05, hook: 0.03, c: hex('#d6cba6') }, eye: { a: 60, e: 8, r: 0.04, iris: hex('#e3b72f') }, lid: hex('#b52a26'), stand: { on: 'rock', y: -0.88, c: hex('#8a8175'), r: 0.032, hip: [0, -0.45] },
            wing: { root: [0.14, 0.0], tip: [-0.86, -0.14], spread: 0.42, flight: [hex('#6b5738'), hex('#7d6744')], edge: hex('#c6b183'), covert: hex('#8a9482'), covertEdge: hex('#c3c8ae') }, tail: { root: [-0.7, -0.04], dir: [-1, 0.06], len: 1.5, width: 0.075, n: 7, spread: 0.02, c: () => [gold, hex('#d3bf8a')] },
            extra(m, { hc }) { for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [-0.06 - 0.2 * t, 0.12 + 0.12 * t, s * (0.09 + 0.05 * t)]), n: V.norm([-0.3, 1, s]) }), 0.035, teal, { c: hex('#2f8f7a'), from: 0.6, both: true }, 1); },
            color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.a * 0.3 + c.y * 30) * Math.sin(c.z * 26)); return paint(green, [hex('#3a9468'), s * 0.55], [hex('#7d6238'), c.B * ss(0.2, -0.05, c.x)], [hex('#d9c288'), c.B * ss(0.2, -0.05, c.x) * s * 0.8], [hex('#8a9a86'), ss(-0.36, -0.55, c.x) * c.B], [blue, box(c.t, 0.02, 0.4, 0.1)], [teal, ss(0.36, 0.5, c.t)], [hex('#cf2b27'), ss(0.5, 0.7, c.t) * near((c.a - 58) / 36, (c.e - 2) / 34, 1)]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['ケーン', [[0.12, 0.02, [1.1, 1.5], raw({ am: 60 })], [0.32, 0, [1.5, 1.3], raw({ am: 75 })]]], ['コッコッ', rep(2, [0.06, 0.1, [0.8, 0.6], reed()])]],
          song: [['ケッケーン ドドドッ', [[0.12, 0.03, [1.1, 1.5], raw({ am: 60 })], [0.36, 0.1, [1.6, 1.3], raw({ am: 75 })], ...rep(8, [0.03, 0.02, [0.5, 0.38], raw()])]]] }),
      },
      kakkou: {
        name: 'カッコウ', r: 2,
        note: '「カッコウ」と自分の名前を鳴く。ほかの鳥の巣に、こっそりたまごを産む。',
        zones: ['nireUp', 'nireLow', 'fence'], at: [660, 236, 14.5],
        chick: ['#7e858b', '#d3d6d6'], flap: ['#66737e'],
        art: ({ song, pa }) => song({ back: '#85929c', belly: '#fbfaf5', wing: '#66737e', bar: '#97a4ad', tail: 'long', tailC: '#4a545d', leg: '#efc036',
          inside: pa('M34 46C46 56 72 58 86 50V8H30Z', '#98a5ae') + '<path d="M54 63q6 2 14 0t14 0M50 70q6 2 14 0t16 0M50 77q6 2 14 0t14 0M54 84q6 2 12 0t10 0" stroke="#59636b" stroke-width="2.4" fill="none"/>', over: `<circle cx="69" cy="37" r="5.6" fill="#f5c92c"/>${pa('M8 71l5 -2l1 4l-5 2ZM16 66l5 -2l1 4l-5 2Z', '#fff')}`, beakD: 'M79 36C87 36 92 39 95 43L79 45Z', beak: '#3f474e' }),
        model({ hex, song, WHITE, ss, paint }) {
          const grey = hex('#7b8892');
          return song({
            balls: [[0, -0.06, 0, 0.56, 0.38, 0.36], [0.4, 0.34, 0, 0.29, 0.27, 0.27], [-0.5, -0.12, 0, 0.38, 0.2, 0.2]], zoom: 0.96, beak: { len: 0.19, r: 0.045, curve: 0.03, c: (t) => (t < 0.4 ? hex('#d9b63c') : hex('#33393f')) }, eye: { iris: hex('#eec22c'), ring: hex('#eec22c') }, stand: { c: hex('#e6b934') }, lid: hex('#a9b4bb'),
            wing: { tip: [-1.06, -0.16], flight: [hex('#4a545d'), hex('#56616b')], edge: hex('#8b98a2'), covert: hex('#66737d'), covertEdge: hex('#8f9ca5') }, tail: { len: 0.98, width: 0.07, c: () => [hex('#3f484f'), hex('#6d7880')], tip: { c: WHITE, from: 0.93 } },
            color: (c) => { const bars = ss(0.35, 0.7, Math.sin(c.y * 48 + Math.sin(c.z * 8))); return paint(hex('#f8f6ee'), [hex('#505a62'), bars * 0.85], [grey, Math.max(c.B, ss(0.05, 0.28, c.t))]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['カッコウ', [[0.13, 0.1, [0.78, 0.8], soft()], [0.24, 0, [0.63, 0.62], soft()]]], ['ピピピピ', rep(7, [0.05, 0.03, [1.7, 2.1], soft()])]],
          song: [['カッコウ カッコウ カッコウ', rep(3, [0.13, 0.1, [0.78, 0.8], soft()], [0.24, 0.26, [0.63, 0.62], soft()])]] }),
      },
      komimizuku: {
        name: 'コミミズク', r: 3,
        note: '冬の草原に渡ってくるフクロウ。まだ明るいうちから、低くとんでネズミをさがす。',
        zones: ['fence', 'mound', 'nireLow'], at: [440, 416, 15],
        chick: ['#cdb48e', '#f1e4ca'], flap: ['#8a6840', 0, -4], spread: ['#8a6840', '#b08a5a'],
        art: ({ owl, el }) => owl({ body: '#b08a5a', belly: '#f3e4c6', face: '#ecd9b6', streak: '#7d5a38', wing: '#8a6840', eye: '#f5cf2f', foot: '#eadcc0', beak: '#3f3b38', ear: ['M41 14L43 7L48 13ZM59 14L57 7L52 13Z', '#8a6840'], rim: el(37, 34, 11, 11, '#6b4e36') + el(63, 34, 11, 11, '#6b4e36') }),
        model: ({ owl, hex }) => owl({ body: hex('#a98254'), dark: hex('#60452d'), pale: hex('#efdfbf'), face: hex('#e8d4ae'), rim: hex('#3d2c20'), iris: hex('#f3cf2a'), ear: [hex('#7b5a3a'), 0.09, 0.0], streak: 15, stand: { c: hex('#e6d6b6') }, beak: { c: hex('#2f2c2b') } }),
        voice: ({ raw, rep, soft }) => ({ call: [['ギャッ', [[0.13, 0, [1.9, 1.4], raw({ am: 60 })]]], ['ポッポッ', rep(3, [0.07, 0.07, [0.42, 0.46], soft()])]],
          song: [['ポッポッポッポッ ギャー', [...rep(8, [0.06, 0.06, [0.42, 0.46], soft()]), [0.05, 0.1, [0.44, 0.44], soft()], [0.28, 0, [2, 1.4], raw({ am: 55 })]]]] }),
      },
      shimaaoji: {
        name: 'シマアオジ', r: 3,
        note: '夏の北海道の草原にくる黄色い小鳥。とても数がへり、いまでは出会うのがむずかしい。',
        zones: ['fence', 'grassB', 'nireLow'], at: [620, 354, 11.5],
        chick: ['#b08e62', '#f3e2a4'], flap: ['#5b3223'],
        art: ({ song, pa }) => song({ back: '#7c3b24', belly: '#f6d13a', wing: '#5b3223', bar: '#fff', tail: 'mid', tailC: '#4b2f22', leg: '#d1a08a',
          inside: pa('M38 38C48 30 60 22 86 28V8H30Z', '#7c3b24') + pa('M58 34C66 26 78 26 88 30V48C78 54 64 52 58 44Z', '#1f1c1c') + '<path d="M44 57C56 63 70 63 84 58" stroke="#7c3b24" stroke-width="5" fill="none"/>', over: '<circle cx="69" cy="37" r="4.8" fill="#4d4543"/>', beakD: 'M79 35L92 41L79 46Z', beak: '#c79c92' }),
        model({ hex, song, WHITE, paint, ss, box, K }) {
          const chest = hex('#6f3320'), yellow = hex('#f0c52c');
          return song({
            beak: { len: 0.15, r: 0.062, sharp: 0.85, c: hex('#bd9086') }, stand: { c: hex('#c7937e') }, lid: hex('#2c2524'),
            wing: { flight: [hex('#3c2a21'), hex('#483228')], edge: hex('#a8805c'), covert: [WHITE, hex('#5b3525')], covertEdge: hex('#b58d68') }, tail: { len: 0.62, c: (a) => (a > 0.75 ? [WHITE] : [hex('#3f2c22'), hex('#7b5a44')]) },
            color: (c) => paint(yellow, [chest, c.B], [hex('#4b2418'), c.B * 0.7 * ss(0.4, 0.8, Math.sin(c.z * 26) * Math.sin(c.x * 11))], [chest, c.H * ss(26, 36, c.e)], [yellow, box(c.y, -0.05, 0.16, 0.03) * ss(0.14, 0.26, c.x)], [chest, ss(0.1, 0.3, c.t) * ss(100, 125, c.a)], [K, ss(0.3, 0.45, c.t) * ss(112, 94, c.a) * ss(34, 26, c.e) * ss(0.13, 0.2, c.y)], [chest, box(c.y, -0.09, -0.01, 0.02) * ss(0.0, 0.15, c.x)]),
          });
        },
        voice: () => ({ call: [['チッ', [[0.04, 0, [5.8, 5.2]]]], ['ツィッ', [[0.09, 0, [4.6, 5.4, 4.8]]]]],
          song: [['ヒヨ ヒーヨ ヒーリー', [[0.12, 0.04, [2.8, 3.1]], [0.2, 0.05, [3.3, 3.6]], [0.13, 0.05, [3.1, 2.8]], [0.22, 0.04, [3.8, 4.1]], [0.3, 0, [3.7, 3.2]]]]] }),
      },
      kinkei: {
        name: 'きんけい', r: 4,
        note: '塚の中にうまっているという、金のニワトリ。元日の朝に鳴き声が聞こえるという。',
        zones: ['mound', 'grassF'], at: [170, 383, 20],
        chick: ['#ffd95e', '#fff2b8'], flap: ['#d98a1c'],
        art: ({ song, pa, el }) => `<circle cx="50" cy="50" r="49" fill="#ffe27a" fill-opacity=".3"/><g fill="none" stroke-linecap="round" stroke-width="6.5"><path d="M30 66C10 62 0 44 4 24" stroke="#f2a81d"/><path d="M30 70C6 72 -8 56 -8 38" stroke="#ffd34d"/><path d="M32 74C12 82 -4 76 -12 60" stroke="#d9791e"/></g>` + song({ back: '#f2b524', belly: '#ffd75a', wing: '#d98a1c', bar: '#fff0a8', tail: 'none', leg: '#c9762b',
          under: pa('M50 24C46 12 54 8 58 15C58 4 68 4 69 14C74 5 83 10 79 22Z', '#e0392c'), inside: '<path d="M40 44C46 56 52 60 60 62M48 42C54 54 62 58 70 58" stroke="#f59a1f" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M54 72q5 4 10 0t12 0M54 81q5 4 10 0t10 0" stroke="#f0a92a" stroke-width="2.6" fill="none"/>' + el(71, 40, 8, 7, '#ee5a3c'), beakD: 'M79 36C88 35 94 40 93 46L79 45Z', beak: '#f7ecc0', over: pa('M80 46C87 49 88 58 82 60C77 58 77 50 80 46Z', '#e0392c') }),
        model({ hex, bird, V, ss, paint, box, near }) {
          const gold = hex('#eeb024'), amber = hex('#d07a1a'), light = hex('#ffe58a'), red = hex('#d8322a');
          return bird({
            balls: [[0, -0.08, 0, 0.55, 0.47, 0.43], [0.42, 0.58, 0, 0.23, 0.21, 0.2], [0.32, 0.26, 0, 0.27, 0.38, 0.26], [-0.44, 0.02, 0, 0.32, 0.3, 0.25]], neck: [0.3, 0.16, 0], fur: [0.08, 0.05], zoom: 0.82, view: [-0.1, 0.12],
            beak: { len: 0.15, r: 0.055, hook: 0.04, c: hex('#f3e2a6') }, eye: { a: 60, e: 8, r: 0.042, iris: hex('#e8622a') }, lid: red, stand: { on: 'rock', y: -0.9, c: hex('#d9a23a'), r: 0.038, hip: [0, -0.48], rock: hex('#8f8672') },
            wing: { root: [0.12, 0.04], tip: [-0.74, -0.14], spread: 0.46, flight: [amber, hex('#e0932a')], edge: light, covert: gold, covertEdge: light }, tail: { root: [-0.6, 0.1], dir: [-0.8, 0.8], len: 0.8, width: 0.1, n: 7, c: () => [gold, light] },
            extra(m, { hc }) {
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [-0.5 - (0.55 + 0.05 * i) * t - 0.25 * t * t, 0.1 + (2.1 - 0.06 * i) * t - (1.5 + 0.1 * i) * t * t, k * (0.12 + 0.12 * t)], n: V.norm([-0.25, 0.25, k < 0 ? -1 : 1]) }), 0.11, [gold, amber, light][i % 3], { c: hex('#fff3b8'), from: 0.7, both: true }, -1); }
              for (let i = 0; i < 6; i++) m.feather((t) => ({ p: V.add(hc, [0.16 - 0.07 * i - 0.05 * t, 0.14 - 0.012 * (i - 2) * (i - 2) + (0.27 + 0.05 * Math.sin(i * 1.3)) * t, 0]), n: [0, 0, 1] }), 0.06, red, { c: hex('#f0594a'), from: 0.6, both: true }, 1);
              for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [0.17, -0.12 - 0.2 * t, s * (0.045 + 0.01 * t)]), n: [0, 0, s] }), 0.05, red, { c: hex('#f0594a'), from: 0.6, both: true }, 1);
            },
            color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.a * 0.34 + c.y * 24) * Math.sin(c.z * 24 + 1)); return paint(gold, [light, s * 0.6], [amber, c.B * s * 0.7], [hex('#f59a24'), box(c.t, 0.05, 0.55, 0.1) * 0.6], [hex('#e2492f'), ss(0.5, 0.7, c.t) * near((c.a - 55) / 38, (c.e - 0) / 30, 1)]); },
          });
        },
        voice: ({ rep, reed, soft }) => ({ call: [['コッコッ', rep(2, [0.08, 0.08, [0.9, 0.7], reed()])], ['コケッ', [[0.07, 0.03, [0.8, 1], reed()], [0.14, 0, [1.4, 1.1], reed({ am: 40 })]]]],
          song: [['コケコッコー シャラン', [[0.12, 0.03, [0.8, 1.05], reed()], [0.1, 0.03, [1.2, 1.3], reed()], [0.12, 0.02, [1.05, 1.5], reed()], [0.62, 0.05, [1.55, 1.5, 0.95], reed({ am: 18 })], ...[2.1, 2.64, 3.14, 4.2].map((f) => [0.12, 0.01, [f, f], soft()])]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
