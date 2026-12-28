/* さとやま：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const TREE = ['up', 'low']; // 行き先
  const area = {
    name: 'さとやま', base: 1, legendNeed: 14, // 鳥がふえても、14種に出会えば伝説の鳥が生まれる
    eggs: [
      { id: 'futsu', name: 'ふつうのたまご', cost: 30, grow: 1.2, time: 20, odds: [75, 23, 2, 0], color: '#f4ead6', spot: '#b98d5e' },
      { id: 'mori', name: 'もりのたまご', cost: 5000, grow: 1.28, time: 180, odds: [12, 60, 27, 1], color: '#b9dba6', spot: '#4f8a4a' },
      { id: 'sora', name: 'そらのたまご', cost: 1e6, grow: 1.34, time: 900, odds: [0, 20, 62, 18], color: '#a9d8f2', spot: '#3c7fb5' },
      { id: 'niji', name: 'にじのたまご', legend: true, cost: 2e8, grow: 1.24, time: 3600, odds: [0, 0, 35, 65], color: '#f7c3d6', spot: '#8b6fd0' },
    ],
    feeder: { at: [37.5, 84.3], roof: ['#a8483a', '#c25b48'], food: ({ acorn }) => acorn },
    ground: ['back', 'front'], water: ['pond'],
    zones: ({ between, lineY }) => {
      const up = lineY([[60, 191], [100, 196], [222, 212], [342, 220], [450, 228], [560, 238], [610, 244]]);
      const low = lineY([[60, 343], [92, 345], [206, 353], [322, 359], [436, 363], [552, 370], [600, 374]]);
      return {
        up: (r) => { const x = between(r, 70, 600); return [x, up(x)]; },
        low: (r) => { const x = between(r, 70, 590); return [x, low(x)]; },
        twig: (r) => [between(r, 735, 750), 206],
        back: (r) => [between(r, 60, 610), between(r, 480, 498)],
        front: (r) => [between(r, 345, 480), between(r, 550, 586)],
        pond: (r) => [between(r, 75, 225), between(r, 540, 560)],
      };
    },
    scene: ({ leaf, tuft }) => `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true">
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
  </svg>`,
    track: { bpm: 92, grid: 8, key: 65, lead: 'pluck',
      A: ['15634145', '5-3-5-8- 7-5-9--- 8-6-3-6- 5---..3- 4-6-8-6- 5-3-1-3- 4-6-4-1- 2-----5-'],
      A2: ['15634151', '5-3-5-8- 7-5-9-7- a-8-6-8- 7---5--- 6-8-a-8- 5-8-5-3- 2-5-4-2- 1------.'],
      B: ['45362511', '6--56-8- 7--67-9- 7-5-3-5- 6---8--- 4-6-9-8- 7-5-7-9- 8-5-3-5- 8-----..'] },
    /* 庭づくり。items: 置けるもの。at: 根もとの位置 (800×600) と幅%。front: 鳥より手前にかく
       scenes: できごと。items がそろい、time の時間帯に cast の鳥が庭にいると起きる。
       cast の道すじは [x, y, しぐさ, 左を向くか] で、全員が集まってから順に進む。fx は舞うものと、その位置 */
    yard: {
      items: {
        kaki: { name: '柿の木', note: '秋の実が、いつもたわわ', at: [540, 500, 22], art: ({ el, pa }) => ['0 0 176 190', `<g fill="none" stroke="#6b4a33" stroke-linecap="round"><path d="M88 188C92 150 84 130 88 84" stroke-width="13"/><path d="M88 120C66 110 40 104 16 104M88 112C112 104 138 104 162 102M88 92C76 70 64 60 54 40M88 92C104 70 116 62 126 38" stroke-width="7"/></g>
          ${[[40, 66, 32], [88, 40, 38], [136, 64, 32], [20, 92, 17], [158, 90, 16]].map(([x, y, r]) => el(x, y, r, r * 0.84, '#7f9b45')).join('')}${[[56, 56, 20], [106, 30, 22], [128, 74, 18]].map(([x, y, r]) => el(x, y, r, r * 0.8, '#97b356')).join('')}
          ${[[26, 84], [50, 88], [66, 52], [92, 66], [98, 28], [122, 56], [136, 90], [156, 78], [40, 50]].map(([x, y]) => el(x, y + 2, 9.5, 8.6, '#ee7d23') + el(x - 3, y - 1, 2.6, 2, '#ffb36b') + pa(`M${x - 6} ${y - 6}L${x} ${y - 3}L${x + 6} ${y - 6}L${x} ${y - 9}Z`, '#5d7a35')).join('')}`] },
        tsubaki: { name: 'ツバキのしげみ', note: 'あまいみつの、赤い花', at: [400, 502, 19], art: ({ el }) => ['0 0 152 122', `<path d="M76 120V74M76 104L46 80M76 98L108 78" stroke="#6b4a33" stroke-width="8" stroke-linecap="round" fill="none"/>${[[38, 72, 34], [76, 44, 40], [114, 70, 34], [76, 82, 34]].map(([x, y, r]) => el(x, y, r, r * 0.9, '#2f6f45')).join('')}${[[50, 40, 9], [100, 40, 9], [30, 86, 8], [122, 86, 8], [76, 66, 9]].map(([x, y, r]) => el(x, y, r * 1.8, r, '#458a56', -20)).join('')}
          ${[[36, 58], [74, 26], [112, 54], [62, 84], [98, 86]].map(([x, y]) => [0, 72, 144, 216, 288].map((a) => el(x + 6.5 * Math.cos(a / 57.3), y + 6.5 * Math.sin(a / 57.3), 6.6, 6.6, '#d83a4a')).join('') + el(x, y, 5, 5, '#f8d15a')).join('')}`] },
        mizu: { name: '石の水ばち', note: '水あびにちょうどいい深さ', at: [445, 594, 14], front: true, art: ({ el, pa }) => ['0 0 112 52', `${el(56, 13, 52, 11, '#a9a59c')}${el(56, 13, 44, 8, '#8ed0ea')}<path d="M28 13h22M62 16h20" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>${pa('M4 14C14 30 98 30 108 14C108 34 92 50 56 50C20 50 4 34 4 14Z', '#8b877e')}${pa('M4 14C14 30 60 28 70 26C50 34 40 42 36 48C16 44 4 32 4 14Z', '#a19c92')}`] },
        kuchiki: { name: 'くち木', note: 'すき間に虫や木の実', at: [104, 504, 22], art: ({ el, pa }) => ['0 0 176 50', `${pa('M14 12H152C166 12 172 22 172 30S166 48 152 48H14Z', '#7a583d')}<path d="M36 20h42M60 30h60M30 39h40M108 20h34M100 40h44" stroke="#5e412c" stroke-width="3" stroke-linecap="round"/>${el(15, 30, 13, 18, '#b88d5f')}${el(15, 30, 8, 11, '#9b7148')}${el(15, 30, 3.4, 5, '#7a583d')}${el(96, 11, 24, 5, '#7ea14f')}${el(136, 12, 14, 4, '#8fb25c')}<path d="M52 12V3M64 12V6" stroke="#f1e4c9" stroke-width="4"/>${pa('M43 5C44 -3 60 -3 61 5Z', '#d8643e')}${pa('M57 8C58 2 70 2 71 8Z', '#d8643e')}`] },
        doro: { name: 'どろんこの水たまり', note: 'やわらかい土と、小さな虫', at: [328, 598, 16], art: ({ el }) => ['0 0 128 32', `${el(64, 17, 62, 14, '#8a6a49')}${el(64, 17, 50, 10, '#6f5238')}${el(54, 15, 28, 5, '#9cc3cf')}<path d="M40 15h14" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>${el(104, 13, 7, 3.4, '#a58359')}${el(22, 22, 6, 3, '#a58359')}`] },
        subako: { name: '巣箱', note: '入り口は、小鳥にちょうどいい', at: [684, 356, 10], art: ({ el, pa }) => ['0 0 80 88', `${pa('M12 26H68V84H12Z', '#c39456')}${pa('M12 26H26V84H12Z', '#a97b44')}<path d="M12 46H68M12 66H68" stroke="#a97b44" stroke-width="2"/>${pa('M40 2L78 24L74 32H6L2 24Z', '#8a5a34')}${el(42, 48, 10.5, 10.5, '#3a2a1e')}<path d="M42 68V72" stroke="#6b4a33" stroke-width="5" stroke-linecap="round"/>`] },
      },
      scenes: {
        kaki: { name: '柿の取りあい', items: ['kaki'], time: ['yu'], hint: '夕ぐれの庭。あまい実をめぐって、緑の小鳥と尾の長い鳥が…', text: '同じ実をねらった、メジロとオナガ。つついては場所をかえて、けっきょく半分ずつ。',
          cast: { mejiro: [[492, 408, 'peck'], [588, 404, 'peck', 1], [492, 408, 'peck']], onaga: [[590, 402, 'peck', 1], [488, 406, 'peck'], [590, 402, 'peck', 1]] }, fx: [['leaf', 540, 380]] },
        mizuabi: { name: '水あびの順番まち', items: ['mizu'], time: ['asa'], hint: '朝いちばん、水のまわりに小鳥が3羽。だれが先にはいる？', text: 'シジュウカラ、ヤマガラ、スズメ。1羽がはいると、あとの2羽はならんで待つ。',
          cast: { shijukara: [[445, 580, 'splash'], [272, 592, 'peer'], [355, 592, 'peer']], yamagara: [[355, 592, 'peer'], [445, 580, 'splash'], [272, 592, 'peer']], suzume: [[272, 592, 'peer'], [355, 592, 'peer'], [445, 580, 'splash']] }, fx: [['drop', 445, 560]] },
        suzukuri: { name: 'どろをはこぶツバメ', items: ['doro'], time: ['asa', 'hiru'], hint: '明るいうち、水たまりのふち。巣の材料をさがしているのは？', text: 'ツバメの巣は、どろとかれ草でできている。小さなくちばしで、何百回も運ぶ。',
          cast: { tsubame: [[318, 592, 'peck'], [540, 236, 'peer', 1], [344, 592, 'peck', 1], [470, 230, 'peer', 1]] }, fx: [] },
        kakushi: { name: 'ヤマガラのかくしごと', items: ['kuchiki'], time: ['hiru'], hint: '昼の古い木のすき間に、だいじなものをしまう鳥がいる。', text: 'ヤマガラは、木の実をすき間にかくして冬にそなえる。かくした場所は、だいたい覚えている。',
          cast: { yamagara: [[60, 470, 'peck'], [142, 470, 'peck'], [84, 470, 'peer', 1]] }, fx: [] },
        shitami: { name: '巣箱の下見', items: ['subako'], time: ['asa'], hint: '朝、木にかけた小さな家を、のぞきに来たのはだれ？', text: 'シジュウカラが、屋根の上から入り口をのぞいている。気に入ったら、さえずって知らせる。',
          cast: { shijukara: [[684, 276, 'peck'], [560, 370, 'sing'], [684, 276, 'peer', 1]] }, fx: [['note', 600, 300]] },
        yoban: { name: '月夜の見はり番', items: ['subako'], time: ['yoru'], hint: '夜ふけ、木にかけた家の屋根に、丸い顔のお客さん。', text: 'フクロウは音で獲物をさがす。葉のすれる音も、羽音も、ぜんぶ聞いている。',
          cast: { fukuro: [[684, 276, 'peer'], [560, 238, 'sing'], [684, 276, 'peer']] }, fx: [['star', 640, 180]] },
        tobikomi: { name: '青い矢の朝ごはん', items: ['kuchiki'], time: ['asa'], hint: '朝の池のほとり。古い木の上から、青い鳥が水面をじっと…', text: 'カワセミが、くち木から池へまっすぐ飛びこんだ。小魚をつかまえて、もとの場所へ。',
          cast: { kawasemi: [[140, 470, 'peer'], [170, 560, 'splash'], [80, 470, 'peck']] }, fx: [['drop', 170, 540]] },
        hanaike: { name: '花びらの池', items: ['tsubaki'], time: ['hiru'], hint: '昼、赤い花が水にうかぶころ。かざり羽の水鳥が、あいだをぬって泳ぐ。', text: '落ちたツバキの花が、池にうかんでゆれる。オシドリが、よけながらゆっくり通っていく。',
          cast: { oshidori: [[90, 556, 'peer'], [205, 552, 'peer'], [120, 558, 'peer', 1]] }, fx: [['petal', 150, 470], ['petal', 380, 420]] },
        yugure: { name: '夕ぐれの青いしっぽ', items: ['kuchiki'], time: ['yu'], hint: '日がしずむまえ。古い木の上で、青い尾を上下にふる鳥。', text: 'ルリビタキは、尾をぴっ、ぴっとふりながら虫をさがす。きょう最後のひとまわり。',
          cast: { ruribitaki: [[70, 470, 'peck'], [146, 470, 'peer', 1], [92, 470, 'peck']] }, fx: [['leaf', 110, 420]] },
        kakekko: { name: '水たまりの全力走', items: ['doro'], time: ['hiru'], hint: '昼、小さな虫をおいかけて、白と黒の鳥が走る、走る。', text: 'ハクセキレイは、ぴょんぴょんではなく、足を交互に出して走る。止まると、尾をふる。',
          cast: { sekirei: [[270, 592, 'peck'], [390, 592, 'peck', 1], [280, 592, 'peck'], [370, 592, 'peck', 1]] }, fx: [] },
        toki: { name: 'とき色の夕ぐれ', items: ['doro'], time: ['yu'], hint: '夕やけの色と、同じ色の翼。長いくちばしで、どろの中をさぐる。', text: 'トキは、くちばしの先でさぐって、見えない獲物を見つける。夕日で、翼がいっそう赤い。',
          cast: { toki: [[300, 594, 'peck'], [376, 592, 'peck', 1], [330, 594, 'peer']] }, fx: [['star', 340, 480]] },
        hatsune: { name: '花かげの歌', items: ['tsubaki'], time: ['asa'], hint: '朝、赤い花のしげみから、だれもが知っている歌。となりで花に夢中なのは？', text: 'ウグイスが歌い、メジロは花のみつに夢中。歌のほうがよく聞こえるのに、見つかるのはいつもメジロ。',
          cast: { uguisu: [[352, 432, 'sing'], [350, 432, 'sing']], mejiro: [[448, 430, 'peck', 1], [420, 392, 'peck', 1]] }, fx: [['note', 340, 350], ['petal', 420, 400]] },
        ootaka: { name: '王さまの水あび', items: ['mizu'], time: ['hiru'], hint: '昼、水のまわりがしんとする。小鳥たちは、枝の上から見ているだけ。', text: 'オオタカにも、水あびの時間はある。シジュウカラとスズメは、終わるまで枝の上でおとなしく。',
          cast: { ootaka: [[445, 580, 'splash'], [445, 580, 'splash']], shijukara: [[300, 357, 'peer'], [300, 357, 'peer']], suzume: [[200, 352, 'peer'], [200, 352, 'peer']] }, fx: [['drop', 445, 540]] },
        nemuri: { name: 'ならんでおやすみ', items: ['kaki'], time: ['yoru'], hint: '夜、実のなる木の上の枝。大きい鳥と小さい鳥が、くっついて…', text: 'キジバトとスズメが、肩をよせてねむっている。寒い夜は、羽をふくらませると温かい。',
          cast: { kijibato: [[462, 365, 'sleep'], [462, 365, 'sleep']], suzume: [[374, 361, 'sleep'], [374, 361, 'sleep']] }, fx: [['zzz', 440, 280]] },
        sankocho: { name: '長い尾のひとしずく', items: ['mizu', 'tsubaki'], time: ['asa'], hint: '朝、赤い花のしげみと水のあいだ。長い尾の鳥が、一瞬だけ水にふれる。', text: 'サンコウチョウは、飛びながら水にさっとふれて水あびをする。花の上で、しずくをはらった。',
          cast: { sankocho: [[400, 402, 'peer'], [445, 580, 'splash'], [400, 402, 'sing', 1]] }, fx: [['drop', 445, 550]] },
        yoake: { name: 'ほうおうの夜明け', items: ['kaki', 'tsubaki', 'mizu'], time: ['asa'], hint: '赤い実と、赤い花と、すんだ水。3つがそろった朝、伝説の鳥がまいおりる。', text: 'ほうおうが、水ばちのそばにまいおりた。小鳥たちは枝にならんで、声もわすれて見つめている。',
          cast: { houou: [[360, 592, 'glow'], [360, 592, 'glow']], uguisu: [[190, 351, 'peer'], [190, 351, 'peer']], mejiro: [[290, 357, 'peer'], [290, 357, 'peer']], shijukara: [[390, 361, 'peer', 1], [390, 361, 'peer', 1]] }, fx: [['star', 360, 480], ['petal', 420, 360]] },
      },
    },
    birds: {
      suzume: {
        name: 'スズメ', r: 0,
        note: '人の暮らしのそばが好き。水あびも砂あびもする。',
        zones: [...TREE, 'back', 'front'], at: [350, 584, 12.5],
        chick: ['#b98a63', '#eddcc3'], flap: ['#7d5233'],
        art: ({ song, pa, CAP, el, INK }) => song({ back: '#a8734a', belly: '#efe3cf', wing: '#7d5233', bar: '#f1e4cd',
          inside: pa(CAP, '#87482c') + el(66, 45, 15, 9, '#fbf5ea') + el(60, 46, 5, 4.5, INK) + el(79, 50, 6, 6, INK) }),
        model({ hex, song, ss, paint, K, WHITE, near, box }) {
          const cap = hex('#7d3f26'), back = hex('#96653f'), buff = hex('#dccfbc'), grey = hex('#e9e2d6');
          return song({
            beak: { len: 0.15, r: 0.066, sharp: 0.8 }, stand: { c: hex('#b58a78') }, lid: hex('#b9a394'),
            wing: { flight: [hex('#4c3425'), hex('#5a3e2b')], edge: hex('#b48a5e'), covert: hex('#6d3f25'), covertEdge: hex('#a3714a'), bar: 2, barColor: hex('#f1e6d2') },
            tail: { c: () => [hex('#59402f'), hex('#8a6a4c')] },
            color: (c) => {
              const line = 17 - 32 * ss(95, 150, c.a), streak = ss(0.35, 0.8, Math.sin(c.z * 42 + Math.sin(c.x * 6)));
              const bodyC = paint(grey, [buff, ss(-0.1, -0.5, c.x) + ss(0.25, 0.38, c.z) * 0.6], [back, c.B], [K, c.B * streak * 0.75 * ss(0.3, 0.1, c.x)]);
              return paint(bodyC, [WHITE, c.H], [cap, c.H * ss(line - 4, line + 4, c.e)], [K, c.H * near((c.a - 90) / 17, (c.e + 14) / 14, 1)], [K, c.H * box(c.a, -9, 47, 5) * box(c.e, -9, 15, 4)], [K, ss(-0.15, 0.1, c.t) * box(c.a, -9, 24, 6) * ss(-8, -16, c.e) * ss(0.1, 0.3, c.x)]);
            },
          });
        },
        voice: ({ rep, raw }) => ({ call: [['チュン', [[0.09, 0, [3.6, 5.2, 3.2]]]], ['チュチュン', [[0.05, 0.04, [4.2, 5, 4]], [0.1, 0, [3.6, 5.4, 3]]]], ['ジュジュッ', rep(2, [0.07, 0.04, [3.4, 3], raw({ am: 70 })])]],
          song: [['チュン チュク チー', [[0.08, 0.09, [3.6, 5.1, 3.3]], [0.05, 0.04, [4.6, 3.8]], [0.05, 0.08, [3.4, 4.2]], [0.16, 0, [4.6, 4.3, 3.7]]]]] }),
      },
      mejiro: {
        name: 'メジロ', r: 0,
        note: '花のみつが大好物。目のまわりの白い輪が目じるし。',
        zones: TREE, at: [322, 359, 12],
        chick: ['#b5c96a', '#f0ecd0'], flap: ['#7f9c2c'],
        art: ({ song, el }) => song({ back: '#9dba3c', belly: '#f0ecda', wing: '#7f9c2c', tail: 'short',
          inside: el(74, 52, 12, 8, '#e9d44a'), over: '<circle cx="69" cy="37" r="6.6" fill="#fff"/>' }),
        model({ hex, song, paint, ss, box, K }) {
          const g = hex('#98ab35'), y = hex('#e6cf3c'), belly = hex('#eeeae0'), flank = hex('#cbb29a');
          return song({
            balls: [[0, -0.05, 0, 0.53, 0.44, 0.43], [0.32, 0.4, 0, 0.35, 0.32, 0.32], [-0.44, -0.14, 0, 0.36, 0.22, 0.22]],
            eye: { r: 0.05, ring: hex('#ffffff'), iris: hex('#8a5a2c') }, beak: { len: 0.18, r: 0.033, curve: 0.02 }, stand: { c: hex('#6d747c') }, lid: hex('#b9c37a'),
            wing: { flight: [hex('#4b4f26'), hex('#565b2a')], edge: hex('#a9b944'), covert: hex('#8a9c33'), covertEdge: hex('#a3b445') }, tail: { len: 0.55, c: () => [hex('#565b2a'), hex('#8f9f3a')] },
            color: (c) => paint(belly, [flank, ss(0.2, 0.36, c.z) * (1 - c.B) * 0.7], [g, Math.max(c.B, c.H)], [y, ss(-0.35, 0.05, c.t) * ss(-10, -26, c.e) * ss(100, 70, c.a)], [y, 0.5 * c.H * box(c.a, -9, 25, 9) * ss(25, 5, c.e)], [K, 0.55 * c.H * box(c.a, 22, 42, 6) * box(c.e, -3, 9, 4)]),
          });
        },
        voice: ({ rep }) => ({ call: [['チィー', [[0.26, 0, [4.7, 4.9, 4.2], { fm: [28, 0.12] }]]], ['チュルル', [[0.26, 0, [4.6, 3.7], { fm: [24, 0.5] }]]]],
          song: [['チーチュルチーチュル', rep(2, [0.13, 0.03, [4.8, 4.4]], [0.07, 0.02, [3.4, 5]], [0.07, 0.02, [5.2, 3.6]], [0.09, 0.03, [3.8, 4.9, 4.1]])], ['チュルチュルチー', [...rep(3, [0.06, 0.02, [3.5, 4.9]], [0.06, 0.03, [4.7, 3.8]]), [0.24, 0, [4.6, 4.9, 4.4]]]]] }),
      },
      shijukara: {
        name: 'シジュウカラ', r: 0,
        note: '胸に黒いネクタイ模様。鳴き声を組み合わせて伝え合う。',
        zones: [...TREE, 'back'], at: [436, 363, 13],
        chick: ['#8d9c96', '#f4f1dc'], flap: ['#6f8797'],
        art: ({ song, pa, CAP, INK, el }) => song({ back: '#8fa88c', belly: '#fbfaf4', wing: '#6f8797', bar: '#fff',
          inside: pa(CAP, INK) + pa('M30 40H84V56H30Z', INK) + el(61, 45, 11, 8, '#fff') + pa('M72 52L82 54L74 92L66 92Z', INK) }),
        model({ hex, song, WHITE, ss, paint, K, near }) {
          const olive = hex('#8f9c4c'), slate = hex('#6f8494');
          return song({
            beak: { len: 0.13, r: 0.045 }, stand: { c: hex('#5d6a75') }, lid: hex('#5a5f66'), eye: { e: 10 },
            wing: { flight: [hex('#2f3a44'), hex('#3a4752')], edge: hex('#a9bccb'), covert: slate, covertEdge: hex('#8ca2b3'), bar: 1, barColor: WHITE },
            tail: { len: 0.78, c: (a) => (a > 0.9 ? [WHITE] : [hex('#3b4650'), slate]) },
            color: (c) => {
              const tie = ss(0.1, 0.065, c.z) * ss(-0.05, -0.3, c.by) + ss(0.3, 0.16, c.z) * ss(-0.6, 0.1, c.by) * ss(0.22, 0.4, c.x);
              return paint(WHITE, [hex('#e4ded0'), ss(0.25, 0.4, c.z) * 0.7], [slate, c.B], [olive, c.B * ss(-0.12, 0.12, c.x)], [K, Math.min(1, tie)], [K, Math.max(c.H, ss(-0.05, 0.2, c.t) * ss(110, 90, c.a))], [WHITE, ss(-0.1, 0.12, c.t) * near((c.a - 82) / 33, (c.e + 17) / 18, 1)], [WHITE, 0.7 * ss(0.02, 0.12, c.t) * near((c.a - 178) / 26, (c.e + 22) / 11, 1)]);
            },
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ツピッ', [[0.06, 0.03, [6.2, 6]], [0.1, 0, [4.4, 4.2]]]], ['ヂヂヂヂ', rep(4, [0.05, 0.025, [3.6, 3.3], raw({ am: 90 })])]],
          song: [['ツツピー ツツピー', rep(2, [0.06, 0.04, [6, 5.8]], [0.06, 0.04, [6, 5.8]], [0.2, 0.09, [4.3, 4.2]])], ['ツピツピツピ', rep(4, [0.08, 0.03, [5.9, 5.7]], [0.11, 0.05, [3.9, 3.8]])]] }),
      },
      tsubame: {
        name: 'ツバメ', r: 0,
        note: '春に南の国から渡ってきて、軒先に泥の巣をつくる。',
        zones: [...TREE, 'twig'], at: [560, 238, 13],
        chick: ['#5d6f94', '#f6ece0'], flap: ['#1c3158'],
        art: ({ song, el, pa }) => song({ back: '#27406f', belly: '#fbf7ef', wing: '#1c3158', tail: 'fork',
          inside: el(80, 48, 13, 10, '#b8452f') + pa('M56 56C66 62 76 60 84 56V62C74 66 64 66 54 61Z', '#27406f'), beakD: 'M80 37L89 41L80 44Z' }),
        model({ hex, song, paint, ss, box }) {
          const blue = hex('#1c2f5c'), red = hex('#a33a22'), cream = hex('#f6efe4');
          return song({
            balls: [[0, -0.04, 0, 0.54, 0.4, 0.4], [0.38, 0.34, 0, 0.32, 0.28, 0.3], [-0.5, -0.14, 0, 0.38, 0.19, 0.2]], fur: [0.065, 0.035],
            beak: { len: 0.1, r: 0.042, wide: 1.5, sharp: 0.7 }, eye: { a: 56, e: 10 }, lid: hex('#3c4a72'), stand: { hip: [0, -0.38], c: hex('#4a4040') },
            wing: { root: [0.16, 0.0], tip: [-1.35, -0.26], spread: 0.32, zt: 0.12, flight: [hex('#1a2140'), hex('#212a4c')], edge: hex('#33406b'), covert: blue, covertEdge: hex('#2f4a86') },
            tail: { root: [-0.7, -0.16], len: 0.62, fork: 1.35, spread: 0.075, width: 0.055, c: () => [hex('#1a2140'), hex('#2a3763')] },
            color: (c) => paint(cream, [blue, Math.max(c.B, c.H, ss(-0.55, -0.2, c.t) * ss(0.1, 0.25, c.x))], [red, ss(-0.2, 0.05, c.t) * ss(-2, -14, c.e) * ss(72, 52, c.a)], [red, c.H * box(c.a, -9, 26, 6) * box(c.e, 8, 38, 6)]),
          });
        },
        voice: ({ soft, rep, raw }) => ({ call: [['ツピッ', [[0.05, 0.03, [4, 5.4]], [0.06, 0, [5.2, 4.2]]]], ['チュビッ', [[0.05, 0.02, [3.2, 4.8]], [0.07, 0, [4.4, 3.2], soft({ am: 60 })]]]],
          song: [['チュピチュルリ ジー', [...rep(2, [0.05, 0.02, [3.4, 5]], [0.05, 0.02, [4.8, 3.2]], [0.04, 0.02, [4, 5.6]], [0.06, 0.03, [5, 3.6]]), [0.42, 0.02, [2.9, 2.7], raw({ am: 48, v: 0.8 })], [0.07, 0, [3.6, 5.4]]]]] }),
      },
      uguisu: {
        name: 'ウグイス', r: 1,
        note: '「ホーホケキョ」で春を告げる。姿はなかなか見せない。',
        zones: TREE, at: [206, 353, 13],
        chick: ['#a3a279', '#e8e4cd'], flap: ['#6f7046'],
        art: ({ song }) => song({ back: '#8a8a5c', belly: '#e3dfc9', wing: '#6f7046', tail: 'mid',
          inside: '<path d="M56 32C64 29 74 30 82 33" stroke="#ddd8b8" stroke-width="3.4" fill="none"/>', beak: '#8a6b48' }),
        model({ hex, song, paint, ss, box }) {
          const up = hex('#85795a'), under = hex('#dcd6c4');
          return song({
            balls: [[0, -0.06, 0, 0.53, 0.41, 0.39], [0.37, 0.38, 0, 0.31, 0.28, 0.28], [-0.46, -0.16, 0, 0.37, 0.2, 0.2]],
            beak: { len: 0.19, r: 0.036, c: hex('#5d4a38') }, eye: { r: 0.047 }, stand: { c: hex('#9a7a62') }, lid: hex('#b5a98a'),
            wing: { flight: [hex('#5c4f38'), hex('#665940')], edge: hex('#94865f'), covert: hex('#7b6e4f'), covertEdge: hex('#8f825f') }, tail: { len: 0.88, width: 0.062, c: () => [hex('#5f533c'), hex('#7d7053')] },
            color: (c) => paint(under, [hex('#b8ad90'), ss(0.18, 0.36, c.z) * 0.6], [up, c.B], [up, c.H * ss(-18, -2, c.e)], [hex('#efe9d3'), c.H * box(c.a, 12, 118, 7) * box(c.e - 4 * ss(60, 20, c.a), 17, 27, 3)], [hex('#4d432f'), c.H * box(c.a, 14, 108, 7) * box(c.e, 2, 13, 4)]),
          });
        },
        voice: ({ raw, rep }) => ({ call: [['チャッ', [[0.05, 0, [3.4, 2.4], raw()]]], ['チャッチャッ', rep(2, [0.05, 0.17, [3.4, 2.4], raw()])]],
          song: [['ホーホケキョ', [[0.8, 0.03, [1.35, 1.37]], [0.09, 0.02, [2, 2.3]], [0.09, 0.02, [3.9, 2.8]], [0.17, 0, [2.2, 4, 1.9]]]], ['ホーーホケッキョ', [[1, 0.03, [1.55, 1.57]], [0.08, 0.02, [2.3, 2.6]], [0.07, 0.07, [4.2, 3]], [0.19, 0, [2.4, 4.3, 2]]]], ['ケキョケキョケキョ', rep(5, [0.07, 0.02, [4.1, 2.9]], [0.1, 0.05, [2.4, 3.7, 2.2]])]] }),
      },
      yamagara: {
        name: 'ヤマガラ', r: 1,
        note: '木の実を足でおさえて割る。あちこちに隠してたくわえる。',
        zones: [...TREE, 'back'], at: [552, 370, 13],
        chick: ['#8c97a4', '#e2a77e'], flap: ['#64748b'],
        art: ({ song, pa, CAP, INK, el }) => song({ back: '#7c8ba0', belly: '#c9682f', wing: '#64748b', tail: 'short',
          inside: pa(CAP, INK) + el(68, 43, 17, 7, '#f6e6c4') + pa('M60 50C68 52 76 50 84 48V60C74 62 64 60 58 54Z', INK) }),
        model({ hex, song, paint, box, K, ss }) {
          const rust = hex('#b5592a'), slate = hex('#66758a'), cream = hex('#f3e2bd');
          return song({
            balls: [[0, -0.06, 0, 0.54, 0.45, 0.45], [0.33, 0.41, 0, 0.35, 0.32, 0.33], [-0.44, -0.15, 0, 0.36, 0.22, 0.22]],
            beak: { len: 0.15, r: 0.052 }, stand: { c: hex('#5f6d7d') }, lid: hex('#6a6158'), eye: { e: 8 },
            wing: { flight: [hex('#3d4857'), hex('#475364')], edge: hex('#8494a8'), covert: slate, covertEdge: hex('#7c8ca1') }, tail: { len: 0.62, c: () => [hex('#475364'), slate] },
            color: (c) => paint(rust, [slate, c.B], [rust, c.B * box(c.x, -0.02, 0.2, 0.06)], [K, ss(-0.25, 0, c.t)], [cream, ss(-0.05, 0.15, c.t) * box(c.e, -22 + 14 * ss(70, 20, c.a), 9 + 12 * ss(35, 5, c.a), 4) * ss(125, 105, c.a)], [cream, ss(-0.2, 0, c.t) * ss(166, 174, c.a)], [K, 0.0]),
          });
        },
        voice: ({ rep, reed }) => ({ call: [['ニーニー', rep(2, [0.18, 0.05, [2.7, 3, 2.7], reed({ am: 60, v: 0.8 })])], ['ツツ', rep(2, [0.05, 0.05, [5.6, 5.3]])]],
          song: [['ツーツーピー', rep(2, [0.13, 0.05, [3.4, 3.35]], [0.13, 0.05, [3.4, 3.35]], [0.27, 0.12, [4.9, 4.7]])]] }),
      },
      sekirei: {
        name: 'ハクセキレイ', r: 1,
        note: '長い尾を上下にふりながら、地面をすたすた歩く。',
        zones: ['back', 'front'], at: [456, 580, 13],
        chick: ['#8a949b', '#f7f7f4'], flap: ['#39434c'],
        art: ({ song, INK, el, pa }) => song({ back: '#55606a', belly: '#fdfdfb', wing: '#39434c', bar: '#fff', tail: 'long', tailC: INK,
          inside: el(72, 38, 17, 13, '#fff') + pa('M30 34C46 38 54 28 78 26V8H30Z', INK) + el(74, 60, 10, 7, INK), over: `<path d="M56 37H79" stroke="${INK}" stroke-width="2.4"/>`, leg: '#33383a' }),
        model({ hex, song, WHITE, K, paint, ss, box }) {
          const grey = hex('#4b545b');
          return song({
            balls: [[0, -0.08, 0, 0.56, 0.36, 0.35], [0.4, 0.32, 0, 0.29, 0.26, 0.27], [-0.5, -0.12, 0, 0.36, 0.18, 0.18]], fur: [0.065, 0.035], zoom: 0.95, view: [0.28, 0.12],
            beak: { len: 0.18, r: 0.034 }, eye: { r: 0.046, e: 10 }, stand: { on: 'rock', y: -0.86, hip: [0.02, -0.34], z: 0.13, r: 0.017, c: hex('#2c2c30') }, lid: hex('#8a8d90'),
            wing: { root: [0.14, -0.02], tip: [-0.95, -0.18], spread: 0.3, flight: [hex('#26292d'), hex('#30353a')], edge: hex('#e8e8e4'), inner: hex('#2c3136'), innerEdge: WHITE, covert: hex('#e9ebea'), covertEdge: hex('#aab2b6') },
            tail: { root: [-0.65, -0.12], dir: [-1, -0.04], len: 1.15, width: 0.05, spread: 0.022, c: (a) => (a > 0.6 ? [WHITE] : [K]) },
            color: (c) => paint(WHITE, [hex('#d5d8d8'), ss(0.2, 0.32, c.z) * 0.7], [grey, c.B], [WHITE, c.H], [K, ss(-0.05, 0.15, c.t) * ss(18, 27, c.e + 45 * ss(95, 130, c.a) - 12 * ss(35, 10, c.a))], [K, c.H * box(c.a, 16, 112, 5) * box(c.e, 5, 14, 3)], [K, box(c.t, -0.75, -0.02, 0.1) * ss(0.12, 0.28, c.x) * (1 - c.B * 0.4)]),
          });
        },
        voice: ({ rep }) => ({ call: [['チチン', [[0.05, 0.05, [5, 6.2, 4.6]], [0.08, 0, [5.2, 6.6, 4.4]]]], ['チュチュン', [[0.05, 0.04, [4.4, 5.8]], [0.09, 0, [5.8, 4]]]]],
          song: [['チチン チュイリー', [...rep(2, [0.05, 0.04, [5, 6.2, 4.6]]), [0.12, 0.05, [3.6, 5.4]], [0.07, 0.03, [5, 4]], [0.2, 0, [5.4, 4.8, 5.2]]]]] }),
      },
      ruribitaki: {
        name: 'ルリビタキ', r: 1,
        note: 'あざやかな青はオスのしるし。青くなるまで数年かかる。',
        zones: [...TREE, 'back'], at: [450, 228, 13],
        chick: ['#8a8f72', '#f0dfc0'], flap: ['#1f55a0'],
        art: ({ song, el }) => song({ back: '#2c6fc4', belly: '#fbf8ee', wing: '#1f55a0', tail: 'mid',
          inside: el(52, 74, 12, 12, '#f0953a') + '<path d="M62 30C68 27 76 28 82 31" stroke="#e8f1fb" stroke-width="3" fill="none"/>' }),
        model({ hex, song, paint, ss, box, WHITE }) {
          const blue = hex('#2a62b4'), orange = hex('#e58a2e');
          return song({
            beak: { len: 0.14, r: 0.036 }, stand: { c: hex('#4a4340') }, lid: hex('#7f98c4'),
            wing: { flight: [hex('#3b4152'), hex('#41485c')], edge: hex('#4d7cc0'), covert: blue, covertEdge: hex('#4d84d0') }, tail: { len: 0.7, c: () => [hex('#26406e'), blue] },
            color: (c) => paint(hex('#f4efe4'), [orange, ss(0.2, 0.31, c.z) * box(c.by, -0.75, 0.25, 0.15) * ss(0.42, 0.25, c.x)], [blue, Math.max(c.B, c.H * ss(-24, -10, c.e - 22 * ss(40, 5, c.a)), ss(-0.2, 0.05, c.t) * ss(95, 120, c.a))], [WHITE, c.H * box(c.a, 4, 66, 6) * box(c.e, 21, 29, 3)], [hex('#3f7fdc'), c.B * ss(-0.35, -0.5, c.x) * 0.7]),
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ヒッヒッ', rep(2, [0.07, 0.16, [5.6, 6]])], ['カッ', [[0.035, 0, [2.3, 1.7], raw()]]]],
          song: [['ヒョロヒュルリ', [[0.12, 0.02, [3, 3.8]], [0.1, 0.02, [4.4, 3.6]], [0.11, 0.02, [3.8, 4.5]], [0.14, 0.02, [4.1, 3.2]], [0.17, 0, [3.4, 2.7]]]], ['ルリリッ', [[0.1, 0.03, [3.3, 4.2]], [0.24, 0, [4.1, 3.3], { fm: [22, 0.35] }]]]] }),
      },
      kijibato: {
        name: 'キジバト', r: 1,
        note: '「デデーポッポー」と鳴く山のハト。首の青と白のしま模様が目じるし。',
        zones: ['low', 'up', 'back', 'front'], at: [500, 366, 13],
        chick: ['#b08f72', '#e6d2ba'], flap: ['#5e4c41'],
        art: ({ song, el }) => song({ back: '#a38c80', belly: '#c0a296', wing: '#4d4038', tail: 'mid', tailC: '#4b4c55', leg: '#b84c48',
          inside: el(62, 30, 18, 9, '#a6a3a8') + `<g stroke-width="3" stroke-linecap="round"><path d="M42 44L54 48M40 50L53 54M40 56L52 59" stroke="#2f4a72"/><path d="M41 47L54 51M40 53L52 56.5" stroke="#e3e9ef"/></g>`, beakD: 'M79 38L90 42.5L79 45Z', beak: '#77808c',
          over: '<path d="M50 59C46 62 44 63 41 63M44 65C40 69 37 70 33 69M53 65C49 69 46 71 42 71M37 61C34 64 32 65 29 65" stroke="#cf8250" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#e0632c"/>' }),
        model({ hex, bird, near, paint, ss }) {
          const wine = hex('#a98a7e'), grey = hex('#8f9098'), dark = hex('#40342d'), rust = hex('#c4713f');
          return bird({
            balls: [[0, -0.08, 0, 0.61, 0.45, 0.43], [0.41, 0.47, 0, 0.25, 0.23, 0.23], [0.28, 0.18, 0, 0.26, 0.29, 0.26], [-0.52, -0.14, 0, 0.36, 0.22, 0.22]], neck: [0.26, 0.15, 0], fur: [0.055, 0.032], zoom: 0.96, view: [0.12, 0.08],
            beak: { len: 0.16, r: 0.036, hook: 0.015, c: hex('#6d7682') }, eye: { a: 60, e: 8, r: 0.043, iris: hex('#d9592a') }, lid: hex('#b3a099'), stand: { c: hex('#ad4540'), r: 0.026, hip: [0, -0.44] },
            wing: { root: [0.12, 0.0], tip: [-0.98, -0.16], spread: 0.43, flight: [hex('#3a332f'), hex('#453c37')], edge: hex('#7b6c62'), inner: dark, innerEdge: rust, covert: dark, covertEdge: rust }, tail: { root: [-0.66, -0.14], dir: [-1, -0.16], len: 0.58, width: 0.08, c: () => [hex('#3d3e46'), hex('#5a5b64')], tip: { c: hex('#c9ccd2'), from: 0.86 } },
            color: (c) => { const patch = near((c.a - 100) / 34, (c.t - 0.12) / 0.17, 1); return paint(wine, [hex('#c2a59a'), ss(0, -0.7, c.by) * 0.7], [hex('#6f5f57'), c.B * 0.8], [grey, ss(-0.35, -0.6, c.x) * c.B], [grey, c.H * ss(18, 34, c.e) * 0.8], [Math.sin(c.t * 58) > 0 ? hex('#223a60') : hex('#dfe7ee'), patch]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['プゥ', [[0.16, 0, [0.52, 0.44], soft()]]], ['ポッポ', rep(2, [0.13, 0.1, [0.5, 0.46], soft()])]],
          song: [['デデーポッポー', rep(2, [0.13, 0.05, [0.42, 0.45], soft({ am: 30 })], [0.3, 0.08, [0.47, 0.44], soft({ am: 30 })], [0.13, 0.08, [0.53, 0.5], soft()], [0.2, 0.12, [0.52, 0.46], soft()])]] }),
      },
      kawasemi: {
        name: 'カワセミ', r: 2,
        note: '水に飛びこんで魚をとる。漢字では「翡翠」とも書く。',
        zones: ['low'], at: [92, 345, 13],
        chick: ['#4fa9b5', '#f3b07a'], flap: ['#0c7187'],
        art: ({ song, el }) => song({ back: '#1590a5', belly: '#ee8432', wing: '#0c7187', tail: 'short', bar: '#6fe0e4', leg: '#d8492f',
          inside: el(60, 45, 8, 6, '#ee8432') + el(50, 48, 6, 5, '#fff') + el(80, 52, 10, 6, '#fff') + '<path d="M58 20C50 40 40 52 28 60" stroke="#5fd3de" stroke-width="4" fill="none"/>', beakD: 'M78 34L108 42L78 46Z', beak: '#30363a' }),
        model({ hex, song, ss, paint, box, WHITE, near }) {
          const teal = hex('#127f8c'), sky = hex('#35c3dd'), orange = hex('#dc7022'), dot = hex('#7fdbe0');
          return song({
            balls: [[0, -0.1, 0, 0.44, 0.45, 0.41], [0.26, 0.42, 0, 0.42, 0.35, 0.35], [-0.32, -0.24, 0, 0.32, 0.25, 0.23]], fur: [0.06, 0.035], view: [-0.02, 0.05],
            beak: { len: 0.66, r: 0.07, sharp: 0.72, c: hex('#26282c'), e: -8 }, eye: { a: 50, e: 6, r: 0.055 }, stand: { z: 0.12, r: 0.022, hip: [0.02, -0.5], c: hex('#d1452c') }, lid: hex('#c98a5a'),
            wing: { root: [0.1, 0.0], tip: [-0.68, -0.42], spread: 0.4, flight: [hex('#0d5a68'), hex('#11697a')], edge: hex('#1e9aa8'), covert: teal, covertEdge: hex('#1a95a0'), bar: 2, barColor: dot },
            tail: { root: [-0.45, -0.32], dir: [-1, -0.5], len: 0.36, n: 5, c: () => [hex('#1569a0'), sky] },
            color: (c) => {
              const scale = ss(0.35, 0.75, Math.sin(c.a * 0.42 + c.e * 0.1) * Math.sin(c.e * 0.42));
              return paint(orange, [teal, c.B], [sky, c.B * ss(0.17, 0.09, c.z) * ss(0.12, 0, c.x)], [teal, c.H], [dot, c.H * ss(12, 20, c.e) * scale * 0.9], [orange, c.H * box(c.a, 6, 98, 6) * box(c.e, -9, 14, 4) * (1 - box(c.a, 28, 40, 4) * ss(2, 8, c.e) * 0.6)], [WHITE, ss(-0.05, 0.12, c.t) * near((c.a - 118) / 19, (c.e + 4) / 13, 1)], [WHITE, ss(-0.15, 0.1, c.t) * ss(-24, -34, c.e) * ss(75, 55, c.a)]);
            },
          });
        },
        voice: () => ({ call: [['チーッ', [[0.2, 0, [6.6, 7, 6.4]]]], ['ツィッ', [[0.09, 0, [6.2, 7.2]]]]],
          song: [['チッ チッ チー', [[0.06, 0.09, [6.8, 6.4]], [0.06, 0.09, [6.8, 6.4]], [0.32, 0, [6.9, 7.1, 6.3]]]], ['チリリリー', [[0.45, 0, [6.7, 6.2], { fm: [17, 0.5] }]]]] }),
      },
      oshidori: {
        name: 'オシドリ', r: 2,
        note: '水鳥なのに、巣は木のうろの中。はなやかなのはオス。',
        zones: ['pond', 'pond', 'back'], at: [150, 556, 16],
        chick: ['#a07f58', '#f3e3ba'], flap: ['#6b4a35', -4, 10],
        art: ({ pa, eye }) => `${pa('M22 66L4 58L10 78L30 84Z', '#6b4a35')}
      ${pa('M12 72C18 58 40 58 54 62C72 60 86 66 84 78C82 92 66 97 46 97C26 97 12 90 12 72Z', '#c98a46')}
      ${pa('M60 62C72 60 86 68 84 80C82 92 72 96 60 96C54 84 54 72 60 62Z', '#5b3a75')}<path d="M62 64C57 74 57 84 62 95" stroke="#fff" stroke-width="3" fill="none"/>
      ${pa('M30 70C28 52 36 42 48 46C46 56 50 64 56 70C48 78 36 78 30 70Z', '#f0912d')}
      ${pa('M54 66C50 50 54 30 70 28C84 27 88 40 84 50C80 58 80 64 80 70Z', '#fbf3e2')}
      ${pa('M44 46C50 26 66 20 82 30C76 34 66 34 60 40C54 44 50 48 44 46Z', '#2f7a5c')}
      ${pa('M56 60C54 50 60 44 68 44C74 52 76 62 72 70C66 74 58 70 56 60Z', '#e0702a')}
      ${pa('M84 38L98 45L84 49Z', '#d9402f')}${eye(76, 40, 3.2)}`,
        model({ hex, bird, V, K, ss, box, paint, WHITE }) {
          const gold = hex('#d79a4a'), purple = hex('#4a2350'), orange = hex('#e2792a'), green = hex('#1f6b50'), cream = hex('#f7eedb');
          return bird({
            balls: [[-0.05, -0.12, 0, 0.72, 0.42, 0.44], [0.42, 0.52, 0, 0.3, 0.26, 0.25], [0.4, 0.16, 0, 0.26, 0.32, 0.24], [-0.62, -0.06, 0, 0.36, 0.22, 0.24], [0.22, 0.52, 0, 0.24, 0.19, 0.17]], neck: [0.34, 0.12, 0], fur: [0.06, 0.045], zoom: 0.98, view: [0.05, 0.05],
            beak: { len: 0.27, r: 0.075, wide: 1.15, sharp: 0.42, up: -0.18, c: (t) => (t > 0.88 ? hex('#f3e6da') : hex('#cf3a2c')), e: -14 }, eye: { a: 60, e: 14, r: 0.045 }, lid: cream,
            stand: { on: 'rock', y: -0.84, z: 0.17, hip: [-0.02, -0.45], x: 0.04, r: 0.03, toe: 1.25, c: hex('#d98a35') },
            wing: { root: [0.12, 0.02], tip: [-1.0, 0.02], spread: 0.3, flight: [hex('#4c4038'), hex('#57493f')], edge: hex('#d8dfe2'), covert: hex('#6b5442'), covertEdge: hex('#7d6450'), innerEdge: hex('#2f6f8f') },
            tail: { root: [-0.8, -0.04], dir: [-1, 0.12], len: 0.42, width: 0.075, c: () => [hex('#4a3a2e'), hex('#6d5846')] },
            extra(m, { hc }) {
              for (const s of [-1, 1]) {
                // 銀杏羽
                for (let i = 0; i < 2; i++) m.feather((t) => ({ p: [-0.12 - i * 0.05 - 0.36 * Math.sin(t * 1.5), 0.12 + 0.62 * t - 0.06 * t * t, s * (0.3 + i * 0.02 - 0.06 * t)], n: V.norm([0.15, 0.1, s]) }), 0.135 - i * 0.02, orange, { c: i ? K : hex('#f3c98a'), from: 0.72, side: s }, 0);
                // ほおの長いかざり羽
                for (let i = 0; i < 11; i++) { const k = i / 10; m.feather((t) => ({ p: V.add(hc, [0.06 - 0.06 * k - 0.32 * t - 0.05 * k * t, -0.07 - 0.1 * k - (0.26 + 0.14 * k) * t, s * (0.23 + 0.06 * Math.sin(t * 2.2) - 0.01 * k)]), n: V.norm([0, 0.25, s]) }), 0.028, V.mix(orange, hex('#b5531d'), k), { c: hex('#f0a354'), from: 0.6, both: true }, 1); }
              }
            },
            color: (c) => {
              const chest = ss(0.12, 0.26, c.x) * ss(-0.95, -0.5, c.by), line = box(c.x - c.by * 0.03, 0.05, 0.1, 0.012) + box(c.x - c.by * 0.03, 0.15, 0.2, 0.012);
              const flank = c.z * 1; let b = paint(hex('#f6f2ea'), [gold, ss(-0.8, -0.45, c.by) * ss(0.15, 0.3, flank)], [hex('#574737'), ss(0.35, 0.7, c.by)], [purple, chest], [WHITE, Math.min(1, line) * ss(-0.75, -0.45, c.by) * ss(0.75, 0.5, c.by)]);
              return paint(b, [orange, ss(0.15, 0.4, c.t)], [cream, c.H * ss(-16, -4, c.e)], [orange, c.H * ss(-3, -13, c.e) * ss(20, 40, c.a)], [hex('#b8562a'), c.H * ss(26, 36, c.e) * ss(60, 90, c.a)], [green, c.H * Math.max(ss(27, 37, c.e) * ss(85, 55, c.a), ss(140, 160, c.a) * ss(20, 0, c.e))], [hex('#7a3a63'), c.H * ss(34, 44, c.e) * ss(120, 150, c.a) * 0.7]);
            },
          });
        },
        voice: ({ reed }) => ({ call: [['クェッ', [[0.13, 0, [1.1, 1.6, 1], reed()]]], ['ピュイ', [[0.2, 0, [1.5, 2.9]]]]],
          song: [['ケェー ピュイー', [[0.2, 0.1, [1.2, 1.5, 1.1], reed({ v: 0.8 })], [0.34, 0, [1.6, 2.6, 3]]]]] }),
      },
      fukuro: {
        name: 'フクロウ', r: 2,
        note: '音もなく飛ぶ。暗やみでも耳で獲物の場所がわかる。',
        zones: ['up'], at: [222, 212, 16],
        chick: ['#cfc5b8', '#f3eee6'], flap: ['#725a45', 0, -4], spread: ['#725a45', '#957b61'],
        art: ({ pa, el, eye }) => `${pa('M36 84L32 98L68 98L64 84Z', '#6e5a47')}
      ${pa('M50 8C74 8 84 28 82 54C81 78 70 92 50 92C30 92 19 78 18 54C16 28 26 8 50 8Z', '#957b61')}
      ${el(50, 68, 21, 22, '#eadfc9')}${[[42, 60], [50, 66], [58, 60], [42, 74], [58, 74], [50, 80]].map(([x, y]) => `<path d="M${x} ${y}v6" stroke="#85694f" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <g class="folded">${pa('M24 46C18 60 20 76 32 86C36 72 34 56 24 46ZM76 46C82 60 80 76 68 86C64 72 66 56 76 46Z', '#725a45')}</g>
      ${el(39, 34, 16, 17, '#f3ead9')}${el(61, 34, 16, 17, '#f3ead9')}${eye(40, 34, 6)}${eye(60, 34, 6)}
      ${pa('M46 39L54 39L50 50Z', '#dba53a')}<path d="M40 92v5M46 92v5M54 92v5M60 92v5" stroke="#dba53a" stroke-width="3" stroke-linecap="round"/>`,
        model({ hex, bird, ss, paint, WHITE, box }) {
          const pale = hex('#e6dfd2'), brown = hex('#6b5643'), dark = hex('#43342a');
          const bars = { c: hex('#c9b79c'), from: 0.55, to: 0.68 };
          return bird({
            balls: [[0, -0.1, 0, 0.47, 0.56, 0.47], [0.08, 0.52, 0, 0.44, 0.39, 0.46], [-0.24, -0.42, 0, 0.3, 0.32, 0.3]], neck: [0.0, 0.3, 0], fur: [0.12, 0.07], yaw: -1.12, zoom: 0.93, view: [0.02, 0.06],
            beak: { len: 0.1, r: 0.05, hook: 0.07, up: -0.55, sharp: 0.55, c: hex('#d6b04c'), e: -12 }, eye: { a: 27, e: 3, r: 0.082, front: 0.6, iris: hex('#3a2214') }, lid: hex('#d9cdbb'),
            stand: { y: -0.92, hip: [0.02, -0.55], z: 0.17, r: 0.04, toe: 1.3, c: hex('#d8cfbe'), thigh: 0.05 },
            wing: { root: [0.0, 0.12], tip: [-0.5, -0.98], spread: 0.56, zt: 0.24, flight: [brown, hex('#5c4938')], edge: hex('#b7a48a'), covert: [brown, hex('#7b6550')], covertEdge: hex('#a8947a'), bar: 2, barColor: pale, flightTip: bars },
            tail: { root: [-0.36, -0.6], dir: [-0.42, -0.9], len: 0.6, width: 0.09, c: () => [brown, hex('#87705a')], tip: bars },
            color: (c) => {
              const streak = ss(0.55, 0.85, Math.sin(Math.atan2(c.p[2], c.x + 0.1) * 13 + Math.sin(c.y * 9) * 0.6)) * ss(-0.1, 0.4, Math.sin(c.y * 21 + c.z * 9));
              const ring = 0.5 + 0.5 * Math.sin(c.eye * 95), disc = ss(0.36, 0.31, c.eye) * ss(88, 74, c.a);
              const b = paint(pale, [brown, ss(0.12, -0.1, c.x) * 0.85], [dark, streak * 0.85]);
              return paint(b, [brown, c.H], [pale, c.H * 0.7 * ss(0.4, 0.8, Math.sin(c.a * 0.33) * Math.sin(c.e * 0.36))], [dark, c.H * ss(0.42, 0.36, c.eye) * ss(100, 82, c.a)], [hex('#f0e9dc'), c.H * disc], [hex('#b5a48d'), c.H * disc * ring * 0.45], [dark, c.H * ss(0.125, 0.09, c.eye) * 0.7], [WHITE, c.H * ss(9, 5, c.a) * box(c.e, 5, 40, 6) * 0.8]);
            },
          });
        },
        voice: ({ soft }) => ({ call: [['ホッホ', [[0.16, 0.1, [0.42, 0.44], soft()], [0.24, 0, [0.44, 0.4], soft()]]], ['ホー', [[0.6, 0, [0.4, 0.45, 0.4], soft()]]]],
          song: [['ゴロスケホッホ', [[0.14, 0.05, [0.38, 0.4], soft()], [0.12, 0.05, [0.41, 0.42], soft()], [0.12, 0.05, [0.4, 0.42], soft()], [0.14, 0.13, [0.42, 0.4], soft()], [0.15, 0.08, [0.44, 0.45], soft()], [0.4, 0, [0.45, 0.39], soft()]]], ['ホッホ ホーー', [[0.15, 0.09, [0.42, 0.44], soft()], [0.15, 0.3, [0.42, 0.44], soft()], [0.8, 0, [0.42, 0.46, 0.38], soft({ fm: [7, 0.012] })]]]] }),
      },
      onaga: {
        name: 'オナガ', r: 2,
        note: '水色の長い尾をもつカラスのなかま。東日本にすみ、群れで「ゲーイ」と鳴く。',
        zones: ['up', 'low', 'twig'], at: [400, 224, 14],
        chick: ['#8b8f98', '#eeeae4'], flap: ['#6fa3d8'],
        art: ({ song, pa, el, INK }) => song({ back: '#b5b0ab', belly: '#f1eeea', wing: '#6fa3d8', leg: '#33363b', bar: '#a9cbee',
          under: pa('M30 60L-16 84C-20 88 -17 93 -11 92L36 77Z', '#6fa3d8') + pa('M-16 84C-20 88 -17 93 -11 92L-3 89.5L-7 79.5Z', '#fff'), tailC: '#5a8fc8',
          inside: el(72, 50, 14, 9, '#fff') + pa('M30 38C44 47 60 42 84 40V8H30Z', INK), beak: '#26282c', beakD: 'M79 35L93 41L79 45Z' }),
        model({ hex, bird, K, paint, ss }) {
          const blue = hex('#5c94cf'), pale = hex('#8fbbe6'), grey = hex('#a8a29d'), white = hex('#f6f4f0');
          return bird({
            balls: [[0, -0.06, 0, 0.53, 0.4, 0.39], [0.36, 0.42, 0, 0.31, 0.28, 0.28], [-0.46, -0.15, 0, 0.36, 0.2, 0.2]], fur: [0.08, 0.045], zoom: 0.8, view: [0.42, 0.12],
            beak: { len: 0.21, r: 0.055, hook: 0.015, sharp: 0.65, c: K }, eye: { a: 54, e: 8, r: 0.047 }, lid: hex('#4b4d54'), stand: { c: hex('#2a2c30'), r: 0.025, toe: 1.1 },
            wing: { root: [0.12, 0], tip: [-0.9, -0.2], spread: 0.36, flight: [hex('#3f78b8'), hex('#4a84c4')], edge: hex('#cfe2f4'), covert: blue, covertEdge: pale }, tail: { root: [-0.6, -0.15], dir: [-1, -0.26], len: 1.5, fork: -0.5, width: 0.07, n: 9, c: () => [blue, pale], tip: { c: white, from: 0.88 } },
            color: (c) => paint(hex('#ebe7e2'), [grey, c.B], [white, ss(-0.15, 0.1, c.t) * ss(4, -8, c.e)], [K, ss(0.05, 0.25, c.t) * ss(-8, -1, c.e + 5 * ss(70, 130, c.a))]),
          });
        },
        voice: ({ raw, soft, rep, reed }) => ({ call: [['ゲッ', [[0.09, 0, [1.9, 1.5], raw({ am: 70 })]]], ['クィ', [[0.13, 0, [2.2, 3.1], soft()]]]],
          song: [['ゲーイ ゲーイ', rep(2, [0.14, 0.01, [1.7, 1.6], raw({ am: 74 })], [0.2, 0.12, [1.7, 2.5, 2.1], reed({ am: 60 })])], ['ギューイ キュルル', [[0.32, 0.07, [1.6, 1.9, 2.7], raw({ am: 68 })], [0.24, 0, [2.9, 2.4], { fm: [24, 0.35] }]]]] }),
      },
      toki: {
        name: 'トキ', r: 3,
        note: '翼の内側はうすい朱色。この色を「とき色」とよぶ。',
        zones: ['back', 'pond'], at: [452, 486, 17],
        chick: ['#c9bdb8', '#f7e6df'], flap: ['#f6b8a2', -8, 0],
        art: ({ pa, eye }) => `<path d="M44 72V96M53 72V96M42 97H50M52 97H60" stroke="#c8473c" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${pa('M22 58L4 70L12 78L34 72Z', '#f3a58c')}
      ${pa('M16 62C20 46 42 42 58 46C72 50 70 68 56 74C38 82 16 76 16 62Z', '#fdeee6')}
      <path d="M58 56C70 50 64 40 68 32" stroke="#fdeee6" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${pa('M66 18C54 18 48 26 42 36C52 38 60 36 66 34Z', '#fdeee6')}<circle cx="69" cy="26" r="9" fill="#fdeee6"/>
      ${pa('M66 20C74 14 82 22 79 31C74 34 68 32 66 20Z', '#d9402f')}
      <path d="M78 27C90 28 97 37 97 50" stroke="#33383a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="97" cy="50" r="2.4" fill="#d9402f"/>
      ${pa('M50 52C38 50 24 58 16 70C32 76 48 72 54 62Z', '#f6b8a2')}${eye(73, 25, 2.3)}`,
        model({ hex, bird, V, ss, paint }) {
          const pinkW = hex('#fbeae0'), rose = hex('#f0a88e'), red = hex('#c8321f');
          return bird({
            balls: [[0, -0.02, 0, 0.5, 0.33, 0.33], [0.55, 0.58, 0, 0.19, 0.155, 0.15], [-0.4, -0.04, 0, 0.3, 0.22, 0.22], [0.36, 0.2, 0, 0.2, 0.22, 0.18], [0.46, 0.4, 0, 0.14, 0.18, 0.125]], neck: [0.34, 0.16, 0], k: 0.18, fur: [0.07, 0.04], cell: 0.03, zoom: 0.88, view: [-0.1, 0.14], yaw: -0.62,
            beak: { len: 0.66, r: 0.042, curve: 0.3, sharp: 0.42, c: (t) => (t > 0.93 || t < 0.1 ? red : hex('#26262a')), e: -8 }, eye: { a: 62, e: 12, r: 0.03, iris: hex('#e8a020') }, lid: hex('#c8553f'),
            stand: { on: 'rock', y: -0.96, hip: [0.0, -0.25], z: 0.11, x: 0.04, r: 0.024, toe: 1.1, c: hex('#b5402f'), thigh: 0.04, rock: hex('#8a8a63') },
            wing: { root: [0.16, 0.02], tip: [-0.86, -0.12], spread: 0.36, flight: [rose, hex('#f3b49c')], edge: hex('#fbdccd'), covert: hex('#fae2d6'), covertEdge: hex('#f6c9b6') }, tail: { root: [-0.6, -0.08], dir: [-1, -0.3], len: 0.36, width: 0.08, c: () => [rose, hex('#fbdccd')] },
            extra(m, { hc }) { // 後ろ頭の長い冠羽
              for (let i = 0; i < 18; i++) { const k = (i % 6) / 2.5 - 1, r = Math.floor(i / 6); m.feather((t) => ({ p: V.add(hc, [-0.1 - 0.03 * r - (0.3 - 0.04 * r) * t, 0.08 - 0.09 * r - (0.16 + 0.05 * r) * t - 0.16 * t * t, k * (0.09 + 0.05 * t)]), n: V.norm([-0.7, 1, k * 1.2]) }), 0.028, pinkW, { c: hex('#f3d5c7'), from: 0.6, both: true }, 1); }
            },
            trim: (c) => 1 - 0.85 * ss(0.75, 0.9, c.t) * ss(92, 78, c.a),
            color: (c) => paint(pinkW, [rose, ss(-0.2, -0.55, c.x) * 0.55 + ss(-0.4, -0.9, c.by) * 0.3], [red, ss(0.62, 0.78, c.t) * ss(94, 82, c.a - 14 * ss(10, 40, c.e))], [hex('#8f1f14'), ss(0.8, 0.9, c.t) * ss(0.075, 0.045, c.eye) * 0.5]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ターァ', [[0.3, 0, [0.72, 0.8, 0.62], reed()]]], ['カァ', [[0.16, 0, [0.85, 0.7], reed({ am: 45 })]]]],
          song: [['ターア ターア', rep(2, [0.13, 0.02, [0.7, 0.82], reed()], [0.3, 0.12, [0.84, 0.62], reed()])]] }),
      },
      ootaka: {
        name: 'オオタカ', r: 3,
        note: '里の林にすむタカ。すばやく飛んで、ハトなどの鳥をつかまえる。昔から鷹狩りでかつやくした。',
        zones: ['up', 'twig', 'low'], at: [730, 196, 16.5],
        chick: ['#e6e3dc', '#fbfaf6'], flap: ['#4b5967'],
        art: ({ song, pa }) => song({ back: '#5c6b7a', belly: '#f6f5f0', wing: '#4b5967', bar: '#8493a1', tail: 'long', tailC: '#5c6b7a', leg: '#efc036',
          inside: pa('M34 40C48 44 60 36 86 33V8H30Z', '#3b4754') + '<path d="M52 27C62 24 74 26 86 32" stroke="#f6f5f0" stroke-width="4.4" fill="none"/><path d="M58 38C64 44 74 46 84 44" stroke="#3b4754" stroke-width="5" fill="none"/><path d="M54 58q5 2 10 0t10 0t8 0M50 65q5 2 10 0t10 0t12 0M48 72q5 2 10 0t10 0t12 0M50 79q5 2 10 0t10 0t10 0" stroke="#8b969f" stroke-width="2" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#f5a92b"/>', beakD: 'M78 33C88 32 94 39 91 50C87 44 84 45 78 45Z', beak: '#46525e' }),
        model({ hex, falcon, ss, paint, box, WHITE }) {
          const slate = hex('#4f5e6d'), cap = hex('#303b47');
          return falcon({
            beak: { len: 0.13, r: 0.08, hook: 0.11 }, eye: { iris: hex('#f0901f'), ring: hex('#d9c04a') }, lid: hex('#5c6b7a'), zoom: 0.92,
            wing: { tip: [-0.54, -0.9], flight: [hex('#36424f'), hex('#404d5b')], edge: hex('#6d7d8c'), covert: slate, covertEdge: hex('#7b8b9a') }, tail: { len: 0.72, width: 0.095, c: () => [slate, hex('#7b8a98')], tip: { c: hex('#dfe3e4'), from: 0.93 } },
            color: (c) => { const bars = ss(0.5, 0.85, Math.sin(c.y * 56 + Math.sin(c.z * 10))); return paint(hex('#f6f4ee'), [hex('#828d97'), bars * 0.75], [slate, ss(0.06, -0.1, c.x)], [cap, ss(0, 0.3, c.t) * ss(-4, 6, c.e + 30 * ss(100, 130, c.a))], [cap, c.H * box(c.a, 40, 130, 8) * box(c.e, -12, 12, 5)], [WHITE, c.H * box(c.a, 26, 128, 8) * box(c.e, 19, 28, 3)]); },
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['ケッ', [[0.1, 0, [1.7, 2.3, 1.7], raw({ am: 60 })]]], ['キィー', [[0.3, 0, [2.1, 2.6, 2], reed({ am: 40 })]]]],
          song: [['ケッケッケッケッ', rep(7, [0.1, 0.06, [1.7, 2.3, 1.7], raw({ am: 60 })])]] }),
      },
      houou: {
        name: 'ほうおう', r: 4,
        note: 'さとやまの鳥14種と出会うと、舞いおりるという。',
        zones: ['twig', 'up'], at: [742, 206, 15],
        chick: ['#f58a4b', '#ffe08a'], flap: ['#f7a21f'],
        art: ({ song }) => song({ back: '#ee5a2a', belly: '#ffd257', wing: '#f7a21f', tail: 'mid', leg: '#c98a1d', beak: '#f2b51d', bar: '#fff1b0',
          under: `<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M30 68C8 62 4 42 -8 34" stroke="#e23d5f"/><path d="M30 70C8 74 -4 64 -16 58" stroke="#f7a21f"/><path d="M30 73C10 86 0 82 -14 84" stroke="#3aa58c"/></g><circle cx="-8" cy="34" r="6" fill="#ffd257"/><circle cx="-16" cy="58" r="6" fill="#ffd257"/><circle cx="-14" cy="84" r="6" fill="#ffd257"/>`,
          over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 20C52 12 46 8 40 8" stroke="#e23d5f"/><path d="M60 18C58 8 54 2 48 -2" stroke="#f7a21f"/><path d="M65 18C65 10 64 4 60 -4" stroke="#ffd257"/></g>' }),
        model({ hex, bird, V, paint, ss, box }) {
          const red = hex('#cf3a24'), orange = hex('#ec7a24'), gold = hex('#f6c23a'), teal = hex('#1f9a86'), violet = hex('#7a3fa0');
          return bird({
            balls: [[0, -0.08, 0, 0.5, 0.42, 0.4], [0.42, 0.62, 0, 0.25, 0.22, 0.22], [0.3, 0.24, 0, 0.25, 0.32, 0.23], [-0.42, -0.1, 0, 0.36, 0.24, 0.23]], neck: [0.26, 0.12, 0], k: 0.26, fur: [0.085, 0.05], zoom: 0.8, view: [0.36, 0.06], yaw: -0.72,
            beak: { len: 0.19, r: 0.06, hook: 0.05, sharp: 0.55, c: hex('#f0b62c') }, eye: { a: 54, e: 8, r: 0.044, iris: hex('#e8c040') }, lid: hex('#f0a860'), stand: { c: hex('#d99a2a'), r: 0.026, hip: [0, -0.42] },
            wing: { root: [0.12, 0.02], tip: [-0.95, 0.0], spread: 0.44, flight: [red, orange], edge: gold, inner: [teal, hex('#2a7fb0')], innerEdge: gold, covert: [orange, red], covertEdge: gold, bar: 1, barColor: hex('#fff0b0') },
            extra(m, { hc }) {
              // 冠羽
              for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.05 * Math.abs(k) - 0.34 * t * t - 0.04 * t, 0.18 + (0.42 - 0.12 * Math.abs(k)) * t - 0.1 * t * t, k * (0.05 + 0.16 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.034, [red, gold, orange][i % 3], { c: gold, from: 0.55, both: true }, 1, { c: teal, from: 0.82 }); }
              // 長い尾羽。先に目玉もよう
              for (let i = 0; i < 9; i++) {
                const k = i / 4 - 1, a = Math.abs(k), L = 1.75 - a * 0.5, up = 0.55 - a * 0.35;
                m.feather((t) => ({ p: [-0.58 - L * t * 0.82, -0.06 + up * Math.sin(t * 2.5) * 0.75 - 0.42 * t * t - a * 0.05, k * (0.06 + 0.62 * t) + 0.05 * Math.sin(t * 5 + i)], n: V.norm([0.2 - 0.3 * t, 1, k * 0.35]) }), 0.085, [red, orange, violet, teal][i % 4], { c: gold, from: 0.6, both: true }, -1, { c: teal, from: 0.8, to: 0.9 });
              }
            },
            color: (c) => { const s = 0.5 + 0.5 * Math.sin(c.x * 32 + Math.sin(c.z * 28) * 2); return paint(gold, [orange, ss(-0.5, 0.1, c.by) * 0.8], [red, Math.max(c.B, c.H)], [orange, c.B * s * 0.5], [gold, ss(-0.5, 0.1, c.t) * box(c.t, -0.4, 0.28, 0.1) * ss(0.2, 0.7, Math.sin(c.t * 34)) * 0.8], [orange, c.H * ss(5, -20, c.e) * 0.8], [teal, c.H * box(c.a, 60, 115, 8) * box(c.e, 2, 15, 4)]); },
          });
        },
        voice: ({ soft }) => ({ call: [['リン♪', [[0.3, 0, [2.09, 2.09], soft()]]], ['キュルリン', [[0.12, 0.01, [1.57, 2.09], soft()], [0.12, 0.01, [2.09, 2.64], soft()], [0.26, 0, [3.14, 3.14], soft()]]]],
          song: [['リンリロリン', [1.05, 1.32, 1.57, 2.09, 2.64, 3.14].map((f, i) => [i > 4 ? 0.5 : 0.14, 0, [f, f], soft({ fm: [6, 0.02] })])], ['キュオーン リロリン', [[0.6, 0.02, [1.05, 2.09, 1.57], soft({ fm: [7, 0.03] })], ...[2.64, 2.09, 2.35, 3.14].map((f) => [0.15, 0, [f, f], soft()])]]] }),
      },
      sankocho: {
        name: 'サンコウチョウ', r: 2,
        note: '「ツキヒホシ、ホイホイホイ」と鳴くので「三光鳥」。オスは尾がとても長い。',
        zones: [...TREE, 'twig'], at: [300, 214, 12.5],
        chick: ['#7d6470', '#f0e8e4'], flap: ['#4b2f3a'],
        art: ({ song, pa }) => song({ back: '#5b3a44', belly: '#fff', wing: '#4b2f3a', tail: 'long', tailC: '#2b2430', leg: '#4a5568',
          under: `<path d="M32 70C14 70 -2 80 -14 100M32 73C18 78 6 88 -2 104" stroke="#2b2430" stroke-width="5" fill="none" stroke-linecap="round"/>${pa('M54 24L40 12L60 16Z', '#2a2638')}`, inside: pa('M40 40C44 18 60 12 86 18V60C70 64 52 62 40 54Z', '#2a2638'), over: '<circle cx="69" cy="37" r="7" fill="#58b4e6"/>', beakD: 'M79 36L93 41L79 46Z', beak: '#58b4e6' }),
        model({ hex, song, V, paint, WHITE, ss }) {
          const night = hex('#262238'), back = hex('#54333f'), blue = hex('#3fa6e2');
          return song({
            balls: [[0, -0.05, 0, 0.5, 0.42, 0.41], [0.3, 0.4, 0, 0.34, 0.31, 0.31], [-0.42, -0.14, 0, 0.34, 0.2, 0.2]], zoom: 0.84, view: [0.4, -0.06],
            beak: { len: 0.2, r: 0.055, wide: 1.4, c: blue }, eye: { r: 0.06, ring: blue }, stand: { c: hex('#4b5a74') }, lid: hex('#3f7fae'),
            wing: { flight: [hex('#33222b'), hex('#3e2a34')], edge: hex('#6d4854'), covert: back, covertEdge: hex('#7a525f') }, tail: { len: 0.6, c: () => [hex('#2a2029')] },
            extra(m, { hc }) {
              for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.6 - 1.7 * t, -0.15 + 0.1 * Math.sin(t * 3) - 0.85 * t * t, s * (0.02 + 0.1 * t)], n: V.norm([0.4, 1, s * 0.3]) }), 0.06, hex('#231c26'), { c: hex('#4a3a4c'), from: 0.6, both: true }, -1); // とても長い尾
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.26 * t, 0.23 - 0.05 * Math.abs(k) + 0.1 * t, k * (0.12 + 0.03 * t)]), n: V.norm([-0.7, 1, k]) }), 0.04, night, { c: hex('#3d3958'), from: 0.6, both: true }, 1); }
            },
            color: (c) => paint(WHITE, [back, c.B], [night, Math.max(c.H, ss(-0.6, -0.4, c.t) * ss(0, 0.15, c.x))]),
          });
        },
        voice: ({ raw, soft, rep }) => ({ call: [['ギィ', [[0.13, 0, [2.6, 2.2], raw({ am: 72 })]]], ['ホイッ', [[0.13, 0, [1.7, 2.9], soft()]]]],
          song: [['ツキヒホシ ホイホイホイ', [[0.08, 0.03, [3.2, 3.6]], [0.08, 0.03, [3.8, 3.3]], [0.1, 0.03, [2.7, 3]], [0.09, 0.02, [2.4, 2.7]], [0.1, 0.09, [3.4, 3]], ...rep(3, [0.14, 0.06, [1.7, 2.9, 2.2], soft()])]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
