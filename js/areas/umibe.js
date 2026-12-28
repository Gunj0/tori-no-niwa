/* うみべ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'うみべ', base: 40,
    eggs: [
      { id: 'shio', name: 'しおかぜのたまご', cost: 1e9, grow: 1.18, time: 1800, odds: [44, 40, 15, 1], color: '#d5ecee', spot: '#5b93a5' },
      { id: 'oki', name: 'おきのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#5d8fc4', spot: '#e9f3fa' },
    ],
    feeder: { at: [51, 87], roof: ['#2c668f', '#4a90bf'], food: ({ fish }) => fish },
    ground: ['shore', 'sand'], water: ['wave'],
    zones: ({ between }) => ({
      cliff: (r) => [between(r, 610, 760), 212],
      ledge: (r) => [between(r, 505, 640), 336],
      rock: (r) => [between(r, 225, 345), 384],
      wave: (r) => [between(r, 90, 440), between(r, 428, 446)],
      shore: (r) => [between(r, 90, 560), between(r, 494, 510)],
      sand: (r) => [between(r, 80, 480), between(r, 556, 588)],
    }),
    scene: ({ tuft }) => `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true">
    <g class="stars">${[[70, 60], [160, 130], [260, 50], [360, 100], [470, 40], [560, 120], [690, 60], [410, 180], [120, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>
    <g class="cloud"><path d="M110 120a24 24 0 0 1 44-14a30 30 0 0 1 56 8a20 20 0 0 1 4 40H116a18 18 0 0 1-6-34Z"/><path d="M392 84a16 16 0 0 1 30-9a21 21 0 0 1 38 6a14 14 0 0 1 3 27H396a13 13 0 0 1-4-24Z"/></g>
    <rect class="sea1" y="330" width="800" height="170"/><path class="hill1" d="M250 331C290 306 330 300 372 312C400 304 440 314 462 331Z"/>
    <path class="sea2" d="M0 392C160 384 420 398 800 388V520H0Z"/>
    <path class="ripple" d="M110 356h46M390 360h58M470 408h50M120 412h36M400 446h44M60 452h40"/>
    <path class="hill1" d="M0 390C40 366 90 372 128 404C150 424 120 440 0 446Z"/><path class="hill2" d="M0 420C60 408 110 418 140 446C150 462 90 470 0 470Z"/>
    <path class="rock2" d="M188 452C186 420 204 392 220 384C262 378 320 380 350 384C374 398 386 424 392 452C340 462 240 462 188 452Z"/><path class="rock1" d="M220 384C262 378 320 380 350 384C340 394 300 398 262 396C240 396 226 392 220 384Z"/>
    <path class="foam" d="M176 454C210 444 240 460 290 452C330 446 370 460 404 450"/>
    <path class="rock2" d="M800 208C730 204 650 208 598 212C588 250 596 290 588 330C556 332 520 332 494 336C484 390 470 440 452 500H800Z"/>
    <path class="rock1" d="M800 208C730 204 650 208 598 212C606 224 660 228 800 224ZM588 330C556 332 520 332 494 336C500 348 560 350 640 346C620 342 600 338 588 330Z"/>
    <path class="crack" d="M690 240C684 290 700 330 688 380M620 370C612 400 624 430 612 460M760 260C752 300 770 340 760 400M540 366C534 400 544 420 534 456"/>
    <path class="hill2" d="M800 190C740 184 690 192 660 209C700 216 760 214 800 216Z"/>
    <path class="wet" d="M0 470C180 462 420 492 800 476V600H0Z"/><path class="foam" d="M0 470C180 462 420 492 800 476"/>
    <path class="sandy" d="M0 500C220 494 480 524 800 508V600H0Z"/><path class="ground" d="M0 450C40 452 70 470 84 500C92 540 60 580 40 600H0Z"/>
    ${tuft(30, 500)}${tuft(56, 540)}${tuft(20, 580)}
    <g transform="translate(150 592)"><path d="M0 -20l5 12l13 1l-10 8l4 12l-12 -7l-12 7l4 -12l-10 -8l13 -1Z" fill="#e58a5c"/></g>
    <g fill="#fff6ea" stroke="#d9b79a" stroke-width="1.6">${[[250, 540], [430, 546], [330, 596]].map(([x, y]) => `<path d="M${x - 11} ${y}a11 11 0 0 1 22 0q-11 7 -22 0ZM${x} ${y + 3}v-12M${x - 3} ${y + 3}l-4 -10M${x + 3} ${y + 3}l4 -10"/>`).join('')}</g>
  </svg>`,
    track: { bpm: 76, grid: 8, key: 62, lead: 'flute',
      A: ['16451625', '3---5--3 6---5-3- 4-6-8--- 7---5--- a---9-8- 6---8--- 6-4-2-4- 5------.'],
      A2: ['16454511', '3---5--3 6---8-6- 8-6-4-6- 9---7--- 8---6-4- 5-7-9-7- 8------- ..5-3-5-'],
      B: ['41412345', '6---4-6- 5---3--- 6-8-a-8- 5------- 4-6-9--- 7-5-3--- 4-6-8-6- 5---7---'] },
    yard: {
      water: ['wave', 90, 420, 440, 460],
      items: {
        umRyuboku: { name: '流木', note: '波がはこんできた、白い木', at: [170, 520, 22], art: ({ P }) => P.log('#c9bba6', '#a4947d', '#e0d5c3', P.line('M120 14L146 -8', '#c9bba6', 8)) },
        umJari: { name: '小石のはま', note: '卵そっくりの、まるい石', at: [300, 520, 15], art: ({ P }) => P.puddle('#d3c5a5', '#c2b391', null, [[22, 16], [38, 11], [44, 21], [60, 14], [74, 22], [82, 11], [98, 17], [110, 14]].map(([x, y], i) => P.el(x, y, 6.5, 4.4, ['#8f8a80', '#efe9dc', '#a89c88'][i % 3])).join('')) },
        umHirugao: { name: 'ハマヒルガオ', note: '砂地にさく、うす桃色の花', at: [120, 600, 16], art: ({ P }) => P.flowers('#4f8f5a', (x, y) => P.el(x, y, 11, 10, '#f0a3bd') + P.el(x, y, 4.5, 4, '#fff3d9')) },
        umKai: { name: '貝がらの山', note: 'なかみの入った貝もある', at: [250, 596, 13], art: ({ P }) => P.pile('', (x, y, i) => P.el(x, y, 12, 9, ['#e9d6c3', '#c9a58f', '#8d8794'][i % 3], i * 30) + P.line(`M${x - 6} ${y + 2}Q${x} ${y - 5} ${x + 6} ${y + 2}`, '#6d5f5a88', 1.8)) },
        umKui: { name: '船つなぎのくい', note: '海を見わたせる特等席', at: [492, 510, 6], art: ({ P }) => P.post('#8a7663', '#6b5a4a', P.line('M8 44H32M8 51H32M8 58H32', '#e6dcc3', 5)) },
        umShio: { name: '潮だまり', note: '小さなカニやエビのすみか', at: [400, 598, 16], art: ({ P }) => P.puddle('#8b867d', '#6f6b64', '#7fcbe0', P.pa('M88 9l3 6 7 0 -5 5 2 6 -7 -3 -6 3 1 -6 -5 -5 7 0Z', '#e8743c')) },
      },
      scenes: {
        umAshi: { name: '千鳥足のかけっこ', items: ['umJari'], time: ['asa'], hint: '朝の小石の上。走って、止まって、また走る、小さな影。', text: 'コチドリは、走ってはぴたりと止まり、また走る。止まったときに、虫をさがしている。', cast: { chidori: [[235, 512, 'peck'], [345, 512, 'peck', 1], [255, 508, 'peer'], [325, 512, 'peck']] }, fx: [] },
        umIshi: { name: '小石にまぎれて', items: ['umJari'], time: ['hiru'], hint: '昼、小石のなかにすわりこむ白い鳥。なにをあたためている？', text: 'コアジサシは、小石の上にそのまま卵を産む。卵のもようも、小石にそっくり。', cast: { koajisashi: [[300, 514, 'sleep'], [300, 514, 'peer', 1]] }, fx: [] },
        umKaiake: { name: '貝あけ名人', items: ['umKai'], time: ['hiru'], hint: '昼、貝の山のまえで、赤くて長いくちばしが大かつやく。', text: 'ミヤコドリは、くちばしを貝のすき間にさしこんで、上手に殻をあける。', cast: { miyakodori: [[185, 592, 'peck'], [318, 592, 'peck', 1], [195, 592, 'peck']] }, fx: [] },
        umHoshi: { name: 'つばさの日光浴', items: ['umKui'], time: ['hiru'], hint: '昼、くいの上で、黒い翼をいっぱいに広げているのは？', text: 'ウミウの羽は、水がしみこみやすい。もぐったあとは、翼を広げてかわかす。', cast: { umiu: [[492, 366, 'wing'], [492, 366, 'wing', 1]] }, fx: [['drop', 492, 330]] },
        umUta: { name: '青い歌い手', items: ['umRyuboku'], time: ['asa'], hint: '朝、白い木の上から、海にむかって歌う青い鳥。', text: 'イソヒヨドリが、すきとおった声で歌っている。海辺だけでなく、町でも聞こえることがある。', cast: { isohiyo: [[130, 484, 'sing'], [205, 484, 'sing', 1]] }, fx: [['note', 160, 400]] },
        umMisago: { name: '漁師の夕ごはん', items: ['umRyuboku'], time: ['yu'], hint: '夕方、するどいつめの漁師が、えものを持って帰ってくる。', text: 'ミサゴは、魚の頭を前に向けて持って飛ぶ。食べるのは、おちつける場所についてから。', cast: { misago: [[160, 484, 'peck'], [160, 484, 'peer', 1], [160, 484, 'peck']] }, fx: [] },
        umFumi: { name: '足ぶみの潮だまり', items: ['umShio'], time: ['hiru'], hint: '昼の水たまりで、2羽がぱたぱた足ぶみ。', text: 'ウミネコとユリカモメが、足ぶみで小さな生きものを追いだす。出てきたところを、ぱくり。', cast: { umineko: [[340, 592, 'splash'], [350, 592, 'peck']], yurikamome: [[460, 592, 'splash', 1], [450, 592, 'peck', 1]] }, fx: [['drop', 400, 575]] },
        umJosou: { name: '花ごしの助走', items: ['umHirugao'], time: ['hiru'], hint: '昼、花のさく砂はまを、大きな翼の鳥が走りだす。', text: 'アホウドリの翼は細くて長い。すぐには飛びたてないので、走って風にのる。', cast: { ahoudori: [[125, 590, 'wing'], [340, 590, 'wing'], [230, 440, 'peer', 1]] }, fx: [['petal', 160, 500]] },
        umNemuri: { name: '花かげのおやすみ', items: ['umHirugao'], time: ['yoru'], hint: '夜、うす桃色の花のそば。小さな寝息がふたつ。', text: 'コチドリとコアジサシが、花のかげで休んでいる。波の音が、子もり歌のかわり。', cast: { chidori: [[105, 594, 'sleep'], [105, 594, 'sleep']], koajisashi: [[200, 594, 'sleep', 1], [200, 594, 'sleep', 1]] }, fx: [['zzz', 160, 510]] },
        umMiyako: { name: '都鳥の夕べ', items: ['umKui', 'umShio'], time: ['yu'], hint: '夕方、くいと水たまりのあいだ。昔の人が歌によんだ白い鳥が…', text: '昔の歌に出てくる「都鳥」は、ユリカモメのことだといわれている。夕日を見て、なにを思う。', cast: { yurikamome: [[492, 366, 'peer', 1], [400, 588, 'splash'], [492, 366, 'sing', 1]] }, fx: [['star', 460, 280]] },
        umSeiei: { name: '海をうめる小石', items: ['umJari', 'umKai', 'umRyuboku'], time: ['asa'], hint: '小石と、貝がらと、流れついた木。朝、それを海へはこぶ、ふしぎな鳥がいる。', text: 'せいえいは、小石や小枝をくわえて海へ落としつづける。いつか海がうまる日まで、休まない。', cast: { seiei: [[300, 512, 'glow'], [285, 385, 'peck'], [300, 512, 'glow']], umineko: [[130, 436, 'peer'], [130, 436, 'peer']] }, fx: [['star', 290, 400]] },
      },
    },
    birds: {
      umineko: {
        name: 'ウミネコ', r: 0,
        note: '「ミャーオ」とネコのような声で鳴く。尾の黒い帯が目じるし。',
        zones: ['cliff', 'rock', 'wave', 'shore', 'sand'], at: [330, 384, 14.5],
        chick: ['#c9b89c', '#f1e8d6'], flap: ['#6d7a86'],
        art: ({ song, pa, INK, WING }) => song({ back: '#fff', belly: '#fff', wing: '#6d7a86', tail: 'mid', tailC: '#fff', leg: '#e0b030',
          edge: '#cfdae2', under: '', inside: '', over: `${pa('M28 62L4 72L8 80L34 76Z', '#fff')}${pa('M13 68L6 71L10 79L17 78Z', INK)}${pa(WING, '#6d7a86')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}${pa('M89 38L97 42L95 47L88 44Z', '#d23a2c')}`, beakD: 'M79 35L92 38L95 46L79 45Z', beak: '#f0bf33' }),
        model({ hex, K, bird, WHITE, paint, ss }, { grey = hex('#65717d'), leg = hex('#e0b32e'), greyEdge = hex('#7b8792'), bill, tail = { c: K, from: 0.66, to: 0.94 } } = {}) {
          return bird({
            balls: [[0, -0.06, 0, 0.6, 0.38, 0.38], [0.42, 0.42, 0, 0.28, 0.25, 0.25], [0.28, 0.16, 0, 0.28, 0.28, 0.27], [-0.54, -0.08, 0, 0.36, 0.19, 0.2]], neck: [0.26, 0.12, 0], fur: [0.06, 0.035], zoom: 0.95, view: [0.16, 0.08],
            beak: { len: 0.3, r: 0.058, hook: 0.035, sharp: 0.42, wide: 0.75, c: bill || ((t) => (t > 0.9 ? hex('#cc2f22') : t > 0.76 ? K : hex('#efc02e'))) }, eye: { a: 56, e: 9, r: 0.044, iris: hex('#e8d67a') }, lid: hex('#e4e2dc'),
            stand: { on: 'rock', y: -0.86, hip: [0, -0.36], z: 0.14, r: 0.025, toe: 1.15, c: leg },
            wing: { root: [0.14, 0.02], tip: [-1.2, -0.06], spread: 0.36, flight: [K, hex('#24262a')], edge: hex('#3a3d42'), inner: grey, innerEdge: WHITE, covert: grey, covertEdge: greyEdge },
            tail: { root: [-0.7, -0.08], dir: [-1, -0.02], len: 0.82, width: 0.085, c: () => [WHITE], tip: tail },
            color: (c) => paint(WHITE, [hex('#dfe3e5'), ss(0, -0.8, c.by) * 0.5], [grey, c.B * ss(0.2, 0, c.x) * ss(-0.82, -0.66, c.x)]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ミャオ', [[0.32, 0, [0.95, 1.45, 0.85], reed()]]], ['ミャッ', [[0.13, 0, [1.1, 1.5], reed()]]]],
          song: [['ミャーオ ミャーオ', rep(2, [0.46, 0.1, [0.9, 1.5, 1.35, 0.8], reed()])], ['アオ アオ アオー', [...rep(2, [0.14, 0.07, [1, 1.4, 0.9], reed()]), [0.42, 0, [1, 1.45, 0.8], reed()]]]] }),
      },
      chidori: {
        name: 'コチドリ', r: 0,
        note: '目のまわりに金色の輪。けがをしたふりをして、敵を巣から遠ざける。',
        zones: ['shore', 'sand'], at: [180, 500, 10.5],
        chick: ['#c2a47c', '#fff'], flap: ['#8f7352'],
        art: ({ song, pa, INK }) => song({ back: '#a88c6a', belly: '#fff', wing: '#8f7352', tail: 'short', leg: '#d9a050',
          inside: pa('M30 40H86V58H30Z', '#fff') + pa('M28 57C44 52 60 52 84 56V66C66 62 46 62 28 68Z', INK) + pa('M30 42C46 42 60 36 84 36V8H30Z', '#a88c6a') + pa('M72 22H86V34H70Z', '#fff') + pa('M66 18L74 20L70 33L60 31Z', INK) + pa('M54 38C62 34 74 34 84 38V43C74 44 62 46 54 43Z', INK),
          over: '<circle cx="69" cy="37" r="5.8" fill="#f4c22f"/>', beakD: 'M80 37L90 40L80 43Z', beak: INK }),
        model({ hex, song, WHITE, paint, box, K, ss }) {
          const sand = hex('#9c8061');
          return song({
            balls: [[0, -0.08, 0, 0.52, 0.38, 0.38], [0.36, 0.36, 0, 0.31, 0.29, 0.29], [-0.44, -0.14, 0, 0.34, 0.19, 0.19]], fur: [0.065, 0.035], zoom: 1,
            beak: { len: 0.15, r: 0.038 }, eye: { a: 52, e: 6, r: 0.058, ring: hex('#f3c52c') }, lid: hex('#c9b08c'), stand: { on: 'rock', y: -0.84, hip: [0.02, -0.38], z: 0.12, r: 0.019, c: hex('#d9a878'), rock: hex('#b9a582') },
            wing: { tip: [-0.95, -0.16], spread: 0.32, flight: [hex('#4b3e30'), hex('#574838')], edge: hex('#a58a69'), covert: sand, covertEdge: hex('#b59a78') }, tail: { len: 0.5, c: (a) => (a > 0.8 ? [WHITE] : [hex('#6c5842'), sand]) },
            color: (c) => paint(WHITE, [sand, c.B], [WHITE, box(c.t, -0.05, 0.22, 0.06)], [K, box(c.t, -0.42, -0.08, 0.06)], [sand, c.H * ss(8, 18, c.e + 12 * ss(100, 140, c.a))], [WHITE, c.H * box(c.a, -9, 34, 6) * box(c.e, 2, 22, 4)], [K, c.H * box(c.a, -9, 52, 6) * box(c.e, 22, 36, 4)], [K, c.H * box(c.a, 22, 118, 8) * box(c.e, -10, 10, 4)]),
          });
        },
        voice: ({ rep, soft }) => ({ call: [['ピオ', [[0.13, 0, [3.4, 2.4]]]], ['ピッピッ', rep(2, [0.06, 0.07, [3.3, 3.5]])]],
          song: [['ピオピオ ピピピピ', [...rep(2, [0.12, 0.06, [3.5, 2.5]]), ...rep(6, [0.045, 0.035, [3.2, 3.6]])]], ['ビュービュー', rep(3, [0.17, 0.06, [2.2, 2.9, 2.3], soft({ am: 55 })])]] }),
      },
      isohiyo: {
        name: 'イソヒヨドリ', r: 1,
        note: '海辺の岩場で、すんだ声でさえずる。青と赤茶色なのはオス。',
        zones: ['cliff', 'ledge', 'rock'], at: [540, 336, 12],
        chick: ['#7f92a8', '#d9b9a4'], flap: ['#28405f'],
        art: ({ song, el }) => song({ back: '#356a9e', belly: '#a94a2b', wing: '#28405f', tail: 'mid', tailC: '#28486e', leg: '#3b3a3c',
          inside: el(70, 48, 22, 14, '#356a9e'), beakD: 'M79 37L93 41L79 44Z', beak: '#33363a' }),
        model({ hex, song, ss, paint }) {
          const blue = hex('#2f659c'), rust = hex('#9c3f22');
          return song({
            beak: { len: 0.23, r: 0.042, curve: 0.03 }, stand: { on: 'rock', y: -0.86, z: 0.15, c: hex('#2f2d30'), rock: hex('#8c867c') }, lid: hex('#5f86b0'), eye: { r: 0.05 },
            wing: { flight: [hex('#232c3b'), hex('#2b3546')], edge: hex('#4a6f9b'), covert: hex('#2c5583'), covertEdge: hex('#4a7fb5') }, tail: { len: 0.72, c: () => [hex('#24344d'), blue] },
            color: (c) => { const s = ss(0.4, 0.9, Math.sin(c.x * 30 + Math.sin(c.z * 24) * 2)); return paint(rust, [blue, Math.max(c.B, c.H, ss(-0.55, -0.25, c.t) * ss(0, 0.2, c.x))], [hex('#5d93c9'), Math.max(c.B, c.H) * s * 0.4]); },
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ヒッ', [[0.09, 0, [3.6, 4.2]]]], ['カッカッ', rep(2, [0.04, 0.08, [2.4, 1.8], raw()])]],
          song: [['ヒーリーピュイー', [[0.2, 0.03, [2.3, 2.5]], [0.13, 0.02, [3.1, 2.6]], [0.12, 0.02, [2.4, 3.3]], [0.28, 0, [3.5, 2.7, 3]]]], ['ツツ ピーコ ピィ', [...rep(2, [0.06, 0.04, [2.8, 3]]), [0.22, 0.03, [3.3, 3.2]], [0.1, 0.05, [2.3, 2.1]], [0.22, 0, [2.6, 3.6]]]]] }),
      },
      umiu: {
        name: 'ウミウ', r: 2,
        note: 'もぐって魚をとる名人。長良川などの鵜飼でも活やくする。',
        zones: ['rock', 'ledge', 'cliff'], at: [250, 384, 17],
        chick: ['#5a5250', '#8d8480'], flap: ['#1d2a2c', -4, 6],
        art: ({ pa, eye }) => `<path d="M42 84V95M54 84V95M38 97H50M50 97H63" stroke="#33383a" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      ${pa('M26 70L12 94L22 96L38 82Z', '#1d2a2c')}${pa('M24 74C24 54 36 44 50 42C66 42 70 58 64 74C58 90 28 94 24 74Z', '#25373a')}
      <path d="M56 52C68 44 56 32 64 20" stroke="#25373a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="67" cy="17" r="9" fill="#25373a"/>
      ${pa('M68 14C76 12 80 18 77 24C71 27 66 24 65 20Z', '#fbf7ee')}${pa('M73 13L93 15C97 17 96 22 93 23L91 19L73 20Z', '#c9b26a')}${pa('M72 13L79 14L78 20L71 20Z', '#efb92f')}
      ${pa('M50 52C36 52 24 66 20 86C36 88 50 78 54 62Z', '#1a4a45')}<path d="M46 58C38 62 32 70 28 80M50 64C44 70 40 76 34 82" stroke="#2f6d64" stroke-width="2" fill="none"/>${eye(68, 14, 2.6)}`,
        model({ hex, bird, paint, WHITE, ss, box }, { black = hex('#1b2426'), green = hex('#1f4d45'), face = 1, bill, extra, zoom = 0.92 } = {}) {
          const neckBalls = Array.from({ length: 6 }, (_, i) => { const t = i / 5; return [0.2 + 0.12 * Math.sin(t * 4.4), 0.26 + 0.42 * t, 0, 0.17 - 0.05 * t, 0.14, 0.165 - 0.05 * t]; });
          return bird({
            balls: [[-0.04, -0.12, 0, 0.42, 0.46, 0.36], [0.2, 0.78, 0, 0.2, 0.145, 0.14], [-0.28, -0.4, 0, 0.28, 0.28, 0.24], [0.1, 0.14, 0, 0.26, 0.28, 0.25], ...neckBalls], neck: [0.16, 0.24, 0], k: 0.16, fur: [0.05, 0.028], cell: 0.03, zoom, view: [0.04, 0.1], yaw: -0.72, extra,
            beak: { len: 0.32, r: 0.05, hook: 0.07, sharp: 0.32, wide: 0.75, c: bill || ((t) => (t < 0.25 ? hex('#e6b03a') : hex('#b9ab84'))), e: -10 }, eye: { a: 52, e: 10, r: 0.03, iris: hex('#2f9a6a') }, lid: hex('#6c6a58'),
            stand: { on: 'rock', y: -0.94, hip: [0, -0.5], z: 0.15, r: 0.036, toe: 1.4, c: hex('#2a2d2f'), rock: hex('#7f7a72') },
            wing: { root: [0.06, 0.1], tip: [-0.62, -0.72], spread: 0.46, zt: 0.16, flight: [black, hex('#222c2e')], edge: hex('#33484a'), covert: hex('#24423e'), covertEdge: hex('#101718') },
            tail: { root: [-0.42, -0.56], dir: [-0.6, -0.8], len: 0.52, width: 0.075, c: () => [black, hex('#2a3638')] },
            color: (c) => paint(black, [green, c.B * 0.7], [hex('#28384a'), c.H * 0.35], [WHITE, face * ss(0.8, 0.95, c.t) * box(c.a, 22, 96, 8) * box(c.e, -44, -4, 6)], [face ? hex('#e6ab32') : hex('#8a3c34'), ss(0.8, 0.95, c.t) * box(c.a, -9, 46, 6) * box(c.e, -26, 4, 5)]),
          });
        },
        voice: ({ raw }) => ({ call: [['グルル', [[0.32, 0, [0.42, 0.5, 0.4], raw({ am: 24 })]]], ['グワッ', [[0.15, 0, [0.6, 0.42], raw({ am: 36 })]]]],
          song: [['グルルル グワー', [[0.4, 0.07, [0.4, 0.48], raw({ am: 22 })], [0.36, 0, [0.58, 0.65, 0.42], raw({ am: 34 })]]]] }),
      },
      miyakodori: {
        name: 'ミヤコドリ', r: 2,
        note: '長くて赤いくちばしで、二枚貝をじょうずにこじ開ける。',
        zones: ['shore', 'sand'], at: [600, 570, 14],
        chick: ['#8e867c', '#f6f3ec'], flap: ['#23282b'],
        art: ({ song, pa }) => song({ back: '#23282b', belly: '#fff', wing: '#23282b', bar: '#fff', tail: 'short', leg: '#dd8a82',
          inside: pa('M30 8H88V60C70 66 54 62 34 62Z', '#23282b'), over: '<circle cx="69" cy="37" r="5.6" fill="#d8392b"/>', beakD: 'M78 36L112 41L112 43L78 45Z', beak: '#e2512f' }),
        model({ hex, bird, V, ss, K, WHITE, paint }) {
          const red = hex('#d8432a');
          return bird({
            balls: [[0, -0.08, 0, 0.58, 0.41, 0.4], [0.4, 0.42, 0, 0.29, 0.26, 0.26], [0.26, 0.14, 0, 0.28, 0.28, 0.27], [-0.5, -0.12, 0, 0.36, 0.21, 0.21]], neck: [0.25, 0.1, 0], fur: [0.06, 0.035], zoom: 0.92, view: [0, 0.08],
            beak: { len: 0.66, r: 0.055, sharp: 0.45, wide: 0.6, c: (t) => V.mix(red, hex('#e8963a'), ss(0.6, 1, t)) }, eye: { a: 56, e: 9, r: 0.042, iris: hex('#c22a1c'), ring: hex('#e0482e') }, lid: hex('#3a3b3e'),
            stand: { on: 'rock', y: -0.88, hip: [0, -0.4], z: 0.14, r: 0.028, toe: 1.1, c: hex('#dc8f88'), rock: hex('#b9a582') },
            wing: { root: [0.12, 0.0], tip: [-1.0, -0.12], spread: 0.36, flight: [K, hex('#24262a')], edge: hex('#35383d'), covert: hex('#202327'), covertEdge: hex('#34383d'), bar: 1, barColor: WHITE }, tail: { root: [-0.68, -0.12], dir: [-1, -0.14], len: 0.45, width: 0.075, c: () => [K, hex('#2b2d31')], tip: { c: K, from: 0.7 } },
            color: (c) => paint(WHITE, [K, c.B * ss(-0.5, -0.36, c.x)], [K, Math.max(c.H, ss(-0.4, -0.2, c.t) * ss(0, 0.15, c.x))]),
          });
        },
        voice: ({ rep }) => ({ call: [['キュピッ', [[0.06, 0.02, [2.4, 3.4]], [0.11, 0, [3.5, 3]]]], ['ピリッ', [[0.13, 0, [3, 3.5], { fm: [26, 0.25] }]]]],
          song: [['ピリーッ ピリーッ', rep(2, [0.06, 0.02, [2.6, 3.2]], [0.27, 0.1, [3.5, 3.2], { fm: [20, 0.15] }])], ['キュピキュピピピ', [...rep(2, [0.06, 0.02, [2.4, 3.4]], [0.09, 0.04, [3.5, 3]]), ...rep(5, [0.045, 0.03, [3.4, 3.1]])]]] }),
      },
      misago: {
        name: 'ミサゴ', r: 3,
        note: '魚をとるタカ。空中でねらいをつけ、足から水に飛びこむ。',
        zones: ['cliff', 'ledge'], at: [700, 212, 17],
        chick: ['#a3886b', '#efe4d2'], flap: ['#3f2f23'],
        art: ({ song, pa }) => song({ back: '#54402f', belly: '#fbf8f1', wing: '#3f2f23', tail: 'mid', leg: '#a9b3b5',
          inside: pa('M40 40C46 22 56 16 64 16C80 16 86 30 84 52C70 56 54 54 42 58Z', '#fbf8f1') + pa('M34 48C48 38 62 34 80 36V41C64 42 52 48 40 60Z', '#3f2f23') + '<path d="M56 60C64 64 74 63 81 59" stroke="#8a6d52" stroke-width="4" stroke-dasharray="5 3" fill="none"/>',
          over: `<path d="M44 26C40 24 37 25 34 28" stroke="#d8cdbd" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="69" cy="37" r="5.4" fill="#f0c02e"/>`, beakD: 'M78 33C88 32 94 38 91 48C88 43 84 44 78 44Z', beak: '#2f3236' }),
        model({ hex, bird, ss, paint, WHITE, box }) {
          const brown = hex('#4b3829'), dark = hex('#33261c');
          return bird({
            balls: [[0, -0.08, 0, 0.42, 0.54, 0.41], [0.22, 0.58, 0, 0.28, 0.24, 0.24], [0.09, 0.32, 0, 0.29, 0.3, 0.28], [-0.26, -0.42, 0, 0.29, 0.33, 0.26]], neck: [0.1, 0.32, 0], k: 0.26, fur: [0.085, 0.065], zoom: 0.92, view: [0.06, 0.06], yaw: -0.8,
            beak: { len: 0.17, r: 0.085, hook: 0.13, curve: 0.04, sharp: 0.45, wide: 0.68, c: (t) => (t < 0.25 ? hex('#8c9aa0') : hex('#26282b')), e: -8 }, eye: { a: 48, e: 9, r: 0.05, iris: hex('#f0c22e') }, lid: hex('#6d5a48'),
            stand: { y: -0.94, br: 0.1, hip: [0.02, -0.5], z: 0.16, r: 0.042, toe: 1.6, c: hex('#b4bdbd'), thigh: 0.06 },
            wing: { root: [0.0, 0.2], tip: [-0.6, -1.16], spread: 0.5, zt: 0.18, flight: [dark, hex('#3d2e22')], edge: hex('#6a533f'), covert: [brown, hex('#574232')], covertEdge: hex('#8d745b') },
            tail: { root: [-0.38, -0.62], dir: [-0.45, -0.9], len: 0.52, width: 0.095, c: () => [brown, hex('#8d7863')], tip: { c: dark, from: 0.78, to: 0.92 } },
            color: (c) => {
              const s = ss(0.3, 0.8, Math.sin(c.z * 34 + Math.sin(c.y * 20)) * Math.sin(c.y * 30));
              return paint(WHITE, [brown, ss(0.1, -0.08, c.x) * (1 - c.H)], [hex('#8a6a4c'), box(c.t, -0.65, -0.2, 0.1) * ss(0.1, 0.2, c.x) * (0.3 + 0.5 * s)], [brown, ss(-0.2, 0.2, c.t) * ss(140, 158, c.a)], [dark, ss(0.1, 0.4, c.t) * box(c.a, 26, 170, 7) * box(c.e, -8 - 14 * ss(80, 130, c.a), 15, 5)], [brown, c.H * s * ss(30, 45, c.e) * 0.5]);
            },
          });
        },
        voice: ({ rep }) => ({ call: [['ピョッ', [[0.1, 0, [2.6, 3.4, 2.7]]]], ['ピョッピョッ', rep(2, [0.09, 0.08, [2.6, 3.4, 2.7]])]],
          song: [['ピョッピョッピョッピョッ', [2.8, 3, 3.15, 3.1, 2.9].map((f) => [0.1, 0.07, [f, f * 1.2, f * 0.95]])], ['ピィーー', [[0.55, 0, [2.6, 3.6, 3.4, 3], { fm: [10, 0.06] }]]]] }),
      },
      yurikamome: {
        name: 'ユリカモメ', r: 0,
        note: '赤いくちばしと足の、小さなカモメ。冬は白い頭が、夏は黒っぽくなる。',
        zones: ['wave', 'shore', 'rock', 'cliff'], at: [300, 384, 13],
        chick: ['#c4b497', '#f3ead8'], flap: ['#b4c0cb'],
        art: ({ song, pa, WING, INK, el }) => song({ back: '#fff', belly: '#fff', wing: '#b4c0cb', tail: 'mid', tailC: '#fff', leg: '#d8452f',
          edge: '#cfdae2', over: `${pa('M28 62L4 72L8 80L34 76Z', '#eef2f5')}${pa(WING, '#b4c0cb')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}${el(58, 41, 3.4, 4.6, '#4a5057')}`, beakD: 'M79 37L95 42L79 45Z', beak: '#d8452f' }),
        model({ hex, bird, K, WHITE, paint, ss, near, box }) {
          const grey = hex('#a9b6c2'), red = hex('#cf3a28');
          return bird({
            balls: [[0, -0.07, 0, 0.56, 0.38, 0.38], [0.38, 0.4, 0, 0.29, 0.27, 0.27], [0.25, 0.15, 0, 0.28, 0.28, 0.27], [-0.5, -0.09, 0, 0.34, 0.19, 0.2]], neck: [0.24, 0.12, 0], fur: [0.065, 0.038], zoom: 1, view: [0.14, 0.08],
            beak: { len: 0.24, r: 0.038, c: (t) => (t > 0.85 ? hex('#5b1c18') : red) }, eye: { a: 56, e: 8, r: 0.046 }, lid: hex('#e4e4e0'), stand: { on: 'rock', y: -0.86, hip: [0, -0.38], z: 0.13, r: 0.022, toe: 1.1, c: red },
            wing: { root: [0.13, 0.02], tip: [-1.12, -0.06], spread: 0.35, flight: [K, WHITE], edge: hex('#d5dce2'), inner: grey, innerEdge: WHITE, covert: grey, covertEdge: hex('#c0cad3') }, tail: { root: [-0.66, -0.08], dir: [-1, -0.03], len: 0.6, width: 0.08, c: () => [WHITE] },
            color: (c) => paint(WHITE, [hex('#dfe4e8'), ss(0, -0.8, c.by) * 0.5], [grey, c.B * ss(0.2, 0, c.x) * ss(-0.78, -0.62, c.x)], [hex('#3f454b'), c.H * near((c.a - 104) / 13, (c.e + 2) / 13, 1)], [hex('#8d949b'), c.H * ss(62, 78, c.a) * box(c.e, 26, 40, 6) * 0.35]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ギィ', [[0.16, 0, [1.7, 2.1, 1.6], reed({ am: 60 })]]], ['ギュッギュッ', rep(2, [0.1, 0.07, [1.6, 2, 1.5], reed({ am: 70 })])]],
          song: [['ギィー ギィー', rep(2, [0.32, 0.1, [1.7, 2.2, 1.6], reed({ am: 55 })])]] }),
      },
      koajisashi: {
        name: 'コアジサシ', r: 1,
        note: '空中で止まってねらいをつけ、水に飛びこんで小魚をとる。砂浜に巣をつくる。',
        zones: ['shore', 'sand'], at: [420, 570, 11],
        chick: ['#d2c09c', '#fbf6ea'], flap: ['#a3b1bd'],
        art: ({ song, pa, INK, WING }) => song({ back: '#cbd5dd', belly: '#fff', wing: '#a3b1bd', tail: 'fork', tailC: '#e6ecf0', leg: '#ee9a2e',
          inside: pa('M30 44C48 48 66 46 86 46V62H30Z', '#fff') + pa('M42 34C50 14 74 12 82 30C74 26 68 30 66 38C58 42 48 42 42 34Z', INK), over: `${pa(WING, '#a3b1bd')}<path d="M66 37L80 40" stroke="${INK}" stroke-width="3.4"/>${pa('M93 41L101 44L92 44Z', INK)}`, beakD: 'M79 37L97 43L79 45Z', beak: '#f3c22e' }),
        model({ hex, song, K, WHITE, paint, ss, box }) {
          const grey = hex('#a7b4bf');
          return song({
            balls: [[0, -0.06, 0, 0.54, 0.37, 0.36], [0.38, 0.32, 0, 0.3, 0.27, 0.27], [-0.48, -0.12, 0, 0.36, 0.18, 0.18]], fur: [0.055, 0.032], zoom: 0.98,
            beak: { len: 0.34, r: 0.04, c: (t) => (t > 0.8 ? K : hex('#eebc28')) }, eye: { a: 56, e: 6 }, lid: hex('#4b4e52'), stand: { on: 'rock', y: -0.8, hip: [0.02, -0.34], z: 0.11, r: 0.02, toe: 0.9, c: hex('#ee9428'), rock: hex('#b9a582') },
            wing: { root: [0.15, 0.0], tip: [-1.25, -0.12], spread: 0.3, flight: [hex('#5b6670'), hex('#8c99a5')], edge: hex('#c4ced6'), covert: grey, covertEdge: hex('#bfc9d2') }, tail: { root: [-0.66, -0.13], len: 0.6, fork: 0.95, spread: 0.06, width: 0.055, c: () => [WHITE, hex('#d9e0e6')] },
            color: (c) => paint(WHITE, [grey, c.B], [WHITE, c.H], [K, c.H * ss(9, 17, c.e) * (1 - ss(40, 28, c.a) * ss(44, 34, c.e))], [K, c.H * box(c.a, 6, 60, 6) * box(c.e, 2, 11, 3)]),
          });
        },
        voice: ({ soft, rep }) => ({ call: [['キリッ', [[0.05, 0.02, [3.4, 4.4]], [0.08, 0, [4.6, 3.6], soft({ am: 60 })]]], ['クリッ', [[0.09, 0, [3, 4.2, 3.2], soft()]]]],
          song: [['キリッキリッキリリ', [...rep(2, [0.05, 0.02, [3.4, 4.4]], [0.08, 0.06, [4.6, 3.6], soft({ am: 60 })]), [0.26, 0, [4.2, 3.6], { fm: [24, 0.4] }]]]] }),
      },
      ahoudori: {
        name: 'アホウドリ', r: 3,
        note: '翼を広げると2メートル以上。ほろびたと思われたあと、伊豆諸島の鳥島で見つかった。',
        zones: ['cliff', 'wave'], at: [740, 212, 19],
        chick: ['#6b5d54', '#a09084'], flap: ['#33383d'],
        art: ({ song, pa, WING }) => song({ back: '#fff', belly: '#fff', wing: '#33383d', tail: 'mid', tailC: '#33383d', leg: '#8fa6bf',
          edge: '#cfdae2', inside: pa('M34 48C38 26 50 14 66 14C78 16 84 26 84 40C70 34 54 40 46 56Z', '#f5d27c'), over: `${pa(WING, '#33383d')}<path d="M50 57C44 62 38 66 30 69" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/>${pa('M99 38C107 40 107 47 102 51C101 47 98 45 95 45Z', '#8fb3cc')}`, beakD: 'M77 33L100 37C105 40 104 46 101 48L78 47Z', beak: '#f2a9a8' }),
        model({ hex, bird, WHITE, paint, ss }) {
          const yel = hex('#f0c869'), dark = hex('#2f3438');
          return bird({
            balls: [[-0.04, -0.12, 0, 0.66, 0.43, 0.43], [0.44, 0.56, 0, 0.29, 0.26, 0.25], [0.34, 0.2, 0, 0.26, 0.34, 0.24], [-0.56, -0.1, 0, 0.34, 0.22, 0.23]], neck: [0.32, 0.14, 0], fur: [0.07, 0.045], zoom: 0.88, view: [-0.04, 0.08],
            beak: { len: 0.52, r: 0.082, hook: 0.08, sharp: 0.36, wide: 0.8, c: (t) => (t > 0.86 ? hex('#8fb0c8') : hex('#eeaaa6')), e: -10 }, eye: { a: 56, e: 10, r: 0.042 }, lid: hex('#f3e2ae'), stand: { on: 'rock', y: -0.88, z: 0.17, hip: [-0.02, -0.48], r: 0.034, toe: 1.5, c: hex('#8ca3bb') },
            wing: { root: [0.12, 0.0], tip: [-1.15, -0.02], spread: 0.38, flight: [dark, hex('#3b4146')], edge: hex('#555c62'), inner: hex('#444b51'), innerEdge: WHITE, covert: WHITE, covertEdge: hex('#dfe4e7') }, tail: { root: [-0.74, -0.08], dir: [-1, -0.05], len: 0.4, width: 0.08, c: () => [dark] },
            color: (c) => paint(WHITE, [hex('#e0e5e8'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.1, 0.55, c.t) * ss(20, 75, c.a) * 0.95], [yel, c.H * ss(10, 40, c.e) * 0.7]),
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['グワ', [[0.2, 0, [0.62, 0.8, 0.55], raw({ am: 34 })]]], ['カタカタ', rep(5, [0.024, 0.045, [1.3, 0.8], raw()])]],
          song: [['カタカタカタ モォー', [...rep(9, [0.024, 0.045, [1.3, 0.8], raw()]), [0.6, 0, [0.42, 0.56, 0.44], reed()]]]] }),
      },
      seiei: {
        name: 'せいえい', r: 4,
        note: '中国の古い物語の鳥。海をうめようと、小枝や小石をくわえて運びつづける。',
        zones: ['cliff', 'ledge', 'shore'], at: [560, 336, 15],
        chick: ['#7fb3c4', '#eef6f4'], flap: ['#1f8f97'],
        art: ({ song }) => song({ back: '#2f5d86', belly: '#dfeef2', wing: '#1f8f97', bar: '#ffe9a8', tail: 'mid', tailC: '#1c6f86', leg: '#e0432f',
          under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 70C12 66 2 56 -8 56" stroke="#1f8f97"/><path d="M30 74C12 80 0 78 -12 74" stroke="#2f5d86"/></g><path d="M-8 50C-2 54 -2 60 -8 62C-16 60 -16 52 -8 50ZM-12 68C-6 71 -6 77 -12 80C-20 77 -20 71 -12 68Z" fill="#ffd257"/>',
          inside: '<path d="M44 30C54 22 68 18 84 24M42 38C50 32 56 30 62 30M42 46C50 42 54 42 58 44" stroke="#ffd257" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 66q6 5 12 0t12 0t12 0M50 76q6 5 12 0t12 0t12 0M50 86q6 5 12 0t12 0" stroke="#5fb5c4" stroke-width="2.4" fill="none"/>',
          over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 19C52 12 46 9 41 9" stroke="#1f8f97"/><path d="M62 18C60 9 56 4 51 1" stroke="#ffd257"/></g><path d="M80 47L100 36M91 41L93 33M88 43L96 46" stroke="#7a5534" stroke-width="3" stroke-linecap="round" fill="none"/>', beakD: 'M78 35L94 41L78 46Z', beak: '#fff' }),
        model({ hex, song, V, KIND, ss, paint }) {
          const blue = hex('#24568a'), teal = hex('#1b8f98'), gold = hex('#f0c04a'), foam = hex('#e3f1f3');
          return song({
            beak: { len: 0.24, r: 0.05, c: hex('#f7f5ee') }, stand: { on: 'rock', y: -0.86, c: hex('#d8402c'), r: 0.024, rock: hex('#8c867c') }, lid: hex('#6fa3c4'), eye: { iris: hex('#e8b53a') }, zoom: 0.92, view: [0.18, 0.08],
            wing: { flight: [hex('#17496e'), hex('#1c5880')], edge: hex('#4fc0c8'), covert: teal, covertEdge: hex('#5fd0d2'), bar: 1, barColor: gold }, tail: { len: 0.7, c: () => [hex('#1c5880'), teal] },
            extra(m, { hc, beakAt }) {
              m.tube(Array.from({ length: 15 }, (_, i) => V.add(beakAt, [0.15 + 0.02 * Math.sin(i), -0.035 + 0.008 * Math.sin(i * 1.7), (i - 7) * 0.045])), (t) => 0.02 * (1 - t * 0.4), hex('#7a5534'), KIND.bark, 1, 8); // くわえた小枝
              for (const s of [-1, 1]) m.tube([0, 1, 2, 3, 4].map((i) => V.add(beakAt, [0.15 + 0.03 * i, -0.03 + 0.025 * i, s * (0.14 + 0.02 * i)])), (t) => 0.011 * (1 - t * 0.6), hex('#7a5534'), KIND.bark, 1, 6);
              for (let i = 0; i < 5; i++) { const k = i / 2 - 1; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.3 * t * t - 0.06 * t, 0.25 + (0.3 - 0.08 * Math.abs(k)) * t - 0.06 * t * t, k * (0.04 + 0.12 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.034, [teal, gold][i % 2], { c: gold, from: 0.6, both: true }, 1); }
              for (let i = 0; i < 3; i++) { const k = i - 1; m.feather((t) => ({ p: [-0.62 - 1.0 * t, -0.13 + 0.34 * Math.sin(t * 2.3) - 0.4 * t * t, k * (0.05 + 0.3 * t)], n: V.norm([0.2, 1, k * 0.3]) }), 0.07, [teal, blue][i % 2], { c: hex('#5fd0d2'), from: 0.6, both: true }, -1, { c: gold, from: 0.84 }); }
            },
            color: (c) => { const w = ss(0.55, 0.85, Math.sin(c.y * 34 + Math.sin(c.z * 14 + c.x * 8) * 1.4)); return paint(foam, [hex('#6fbccb'), w * 0.6 * ss(0.1, -0.2, c.t)], [blue, Math.max(c.B, c.H)], [gold, c.H * ss(0.6, 0.85, Math.sin(c.e * 0.3 + c.a * 0.03)) * ss(24, 44, c.a) * 0.9]); },
          });
        },
        voice: ({ rep }) => ({ call: [['チンウェイ', [[0.1, 0.03, [3, 3.6]], [0.24, 0, [2.6, 3.8, 3]]]], ['チン', [[0.16, 0, [3.2, 3.5, 3]]]]],
          song: [['チンウェイ チンウェイ', rep(2, [0.1, 0.03, [3, 3.6]], [0.3, 0.12, [2.6, 3.9, 2.9], { fm: [9, 0.05] }])]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
