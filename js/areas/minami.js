/* みなみのしま：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'みなみのしま', base: 280,
    eggs: [
      { id: 'minami', name: 'たいようのたまご', cost: 1e9, grow: 1.18, time: 3000, odds: [34, 34, 24, 8], color: '#ffd9a0', spot: '#e2703a' },
      { id: 'sango', name: 'サンゴのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f58f86', spot: '#fff0e2' },
    ],
    feeder: { at: [50, 86], roof: ['#c9742c', '#eda03f'], food: ({ berry }) => berry('#f0a02c') },
    ground: ['leafB', 'leafF'], water: [],
    zones: ({ between }) => ({
      gajuUp: (r) => [between(r, 330, 620), 216],
      gajuLow: (r) => [between(r, 370, 620), 346],
      leafB: (r) => [between(r, 90, 560), between(r, 490, 506)],
      leafF: (r) => [between(r, 80, 480), between(r, 560, 588)],
    }),
    /* 青緑の海と、ガジュマル */
    scene: ({ wrap, cloud, leaf }) => {
      const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0C-2 -70 8 -120 34 -168L44 -162C24 -110 16 -60 14 0Z" class="bark"/>${[-160, -125, -85, -40, 0, 30].map((a, i) => `<path transform="translate(38 -166) rotate(${a})" d="M0 0C26 -22 62 -20 88 6C60 -4 30 2 0 0Z" class="${i % 2 ? 'l1' : 'l2'}"/>`).join('')}</g>`;
      const hibiscus = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse transform="rotate(${a})" cx="0" cy="-9" rx="7" ry="10" fill="#e5484d"/>`).join('')}<circle r="3.4" fill="#f7d154"/></g>`;
      return wrap(`${cloud(70, 70)}${cloud(300, 40, 0.7)}<rect class="sea1" y="318" width="800" height="60"/><path class="sea3" d="M0 344C200 334 500 350 800 340V470H0Z"/><path class="ripple" d="M90 366h50M260 384h60M420 362h40M180 410h48"/>
    <path class="hill1" d="M0 320C40 290 120 286 176 320Z"/><path class="sandy" d="M0 430C200 412 420 436 800 420V600H0Z"/><path class="foam" d="M0 430C200 412 420 436 800 420"/>${palm(70, 452, 1)}${palm(170, 446, 0.72)}
    <path class="hill2" d="M0 470C180 452 460 476 800 456V600H0Z"/><path class="ground" d="M0 512C220 498 520 520 800 504V600H0Z"/>
    <g class="bark"><path d="M640 600C660 500 644 420 650 330C652 270 640 200 660 120H760C772 260 764 430 800 560V600Z"/><path d="M672 190C560 196 430 206 310 212C304 212 304 222 310 222C440 230 570 236 672 250ZM668 322C560 332 460 338 354 342C348 342 348 352 354 352C460 360 570 372 668 392Z"/>
      <path d="M600 236C598 330 606 420 596 520H604C612 420 606 330 608 236ZM560 236C562 270 556 300 560 334H566C564 300 568 270 566 236ZM628 380C622 440 632 500 620 560H630C640 500 632 440 640 380Z"/></g>
    <path class="crack" d="M690 200C684 300 700 420 684 560M730 220C740 330 726 440 748 580"/>${leaf(560, 100, 66, 'l1')}${leaf(650, 60, 92, 'l1')}${leaf(760, 80, 90, 'l1')}${leaf(470, 132, 46, 'l1')}${leaf(610, 130, 46, 'l2')}${leaf(710, 130, 54, 'l2')}${leaf(520, 80, 40, 'l2')}${leaf(326, 206, 20, 'l2')}${leaf(364, 340, 18, 'l2')}
    ${[[40, 560], [300, 470], [520, 566]].map(([x, y]) => `<path d="M${x} ${y}q-34 -34 -62 -26q30 4 62 26ZM${x} ${y}q-10 -44 -34 -58q22 24 34 58ZM${x} ${y}q14 -44 38 -54q-24 22 -38 54ZM${x} ${y}q34 -30 60 -18q-32 0 -60 18Z" class="l1"/>`).join('')}${hibiscus(26, 536)}${hibiscus(330, 462)}${hibiscus(508, 590)}`);
    },
    track: { // 沖縄の音階（ドミファソシ）
      bpm: 84, grid: 8, key: 60, lead: 'pluck', // 沖縄の音階（ドミファソシ）
      A: ['11414151', '1-345-4- 5-7-8--- 8-7-5-4- 5-3-1--- 4-5-4-3- 1-3-5--- 7-5-4-5- 3---1---'],
      A2: ['11414151', '8-7-5-7- 8-a-8--- b-a-8-7- 5---3-5- 4-5-8-7- 5-4-3--- 5-7-5-4- 3-1-----'],
      B: ['41454151', '8---b-a- 8-7-5--- 4-5-8--- 7---5--- 8---b-a- c---a-8- 7-5-4-5- 8-------'] },
    yard: {
      items: {
        mnHibi: { name: 'ハイビスカス', note: '一年中さく、赤い花', at: [200, 520, 18], art: ({ P }) => P.bush('#3b8a50', '#56a862', (x, y) => P.petals(x, y, 7.5, '#ec4a55', '#ffd65c')) },
        mnShako: { name: 'シャコ貝の水ばち', note: '大きな貝に、雨水がたまった', at: [345, 594, 14], front: true, art: ({ P }) => P.bowl('#f3eadb', '#d9c9b0', '#74d2d8') },
        mnShiku: { name: 'シークヮーサーの木', note: 'すっぱくて、いいかおり', at: [545, 520, 19], art: ({ P }) => P.tree('#3f8a4c', '#5aa85c', (x, y) => P.el(x, y, 8, 7.6, '#e8c33a') + P.el(x - 2, y - 2, 2.4, 2, '#fff2a8')) },
        mnKuchi: { name: 'たおれた木', note: 'シダがはえて、虫もいる', at: [130, 592, 19], art: ({ P }) => P.log('#6d5440', '#523d2d', '#a88561', P.line('M60 12Q50 -8 34 -10M60 12Q66 -12 82 -14M60 12Q60 -8 58 -18', '#58a35c', 5) + P.el(126, 12, 20, 4, '#7ea14f')) },
        mnIshi: { name: 'サンゴの石がき', note: '昔からある、低いかべ', at: [450, 594, 13], art: ({ P }) => P.rock('#cfc6b4', '#aea48f', '#e6dfcf', [[50, 28], [84, 24], [116, 30], [66, 50], [100, 50], [130, 54]].map(([x, y]) => P.el(x, y, 15, 9, '#ffffff33') + P.el(x, y, 4, 3, '#aea48f')).join('')) },
        mnOchi: { name: '落ち葉の山', note: 'カタツムリや木の実がかくれている', at: [240, 598, 14], art: ({ P }) => P.pile('', (x, y, i) => P.el(x, y, 15, 7, ['#a9713f', '#c48d4a', '#7d5a34'][i % 3], i * 47)) },
      },
      scenes: {
        mnHaya: { name: '森の早足', items: ['mnOchi'], time: ['asa'], hint: '朝、落ち葉のあいだを、赤い足がかけぬける。', text: 'ヤンバルクイナは、ほとんど飛べない。そのかわり、森の中を走るのがとても速い。', cast: { yanbarukuina: [[160, 592, 'peck'], [325, 592, 'peck', 1], [185, 592, 'peck'], [300, 592, 'peer']] }, fx: [['leaf', 240, 530]] },
        mnMizu: { name: '貝がらの水あび', items: ['mnShako'], time: ['asa'], hint: '朝、大きな貝にたまった水で、赤い小鳥がぱしゃぱしゃ。', text: 'アカヒゲが水あびをするあいだ、シロガシラはふちで順番まち。', cast: { akahige: [[345, 580, 'splash'], [260, 592, 'peer']], shirogashira: [[260, 592, 'peer'], [345, 580, 'splash']] }, fx: [['drop', 345, 550]] },
        mnHyokkori: { name: 'しげみから、ひょっこり', items: ['mnHibi'], time: ['yu'], hint: '夕方、赤い花のしげみのかげから、白いおなかがのぞいた。', text: 'シロハラクイナは、しげみのそばが好き。短い尾をぴくぴくさせて歩く。', cast: { shiroharakuina: [[285, 514, 'peer'], [300, 580, 'peck'], [285, 514, 'peer', 1]] }, fx: [['petal', 210, 420]] },
        mnSuppai: { name: 'すっぱい実の味見', items: ['mnShiku'], time: ['hiru'], hint: '昼、黄色い実の木に、白い頭の食いしんぼう。', text: 'シロガシラは、くだものが大好き。すっぱくても、おかまいなしにつついている。', cast: { shirogashira: [[505, 440, 'peck'], [585, 440, 'peck', 1], [545, 420, 'peer']] }, fx: [['leaf', 545, 420]] },
        mnAme: { name: '雨をよぶ声', items: ['mnKuchi'], time: ['asa'], hint: '朝、たおれた木の上から「キョロロロ…」。まっ赤なくちばしの鳥。', text: 'アカショウビンは、雨の日によく鳴くといわれる。「雨ごい鳥」とよぶ地方もある。', cast: { akashobin: [[110, 560, 'sing'], [165, 560, 'sing', 1]] }, fx: [['note', 140, 450], ['drop', 220, 440]] },
        mnDonguri: { name: 'どんぐりのたからさがし', items: ['mnOchi'], time: ['hiru'], hint: '昼、落ち葉をどけて、るり色の鳥がさがしものをしている。', text: 'ルリカケスは、どんぐりを地面にうめてためておく。世界でも、奄美の島々にしかいない。', cast: { rurikakesu: [[165, 592, 'peck'], [315, 592, 'peck', 1], [180, 592, 'peer']] }, fx: [['leaf', 240, 530]] },
        mnYoru: { name: 'コホッ、コホッ', items: ['mnShiku'], time: ['yoru'], hint: '夜、黄色い実の木から、せきのような小さな声。', text: 'リュウキュウコノハズクの声は「コホッ、コホッ」。姿は見えなくても、島の夜によくひびく。', cast: { konohazuku: [[560, 430, 'sing', 1], [560, 430, 'peer', 1], [560, 430, 'sing', 1]] }, fx: [['star', 540, 330]] },
        mnMihari: { name: '石がきの見はり', items: ['mnIshi'], time: ['asa'], hint: '朝、低いかべの上に、頭の羽をさかだてた大きな鳥。', text: 'カンムリワシは、低いところにとまって、カエルやヘビをさがす。白黒のかんむりが目じるし。', cast: { kanmuriwashi: [[450, 550, 'peer', 1], [450, 550, 'wing', 1]] }, fx: [] },
        mnMidori: { name: '地面の宝石', items: ['mnHibi'], time: ['asa'], hint: '朝、赤い花の下で、緑の翼がきらりと光った。', text: 'キンバトは、金緑色にかがやく翼のハト。うす暗い森の地面を歩いて、落ちた種をひろう。', cast: { kinbato: [[140, 540, 'peck'], [275, 530, 'peck', 1], [180, 540, 'peer']] }, fx: [['petal', 200, 420]] },
        mnUta: { name: '夕ぐれのひとり舞台', items: ['mnHibi', 'mnKuchi'], time: ['yu'], hint: '夕方、赤い花をながめる、たおれた木の舞台。歌うのは、だいだい色の小鳥。', text: 'アカヒゲが、すきとおった声で歌っている。キンバトは、しげみのかげの特等席。', cast: { akahige: [[110, 560, 'sing'], [160, 560, 'sing', 1]], kinbato: [[285, 520, 'peer', 1], [285, 520, 'peer', 1]] }, fx: [['note', 130, 450]] },
        mnRokku: { name: '大きすぎるお客さん', items: ['mnIshi', 'mnShiku', 'mnOchi'], time: ['hiru'], hint: '石のかべと、黄色い実と、落ち葉のふとん。昼の空が、ふいに暗くなった。', text: 'ロックちょうが、落ち葉の山にまいおりた。ヤンバルクイナは、見上げすぎてころびそう。', cast: { rokku: [[230, 590, 'glow'], [230, 590, 'wing']], yanbarukuina: [[420, 560, 'peer', 1], [420, 560, 'peer', 1]] }, fx: [['leaf', 230, 460]] },
      },
    },
    birds: {
      shirogashira: {
        name: 'シロガシラ', r: 0,
        note: '沖縄の町や畑でおなじみ。頭の後ろの白い羽が目じるし。',
        zones: ['gajuUp', 'gajuLow', 'leafB'], at: [360, 216, 12],
        chick: ['#a2a68c', '#f1efe2'], flap: ['#8f9a4c'],
        art: ({ song, pa, INK, el }) => song({ back: '#87907a', belly: '#f1efe4', wing: '#8f9a4c', tail: 'mid', leg: '#3f3d3a',
          inside: pa('M44 34C52 40 66 38 86 42V8H30Z', INK) + pa('M34 44C38 28 50 20 60 28C64 34 58 44 46 48Z', '#fff') + el(77, 50, 9, 5, '#fff'), beakD: 'M80 37L91 41L80 44Z' }),
        model({ hex, song, paint, box, WHITE, ss, K, near }) {
          const grey = hex('#8d937e'), olive = hex('#8d9a45');
          return song({
            beak: { len: 0.17, r: 0.042 }, stand: { c: hex('#33312f') }, lid: hex('#4a4a4a'),
            wing: { flight: [hex('#5d6432'), hex('#697038')], edge: hex('#aab552'), covert: hex('#838b62'), covertEdge: hex('#9ba473') }, tail: { len: 0.76, c: () => [hex('#5f6634'), olive] },
            color: (c) => paint(hex('#f3f1e8'), [hex('#cfccba'), box(c.t, -0.5, -0.1, 0.12) * 0.8], [grey, c.B], [WHITE, ss(-0.1, 0.1, c.t) * ss(-8, -16, c.e)], [K, c.H * ss(-10, -2, c.e)], [hex('#e6e4da'), c.H * near((c.a - 92) / 14, (c.e + 5) / 9, 1)], [WHITE, ss(0.1, 0.3, c.t) * ss(88, 104, c.a) * ss(2, 12, c.e)]),
          });
        },
        voice: ({ raw }) => ({ call: [['ピヨッ', [[0.12, 0, [2.2, 3.1, 2.3]]]], ['ジュッ', [[0.08, 0, [2.6, 2.1], raw({ am: 75 })]]]],
          song: [['ピキョピヨ ピヨリ', [[0.09, 0.03, [2.3, 3.2]], [0.12, 0.06, [3, 2.1]], [0.1, 0.03, [2.2, 3]], [0.09, 0.02, [2.9, 2.4]], [0.15, 0, [2.5, 3.1, 2.2]]]]] }),
      },
      kinbato: {
        name: 'キンバト', r: 1,
        note: '南の島の森を歩く小さなハト。翼が緑色にきらきら光る。',
        zones: ['leafB', 'leafF', 'gajuLow'], at: [200, 500, 13],
        chick: ['#9a7a66', '#dcc4b0'], flap: ['#1f8a52'],
        art: ({ song, pa }) => song({ back: '#a8705f', belly: '#b98478', wing: '#1f8a52', bar: '#7fd39a', tail: 'mid', tailC: '#3b3336', leg: '#b8584c',
          inside: pa('M44 30C54 22 70 16 84 30V8H36Z', '#8d97a3') + pa('M60 30C68 26 78 28 84 34V24H62Z', '#f7f4ef'), beakD: 'M79 38L91 42L79 45Z', beak: '#e0432f' }),
        model({ hex, bird, paint, ss, WHITE, box }) {
          const wine = hex('#a4695c'), green = hex('#178a4e'), grey = hex('#8b97a6');
          return bird({
            balls: [[0, -0.08, 0, 0.6, 0.45, 0.43], [0.4, 0.44, 0, 0.26, 0.24, 0.24], [0.27, 0.17, 0, 0.26, 0.28, 0.26], [-0.5, -0.14, 0, 0.36, 0.22, 0.22]], neck: [0.26, 0.14, 0], fur: [0.06, 0.035], zoom: 1, view: [0.12, 0.06],
            beak: { len: 0.17, r: 0.038, hook: 0.015, c: hex('#d8402c') }, eye: { a: 60, e: 8, r: 0.044 }, lid: hex('#b98a80'), stand: { c: hex('#b34a42'), r: 0.026, hip: [0, -0.44] },
            wing: { root: [0.12, 0.0], tip: [-0.95, -0.16], spread: 0.42, flight: [hex('#3c2d28'), hex('#47362f')], edge: hex('#6b5248'), inner: green, innerEdge: hex('#43b877'), covert: green, covertEdge: hex('#3fb574') }, tail: { root: [-0.66, -0.14], dir: [-1, -0.16], len: 0.55, width: 0.08, c: () => [hex('#2f2a2d'), hex('#5b5257')] },
            color: (c) => paint(wine, [hex('#bb877a'), ss(0, -0.7, c.by) * 0.6], [hex('#6f6470'), c.B * ss(0.1, -0.2, c.x)], [grey, c.H * ss(26, 36, c.e + 14 * ss(100, 150, c.a))], [WHITE, c.H * box(c.e, 15, 27, 4) * ss(110, 90, c.a)]),
          });
        },
        voice: ({ soft, rep }) => ({ call: [['ウッ', [[0.18, 0, [0.5, 0.46], soft()]]], ['ウーウー', rep(2, [0.26, 0.12, [0.48, 0.5, 0.45], soft()])]],
          song: [['ウッウーン ウッウーン', rep(2, [0.1, 0.07, [0.46, 0.48], soft()], [0.45, 0.16, [0.5, 0.53, 0.45], soft()])]] }),
      },
      akahige: {
        name: 'アカヒゲ', r: 1,
        note: '南の島の歌い手。学名は、コマドリと取りちがえて「コマドリ」とつけられた。',
        zones: ['gajuLow', 'leafB'], at: [420, 346, 11.5],
        chick: ['#c08a62', '#f0dcc4'], flap: ['#a94d1f'],
        art: ({ song, pa, INK, el }) => song({ back: '#d5662a', belly: '#f3f0e8', wing: '#a94d1f', tail: 'mid', tailC: '#c2581f', leg: '#c99a86',
          inside: pa('M62 31C70 27 80 28 86 32V56C78 62 66 62 58 54C54 46 56 36 62 31Z', INK) + el(48, 76, 8, 9, '#4a4d52'), beakD: 'M80 37L91 41L80 44Z' }),
        model({ hex, song, paint, near, ss, K }) {
          const rust = hex('#cc5a20');
          return song({
            beak: { len: 0.16, r: 0.036 }, stand: { c: hex('#cfa08c'), r: 0.022 }, lid: hex('#6a5148'), eye: { r: 0.055 },
            wing: { flight: [hex('#6b3a1c'), hex('#784220')], edge: hex('#c0632c'), covert: hex('#b9501d'), covertEdge: hex('#d8703a') }, tail: { len: 0.66, c: () => [hex('#a8481a'), rust] },
            color: (c) => paint(hex('#f3f1ec'), [hex('#54575c'), near((c.x - 0.08) / 0.2, (c.by + 0.3) / 0.36, 1) * ss(0.2, 0.32, c.z)], [rust, c.B], [rust, c.H], [K, ss(-0.55, -0.4, c.t) * ss(0.18, 0.3, c.x) * ss(-4, -14, c.e)], [K, c.H * ss(88, 74, c.a) * ss(16, 8, c.e)]),
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ヒッ', [[0.08, 0, [4.4, 4.9]]]], ['グッグッ', rep(2, [0.06, 0.08, [1.5, 1.1], raw({ am: 70 })])]],
          song: [['ヒーヒョイヒョイヒョイ', [[0.32, 0.03, [3, 3.05]], ...rep(4, [0.09, 0.03, [2.7, 4, 3]])]], ['ヒンカラカラカラ', [[0.22, 0.03, [3.6, 3.7]], ...rep(7, [0.055, 0.03, [3.8, 2.8]])]]] }),
      },
      akashobin: {
        name: 'アカショウビン', r: 2,
        note: '火のように赤いカワセミのなかま。「キョロロロー」と森にひびく。',
        zones: ['gajuUp', 'gajuLow'], at: [480, 216, 13.5],
        chick: ['#d08a64', '#f6d2a8'], flap: ['#b8402a'],
        art: ({ song, el }) => song({ back: '#d9552f', belly: '#f0994e', wing: '#b8402a', tail: 'short', leg: '#e0432f',
          inside: el(74, 52, 11, 6, '#fbe3c4') + '<path d="M24 66L40 56" stroke="#8fd0e6" stroke-width="6"/>', beakD: 'M77 32L109 43L77 47Z', beak: '#e2331f' }),
        model({ hex, song, paint, ss }) {
          const red = hex('#c9431f'), pale = hex('#ef9a4c'), bill = hex('#dd2f1a');
          return song({
            balls: [[0, -0.1, 0, 0.47, 0.46, 0.42], [0.26, 0.42, 0, 0.41, 0.35, 0.35], [-0.34, -0.24, 0, 0.32, 0.25, 0.23]], fur: [0.065, 0.04], view: [0, 0.05],
            beak: { len: 0.62, r: 0.088, sharp: 0.68, c: bill, e: -8 }, eye: { a: 52, e: 7, r: 0.056 }, stand: { z: 0.12, r: 0.024, hip: [0.02, -0.5], c: bill }, lid: hex('#d98a5a'),
            wing: { root: [0.1, 0], tip: [-0.74, -0.42], spread: 0.4, flight: [hex('#8a3018'), hex('#97371c')], edge: hex('#cf5a30'), covert: hex('#b83e22'), covertEdge: hex('#d8623a') }, tail: { root: [-0.46, -0.32], dir: [-1, -0.5], len: 0.5, n: 5, c: () => [hex('#a5391d'), red] },
            color: (c) => paint(pale, [red, c.B], [red, c.H * ss(-16, -4, c.e)], [hex('#f9e0bf'), ss(0, 0.2, c.t) * ss(-20, -30, c.e) * ss(80, 60, c.a)], [hex('#7fd0ea'), c.B * ss(0.13, 0.08, c.z) * ss(-0.1, -0.25, c.x)], [hex('#a84a8a'), c.B * 0.04]),
          });
        },
        voice: () => ({ call: [['キョロ', [[0.17, 0, [2.6, 2, 2.3]]]], ['キョロロ', [[0.3, 0, [2.6, 2], { fm: [16, 0.2] }]]]],
          song: [['キョロロロロー', [[0.95, 0, [2.75, 2.3, 1.75], { fm: [15, 0.24], am: 15 }]]], ['キョロロ キョロロロー', [[0.4, 0.1, [2.6, 2.1], { fm: [16, 0.22], am: 16 }], [0.8, 0, [2.8, 1.8], { fm: [14, 0.24], am: 14 }]]]] }),
      },
      rurikakesu: {
        name: 'ルリカケス', r: 2,
        note: '奄美大島とそのまわりにだけすむ、るり色と栗色の鳥。',
        zones: ['gajuUp', 'gajuLow', 'leafF'], at: [560, 346, 15],
        chick: ['#6f6a90', '#c99a88'], flap: ['#26409a'],
        art: ({ song, pa, el }) => song({ back: '#8e3b2c', belly: '#a34a36', wing: '#26409a', bar: '#f1f3f8', tail: 'long', tailC: '#26409a', leg: '#6d7077',
          inside: pa('M28 40C44 58 70 62 86 54V8H28Z', '#25357f') + el(78, 48, 8, 6, '#161d45'), over: pa('M2 76.8L-4 80L0 86L6 84.5Z', '#f1f3f8'), beakD: 'M78 33L97 41L78 46Z', beak: '#e6e3d2' }),
        model({ hex, bird, WHITE, ss, paint, K, box }) {
          const blue = hex('#233a94'), chest = hex('#8d3827');
          return bird({
            balls: [[0, -0.08, 0, 0.56, 0.43, 0.42], [0.38, 0.42, 0, 0.32, 0.29, 0.29], [-0.48, -0.16, 0, 0.36, 0.22, 0.22]], fur: [0.085, 0.05], zoom: 0.96, view: [0.18, 0.06],
            beak: { len: 0.27, r: 0.075, hook: 0.03, sharp: 0.6, c: hex('#e4e2d0') }, eye: { a: 54, e: 8, r: 0.048 }, lid: hex('#3d4a86'), stand: { c: hex('#6b7078'), r: 0.028, toe: 1.2 },
            wing: { root: [0.12, 0], tip: [-0.9, -0.22], spread: 0.4, flight: [hex('#1d2f7c'), hex('#243a90')], edge: hex('#4a66c4'), covert: hex('#2a429f'), covertEdge: hex('#4f6ccb'), flightTip: { c: WHITE, from: 0.93 } }, tail: { root: [-0.62, -0.16], dir: [-1, -0.22], len: 0.92, width: 0.075, c: () => [hex('#1d2f7c'), hex('#3a55b4')], tip: { c: WHITE, from: 0.93 } },
            color: (c) => { const s = ss(0.86, 0.96, Math.sin(c.z * 40) * Math.sin(c.y * 34)); return paint(chest, [hex('#a8503a'), ss(0, -0.7, c.by) * 0.5], [blue, ss(-0.45, -0.1, c.t)], [K, c.H * ss(38, 24, c.a) * ss(14, 2, c.e)], [hex('#c9d2f0'), box(c.t, -0.3, 0.3, 0.1) * ss(80, 50, c.a) * s]); },
          });
        },
        voice: ({ raw, rep, soft }) => ({ call: [['ギャー', [[0.24, 0, [1.9, 1.5], raw({ am: 66 })]]], ['ジェー', [[0.2, 0, [2.3, 2], raw({ am: 85 })]]]],
          song: [['ギャー ギャー キュイ', [...rep(2, [0.22, 0.09, [1.9, 1.5], raw({ am: 64 })]), [0.18, 0, [1.8, 2.8, 2.2], soft()]]]] }),
      },
      konohazuku: {
        name: 'リュウキュウコノハズク', r: 2,
        note: '南の島の夜に「コホッ、コホッ」と鳴く、小さなフクロウ。昼は木の葉のかげでねむる。',
        zones: ['gajuUp', 'gajuLow'], at: [560, 216, 12.5],
        chick: ['#d8c2ac', '#f0e2d0'], flap: ['#7f4e2f', 0, -4], spread: ['#7f4e2f', '#a2683f'],
        art: ({ owl }) => owl({ body: '#a2683f', belly: '#c79064', face: '#bb8156', streak: '#6b4228', wing: '#7f4e2f', eye: '#f5c92c', foot: '#cbb39a', beak: '#5d5148', ear: ['M25 28L28 7L41 14ZM75 28L72 7L59 14Z', '#8d5733'] }),
        model: ({ owl, hex }) => owl({ body: hex('#955d38'), dark: hex('#5f3b24'), pale: hex('#c9966c'), face: hex('#b67b50'), rim: hex('#6b442b'), iris: hex('#f3c622'), ear: [hex('#82502f'), 0.22, 0.09], horiz: 0.8, stand: { c: hex('#c2a88e') }, zoom: 0.96 }),
        voice: ({ soft, rep }) => ({ call: [['コホッ', [[0.05, 0.03, [0.7, 0.8], soft()], [0.12, 0, [0.9, 0.98, 0.85], soft()]]], ['コッ', [[0.09, 0, [0.85, 0.95, 0.8], soft()]]]],
          song: [['コホッ コホッ コホッ', rep(3, [0.05, 0.03, [0.7, 0.8], soft()], [0.13, 0.42, [0.9, 0.98, 0.85], soft()])]] }),
      },
      yanbarukuina: {
        name: 'ヤンバルクイナ', r: 3,
        note: '沖縄島の北の森にだけすむ。ほとんど飛べず、すばやく走る。',
        zones: ['leafB', 'leafF'], at: [330, 580, 15], runs: true, // 飛べない鳥
        chick: ['#33343a', '#6d6e74'], flap: ['#5f5a3a'],
        art: ({ song, INK, pa }) => song({ back: '#6f6a45', belly: '#f7f5ee', wing: '#5f5a3a', tail: 'short', leg: '#e0432f',
          inside: `${[54, 61, 68, 75, 82, 89].map((y) => `<path d="M40 ${y + 4}Q62 ${y} 88 ${y - 6}" stroke="${INK}" stroke-width="3.4" fill="none"/>`).join('')}${pa('M58 32C66 28 78 28 86 34V48C76 54 60 52 56 44Z', INK)}<path d="M66 41C58 42 50 46 44 53" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
          over: '<circle cx="69" cy="37" r="5" fill="#d8392b"/>', beakD: 'M78 34L101 42L78 46Z', beak: '#e0432f' }),
        model({ hex, bird, ss, paint, WHITE, K, box }) {
          const olive = hex('#6b6340'), red = hex('#d6301f');
          return bird({
            balls: [[0, -0.08, 0, 0.56, 0.41, 0.38], [0.42, 0.46, 0, 0.27, 0.24, 0.23], [0.3, 0.18, 0, 0.25, 0.29, 0.24], [-0.46, -0.1, 0, 0.32, 0.24, 0.24]], neck: [0.28, 0.12, 0], fur: [0.06, 0.035], zoom: 0.94, view: [0.06, 0.08],
            beak: { len: 0.38, r: 0.066, sharp: 0.6, c: (t) => (t > 0.85 ? hex('#f0e4d0') : red) }, eye: { a: 56, e: 9, r: 0.042, iris: hex('#c4281c') }, lid: hex('#4a4a48'), stand: { on: 'rock', y: -0.94, hip: [0.02, -0.42], z: 0.14, r: 0.034, toe: 1.5, c: red, thigh: 0.02, rock: hex('#6f8a58') },
            wing: { root: [0.1, 0.0], tip: [-0.68, -0.14], spread: 0.36, flight: [hex('#4f482e'), hex('#5a5336')], edge: hex('#7d7450'), covert: olive, covertEdge: hex('#827952') }, tail: { root: [-0.6, -0.06], dir: [-1, -0.2], len: 0.24, width: 0.07, n: 5, c: () => [hex('#4f482e')] },
            color: (c) => { const bars = ss(-0.15, 0.25, Math.sin(c.y * 46 + c.x * 6)); return paint(WHITE, [K, bars], [olive, c.B * ss(1, 0.6, c.t)], [K, c.H * ss(26, 14, c.e)], [olive, c.H * ss(20, 28, c.e)], [WHITE, ss(-0.1, 0.1, c.t) * ss(52, 62, c.a) * box(c.e, -12 - 12 * ss(70, 130, c.a), 3 - 12 * ss(70, 130, c.a), 3)]); },
          });
        },
        voice: ({ soft, reed, raw }) => ({ call: [['キョッ', [[0.09, 0, [1.7, 2.4], soft()]]], ['クリャッ', [[0.05, 0.02, [1.4, 1.9], reed()], [0.12, 0, [2.2, 1.6], reed()]]]],
          song: [['キョキョキョキョ キョー', [...Array.from({ length: 6 }, (_, i) => [0.07, 0.05, [1.6 + i * 0.1, 2.2 + i * 0.12], soft()]), [0.42, 0, [2.5, 2.9, 2.1], soft()]]], ['クルルル グワー', [[0.4, 0.06, [1.3, 1.6], reed({ am: 24 })], [0.35, 0, [1.7, 1.1], raw({ am: 40 })]]]] }),
      },
      shiroharakuina: {
        name: 'シロハラクイナ', r: 0,
        note: '沖縄では道ばたでも見かける。短い尾をぴくぴくさせて歩く。',
        zones: ['leafB', 'leafF'], at: [420, 580, 13.5],
        chick: ['#2e3234', '#5a5f62'], flap: ['#3e474d'],
        art: ({ song, pa, el }) => song({ back: '#4c565c', belly: '#fff', wing: '#3e474d', tail: 'short', tailC: '#3e474d', leg: '#b9b04a',
          inside: pa('M62 26C70 22 80 24 88 34V70H56C52 52 52 36 62 26Z', '#fff') + el(44, 90, 16, 9, '#b8602f'), beakD: 'M79 35L95 41L79 45Z', beak: '#c4bf4e', over: pa('M79 35L86 38L79 41Z', '#d8452f') }),
        model({ hex, bird, paint, WHITE, ss }) {
          const slate = hex('#444e54'), yel = hex('#b7b23f');
          return bird({
            balls: [[0, -0.08, 0, 0.53, 0.4, 0.36], [0.4, 0.44, 0, 0.27, 0.24, 0.23], [0.28, 0.17, 0, 0.25, 0.29, 0.24], [-0.44, -0.08, 0, 0.33, 0.23, 0.22]], neck: [0.27, 0.12, 0], fur: [0.06, 0.036], zoom: 0.94, view: [0.04, 0.1],
            beak: { len: 0.27, r: 0.055, sharp: 0.6, c: (t) => (t < 0.28 ? hex('#cf4430') : yel) }, eye: { a: 56, e: 9, r: 0.045, iris: hex('#8f2a1e') }, lid: hex('#c4c8ca'), stand: { on: 'rock', y: -0.96, hip: [0.02, -0.4], z: 0.12, r: 0.028, toe: 1.7, c: yel, rock: hex('#6f8a58') },
            wing: { root: [0.1, 0.0], tip: [-0.76, -0.1], spread: 0.35, flight: [hex('#2f373c'), hex('#384146')], edge: hex('#566268'), covert: slate, covertEdge: hex('#5b676d') }, tail: { root: [-0.6, -0.02], dir: [-1, 0.25], len: 0.28, width: 0.07, n: 5, c: () => [hex('#363f44')] },
            color: (c) => paint(WHITE, [hex('#b0592a'), ss(-0.35, -0.55, c.x) * ss(0.2, -0.1, c.by)], [slate, c.B], [slate, ss(0.24, 0.33, c.z) * ss(-0.5, -0.2, c.by) * (1 - c.H)], [WHITE, ss(-0.75, -0.45, c.t) * ss(96, 80, c.a) * ss(34, 22, c.e)]),
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['コッ', [[0.06, 0, [1.2, 1.5], soft()]]], ['クワッ', [[0.13, 0, [1.1, 1.7, 1], reed()]]]],
          song: [['クワックワッ コッコッコッ', [...rep(2, [0.14, 0.07, [1.1, 1.8, 1], reed()]), ...rep(5, [0.06, 0.07, [1.2, 1.5], soft()])]]] }),
      },
      kanmuriwashi: {
        name: 'カンムリワシ', r: 3,
        note: '石垣島と西表島にすむワシ。興奮すると、頭の羽がかんむりのように開く。',
        zones: ['gajuUp', 'gajuLow'], at: [400, 216, 16.5],
        chick: ['#d8cbb8', '#fbf5ea'], flap: ['#4b382c'],
        art: ({ song, pa, INK, el }) => song({ back: '#6e5340', belly: '#8d6c52', wing: '#4b382c', bar: '#d9c6ae', tail: 'mid', tailC: '#33281f', leg: '#edbd36',
          under: `${pa('M60 22C50 10 38 8 28 14C36 16 42 22 48 34Z', INK)}<path d="M36 14l8 8M44 12l6 9" stroke="#fff" stroke-width="2.4"/>`, inside: [[54, 66], [64, 62], [74, 66], [58, 76], [69, 75], [80, 76], [52, 86], [64, 86], [75, 86]].map(([x, y]) => el(x, y, 2.3, 2.3, '#fff')).join(''),
          over: `${pa('M74 32C80 30 86 32 89 35L86 45L76 46Z', '#f2c535')}<path d="M58 30L74 33" stroke="#33281f" stroke-width="3.4" stroke-linecap="round"/>`, beakD: 'M78 33C89 32 96 39 92 50C88 45 84 46 78 46Z', beak: '#3a3d40' }),
        model({ hex, build, V, K, WHITE, paint, ss }) {
          const brown = hex('#5f4634'), dark = hex('#30241b');
          return build.inuwashi({ brown, dark, gold: hex('#4a3729'), mid: hex('#7d6049'), nape: hex('#6e5442'), covertEdge: hex('#d9c8b0'),
            crest(m, hc) { for (let i = 0; i < 13; i++) { const k = i / 6 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.1 - 0.03 * a - 0.34 * t, 0.2 - 0.09 * a + (0.12 - 0.1 * a) * t - 0.16 * t * t, k * (0.17 + 0.08 * t)]), n: V.norm([-0.7, 1, k]) }), 0.075, K, { c: hex('#2b2320'), from: 0.6, both: true }, 1, { c: WHITE, from: 0.42, to: 0.66 }); } },
            more: { zoom: 0.94, beak: { len: 0.18, r: 0.095, hook: 0.13, curve: 0.05, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.4 ? hex('#f0c22c') : hex('#33363a')), e: -8 }, eye: { a: 48, e: 9, r: 0.05, iris: hex('#f2c21e'), ring: hex('#efc02c') },
              color: (c) => paint(brown, [hex('#8a6a50'), ss(-0.05, 0.15, c.x) * (1 - c.H) * 0.8], [WHITE, ss(0.72, 0.86, Math.sin(c.y * 26) * Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 11)) * (1 - ss(-0.1, 0.2, c.t))], [dark, c.H * ss(16, 28, c.e)]) } });
        },
        voice: ({ rep }) => ({ call: [['ピィ', [[0.16, 0, [2.3, 2.8, 2.5]]]], ['フィーヨ', [[0.34, 0, [2.2, 2.8, 1.9]]]]],
          song: [['ピィッピィッ フィーヨー', [...rep(2, [0.12, 0.08, [2.4, 2.8]]), [0.55, 0, [2.3, 2.9, 2.7, 1.8]]]]] }),
      },
      rokku: {
        name: 'ロックちょう', r: 4,
        note: '「千夜一夜物語」に出てくる、とても大きな鳥。ゾウをつかんで飛ぶという。',
        zones: ['gajuUp', 'leafB', 'leafF'], at: [250, 500, 25],
        chick: ['#c98a5a', '#f6dca8'], flap: ['#5f2a22'],
        art: ({ song, pa }) => song({ back: '#8f3f2a', belly: '#e0a052', wing: '#5f2a22', bar: '#f4c452', tail: 'mid', tailC: '#5f2a22', leg: '#f0b72f',
          inside: pa('M34 48C38 28 50 14 66 14C58 30 56 46 44 60Z', '#f0b840') + '<path d="M52 62q5 5 10 0t10 0t10 0M48 71q5 5 10 0t10 0t10 0t10 0M50 80q5 5 10 0t10 0t10 0" stroke="#b56a2e" stroke-width="2.6" fill="none"/>', beakD: 'M77 31C92 28 101 38 97 53C92 46 86 46 77 46Z', beak: '#3d3431',
          over: `${pa('M77 31C82 29 87 30 90 33L87 45L77 46Z', '#f4c03a')}<path d="M58 29L76 33" stroke="#4a1f18" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M54 21C46 14 40 13 33 15" stroke="#c9502f"/><path d="M58 19C52 9 46 6 38 5" stroke="#f0b840"/><path d="M64 18C61 8 57 3 50 -1" stroke="#c9502f"/></g>` }),
        model({ hex, build, V }) {
          const red = hex('#a8402a'), gold = hex('#eeb23c');
          return build.inuwashi({ brown: hex('#86341f'), dark: hex('#4d1f17'), gold, mid: hex('#c9803c'), nape: hex('#ffd56a'), covertEdge: gold,
            crest(m, hc) { for (let i = 0; i < 9; i++) { const k = i / 4 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.04 - 0.05 * a - 0.46 * t, 0.2 - 0.06 * a + (0.24 - 0.08 * a) * t - 0.24 * t * t, k * (0.13 + 0.14 * t)]), n: V.norm([-0.6, 1, k]) }), 0.05, i % 2 ? red : gold, { c: gold, from: 0.6, both: true }, 1); } },
            more: { zoom: 0.84 } });
        },
        voice: ({ raw, reed }) => ({ call: [['グォッ', [[0.24, 0, [0.5, 0.7, 0.42], raw({ am: 30 })]]], ['キェー', [[0.34, 0, [1.3, 1.8, 1.1], reed({ am: 34 })]]]],
          song: [['グォーン キェーー', [[0.55, 0.08, [0.42, 0.62, 0.4], raw({ am: 24 })], [0.7, 0, [1.3, 1.9, 1.7, 0.95], reed({ am: 30 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
