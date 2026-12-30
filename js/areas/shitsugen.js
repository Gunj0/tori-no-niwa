/* しつげん：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'しつげん', base: 80,
    eggs: [
      { id: 'numa', name: 'あさつゆのたまご', cost: 1e9, grow: 1.18, time: 2400, odds: [40, 34, 19, 7], color: '#dfe8b8', spot: '#7f9a4e' },
      { id: 'tsuki', name: 'つきよのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#4f5f96', spot: '#f3e9a8' },
    ],
    feeder: { at: [55, 99], roof: ['#4f7040', '#6f9455'], food: ({ fish }) => fish },
    ground: ['plank', 'bank'], water: ['lake'],
    zones: ({ between }) => ({
      snag: (r) => [between(r, 580, 745), 236],
      reed: (r) => [[76, 372], [128, 344], [184, 376]][Math.floor(r() * 3)],
      plank: (r) => [between(r, 470, 740), 446],
      lake: (r) => [between(r, 100, 480), between(r, 490, 524)],
      bank: (r) => [between(r, 80, 480), between(r, 570, 590)],
    }),
    /* 沼、木道、ガマ */
    scene: ({ wrap, cloud, tuft }) => {
      const reeds = (list) => list.map(([x, y, b, spike]) => `<path d="M${x + b} 600Q${x + b * 0.4} ${(y + 600) / 2} ${x} ${y}" class="stem"/>${spike ? `<rect x="${x - 6}" y="${y - 4}" width="12" height="42" rx="6" fill="#7b4f30"/><path d="M${x} ${y - 4}v-14" class="stem"/>` : ''}<path d="M${x + b * 0.7} 520Q${x + b * 0.5 - 30} 450 ${x + b * 0.4 - 46} 428Q${x + b * 0.5 - 12} 450 ${x + b * 0.7} 520ZM${x + b * 0.8} 540Q${x + b * 0.5 + 34} 470 ${x + b * 0.4 + 52} 452Q${x + b * 0.5 + 18} 480 ${x + b * 0.8} 540Z" class="l1"/>`).join('');
      return wrap(`${cloud(300, 60)}${cloud(90, 130, 0.7)}
    <path class="hill1" d="M0 372C120 330 260 320 400 352C540 316 680 320 800 352V600H0Z"/><path class="hill2" d="M0 402C180 376 420 392 800 384V600H0Z"/><path class="ground" d="M0 428C240 416 560 424 800 420V600H0Z"/>
    <path class="pond-edge" d="M0 462C120 440 420 444 560 466C660 486 640 540 540 556C360 574 120 572 0 560Z"/><path class="pond" d="M0 472C120 452 410 456 540 474C630 492 610 532 520 544C350 560 120 558 0 548Z"/>
    <path class="ripple" d="M220 482h52M330 536h60M430 500h44M120 520h40M260 508h34"/>
    ${[[300, 470], [500, 522], [210, 542]].map(([x, y]) => `<path d="M${x} ${y}l-20 -6a20 8 0 1 0 40 6Z" class="l2"/>`).join('')}<circle cx="318" cy="462" r="7" fill="#fbe9f0"/><circle cx="318" cy="462" r="3" fill="#f3c742"/>
    <g class="bark"><path d="M632 470C644 380 640 300 646 170H676C680 300 678 390 694 470Z"/><path d="M660 262C620 250 590 246 556 240C552 240 552 230 556 230C600 230 640 232 668 240ZM660 250C700 236 730 234 770 230C776 230 776 240 770 242C730 246 700 256 668 270Z"/></g>
    <path d="M440 446H800V460H440Z" fill="#b08a5c"/><path d="M440 446H800V450H440Z" fill="#caa577"/><path d="M462 460v34M560 460v34M700 460v30M780 460v30M500 446v14M540 446v14M590 446v14M640 446v14M690 446v14M740 446v14" stroke="#7d5c3a" stroke-width="5"/>
    ${reeds([[76, 372, 6, 1], [128, 344, -8, 1], [184, 376, -20, 1], [30, 400, 10, 0], [770, 430, -8, 0]])}${tuft(330, 592)}${tuft(500, 584)}`);
    },
    track: { bpm: 84, grid: 6, key: 60, lead: 'flute',
      A: ['64156456', '6---8- a---8- 5-8-a- 9----- 8---6- 6-8-6- 5---2- 3-----'],
      A2: ['64156456', '6---8- a-c-a- 8---5- 9-a-9- 8---a- 8---6- 5-6-5- 6-----'],
      B: ['15412645', 'c---a- 9---5- 8-6-8- 5----- 6---9- 8---6- 6-8-a- 9-----'] },
    yard: {
      water: ['lake', 95, 470, 480, 550],
      items: {
        shHasu: { name: 'スイレン', note: '水にうかぶ、まるい葉と花', at: [215, 520, 18], art: ({ P }) => P.lily('#4f9a5c', '#3f8553', '#f3a9c4') },
        shKui: { name: '水べのくい', note: '魚をまつのにいい高さ', at: [130, 560, 5], art: ({ P }) => P.post('#8a7055', '#6b543f', P.el(20, 8, 11, 4, '#8fb25c')) },
        shUki: { name: 'うき草の山', note: '水草をつんだ、小さな島', at: [330, 530, 13], art: ({ P }) => P.puddle('#8c8a4b', '#6f6c38', null, P.line('M14 16L50 8M40 22L82 12M74 22L112 12M24 24L60 18M56 8L98 6', '#b9b56a', 4)) },
        shGama: { name: 'ガマの穂', note: '風にゆれる、茶色の穂', at: [560, 536, 11], art: ({ P }) => P.stalks('#5b9a55', '#478248', (x, y) => P.line(`M${x} ${y + 6}V${y + 30}`, '#7c4a2a', 10) + P.line(`M${x} ${y}V${y + 6}`, '#a8854f', 3)) },
        shDoro: { name: 'ぬかるみ', note: '足がしずむ、やわらかい土', at: [300, 598, 17], art: ({ P }) => P.puddle('#7b6246', '#634d36', '#8fb7c0') },
        shAyame: { name: 'カキツバタ', note: '水べをかざる、むらさきの花', at: [130, 600, 16], art: ({ P }) => P.flowers('#4c8a4f', (x, y) => P.el(x - 8, y + 2, 9, 5, '#6b53b8', 25) + P.el(x + 8, y + 2, 9, 5, '#6b53b8', -25) + P.el(x, y - 7, 4.5, 9, '#8a72d2') + P.el(x, y + 2, 3, 4, '#ffe27a')) },
      },
      scenes: {
        shSu: { name: 'うき巣のおるすばん', items: ['shUki'], time: ['asa'], hint: '朝、水草の小さな島にのっている、まるい水鳥。', text: 'カイツブリの巣は、水草をつんで水にうかべたもの。出かけるときは、卵に草をかけてかくす。', cast: { kaitsuburi: [[330, 516, 'peck'], [230, 512, 'splash', 1], [330, 516, 'sleep']] }, fx: [] },
        shOshaberi: { name: '草むらのおしゃべり', items: ['shGama'], time: ['asa'], hint: '朝、茶色い穂のてっぺんで、大きな口をあけて歌う小鳥。', text: 'オオヨシキリの声は「ギョギョシ、ギョギョシ」。体は小さいのに、湿原じゅうにひびく。', cast: { yoshikiri: [[577, 388, 'sing'], [577, 388, 'sing', 1]] }, fx: [['note', 580, 300]] },
        shMai: { name: '鶴の舞', items: ['shAyame'], time: ['hiru'], hint: '昼、むらさきの花のそば。大きな2羽が向かいあって、ぴょんとはねる。', text: 'タンチョウとマナヅルが、翼を広げておどっている。つがいのきずなを強める踊りだが、若い鳥もよくおどる。', cast: { tancho: [[130, 588, 'wing'], [180, 588, 'wing']], manazuru: [[340, 588, 'wing', 1], [330, 588, 'wing', 1]] }, fx: [['petal', 230, 470]] },
        shMatsu: { name: 'じっと、まつ', items: ['shKui'], time: ['asa'], hint: '朝、くいの上に灰色の大きな影。石のように動かない。', text: 'アオサギは、魚が近づくまで動かない。首をちぢめて、水面だけを見つめている。', cast: { aosagi: [[130, 440, 'peer'], [130, 440, 'peer'], [130, 440, 'peck']] }, fx: [] },
        shSakadachi: { name: '花の下のさかだち', items: ['shHasu'], time: ['hiru'], hint: '昼、うかぶ花のあいだで、水鳥がおしりを空に向けている。', text: 'マガモは、水にうかんだまま頭をつっこんで、水草を食べる。見えるのは、おしりだけ。', cast: { magamo: [[150, 515, 'peck'], [310, 515, 'peck', 1], [230, 518, 'splash']] }, fx: [['drop', 220, 495]] },
        shAshi: { name: '葉っぱの足', items: ['shHasu'], time: ['yu'], hint: '夕方、まるい葉のそばを、白いおでこの黒い鳥がすいすいと。', text: 'オオバンの足の指には、葉っぱのような水かきがついている。泳ぐのも、歩くのも得意。', cast: { ooban: [[130, 512, 'peer'], [320, 514, 'peck', 1], [200, 518, 'peer']] }, fx: [] },
        shFumi: { name: 'ぬかるみの貧乏ゆすり', items: ['shDoro'], time: ['hiru'], hint: '昼、やわらかい土の上。かんむりのある鳥が、片足をふるわせている。', text: 'タゲリは、片足を小きざみにふるわせて、土の中の虫をおどろかせる。動いたところを、ぱくり。', cast: { tageri: [[235, 592, 'splash'], [250, 592, 'peck'], [365, 592, 'splash', 1]] }, fx: [] },
        shNagagutsu: { name: '桃色の長ぐつ', items: ['shDoro'], time: ['asa'], hint: '朝、やわらかい土をよごれずに歩く、とても足の長い鳥。', text: 'セイタカシギの長い足は、桃色。ほかの鳥がはいれない深さまで、ぬれずに歩いていける。', cast: { seitakashigi: [[230, 592, 'peck'], [360, 592, 'peck', 1], [290, 592, 'peer']] }, fx: [] },
        shKata: { name: 'くちばしのカスタネット', items: ['shGama'], time: ['yu'], hint: '夕方、茶色い穂のとなり。声のかわりに、カタカタカタ。', text: 'おとなのコウノトリは、ほとんど鳴かない。くちばしを打ちならして、気もちをつたえる。', cast: { kounotori: [[660, 452, 'peer', 1], [660, 452, 'splash', 1]] }, fx: [['note', 620, 280]] },
        shShima: { name: '月夜の白い島', items: ['shHasu'], time: ['yoru'], hint: '夜、花もとじた水の上。白い島が、ゆっくりただよっている。', text: 'オオハクチョウは、水にうかんだままねむる。となりのマガモも、くちばしを背中にうずめた。', cast: { ohakucho: [[180, 516, 'sleep'], [180, 516, 'sleep']], magamo: [[330, 518, 'sleep', 1], [330, 518, 'sleep', 1]] }, fx: [['zzz', 250, 420]] },
        shGyoretsu: { name: '花ごしの行列', items: ['shDoro', 'shAyame'], time: ['asa'], hint: '朝、むらさきの花とやわらかい土。大きい足あとのうしろに、小さい足あと。', text: 'マナヅルのうしろを、タゲリがついていく。大きな足がふんだあとからは、虫が出てくる。', cast: { manazuru: [[270, 588, 'peck'], [380, 588, 'peck']], tageri: [[120, 592, 'peer'], [230, 592, 'peck']] }, fx: [] },
        shHi: { name: '青い火の夜', items: ['shKui', 'shHasu', 'shAyame'], time: ['yoru'], hint: 'くいと、うかぶ花と、むらさきの花。夜ふけ、水べに青い火がともる。', text: 'あおさぎびが、ほの青く光っている。昔の人は、夜のサギが光るのを、ふしぎな火だと思った。', cast: { aosagibi: [[310, 588, 'glow'], [310, 588, 'glow']], ooban: [[180, 512, 'peer'], [180, 512, 'peer']] }, fx: [['star', 310, 440]] },
      },
    },
    birds: {
      tancho: {
        name: 'タンチョウ', r: 3,
        note: '頭の赤いところは羽ではなく皮ふ。つがいで舞をおどる。',
        zones: ['bank', 'plank', 'lake'], at: [380, 580, 19],
        chick: ['#c98d55', '#efd3a6'], flap: ['#f4f7f8', -8, -2],
        art: ({ pa, INK, eye }) => `<path d="M44 66V96M52 66V96M44 97H50M52 97H58" stroke="#3c4245" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${pa('M24 48C10 52 4 62 8 74C18 72 30 68 36 60Z', INK)}
      ${pa('M18 56C22 42 42 38 58 44C68 48 68 62 54 68C38 74 18 70 18 56Z', '#fff')}
      <path d="M58 54C70 46 62 34 66 20" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M61 49C68 42 63 34 65 24" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="68" cy="14" r="8" fill="#fff"/>${pa('M61 11C62 4 73 3 76 10Z', '#e0402f')}${pa('M75 12L95 17L75 18Z', '#8b8a6a')}${eye(70, 14, 2.2)}
      <path d="M24 58C32 64 44 62 52 54" stroke="#d5dee3" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
        model({ bird, hex, WHITE, V, K, ss, paint, box, DEG }) {
          const neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.15 - 0.075 * Math.min(1, t * 1.8); return [0.34 + 0.17 * Math.sin(t * 1.9), 0.24 + 0.66 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[0, 0.08, 0, 0.46, 0.27, 0.27], [0.55, 0.96, 0, 0.145, 0.105, 0.1], [-0.34, 0.06, 0, 0.26, 0.2, 0.2], ...neckBalls], neck: [0.34, 0.28, 0], k: 0.12, fur: [0.06, 0.028], cell: 0.03, zoom: 0.86, view: [0.02, 0.12], yaw: -0.6,
            beak: { len: 0.4, r: 0.035, sharp: 0.7, c: hex('#8d8a63'), e: -6 }, eye: { a: 58, e: 8, r: 0.022 }, lid: hex('#8f8f8c'), stand: { on: 'rock', y: -1.22, hip: [-0.02, -0.1], z: 0.09, x: 0.02, r: 0.018, toe: 1, c: hex('#33363a'), thigh: 0.03, rock: hex('#7d9468') },
            wing: { root: [0.16, 0.1], tip: [-0.62, 0.04], spread: 0.32, flight: [WHITE, hex('#efefea')], edge: hex('#e3e4e2'), covert: WHITE, covertEdge: hex('#e8e8e4') },
            tail: { root: [-0.45, 0.05], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [WHITE] },
            extra(m) { // 腰にかぶさる黒い羽
              for (let i = 0; i < 15; i++) { const k = i / 7 - 1; m.feather((t) => ({ p: [-0.26 - 0.46 * t - 0.05 * Math.abs(k) * t, 0.29 - 0.05 * Math.abs(k) + 0.07 * Math.sin(t * 2.6) - (0.34 + 0.1 * Math.abs(k)) * t * t, k * (0.17 + 0.05 * t)], n: V.norm([-0.5 * t, 1, k * 0.9]) }), 0.05, i % 2 ? K : hex('#24262a'), { c: hex('#33363b'), from: 0.7, both: true }, 0); }
            },
            trim: (c) => (1 - 0.75 * c.H * ss(28, 38, c.e) * ss(115, 95, c.a)) * (1 - 0.85 * ss(-0.22, -0.32, c.x) * ss(0.1, 0.18, c.y)),
            color: (c) => paint(WHITE, [hex('#e2e4e4'), ss(0, -0.8, c.by) * 0.5], [K, box(c.t, 0.22, 0.93, 0.03) * ss(152, 135, Math.atan2(c.z, c.x - (0.34 + 0.17 * Math.sin((c.y - 0.24) / 0.66 * 1.9))) / DEG + 70 * ss(0.62, 0.9, c.t))], [K, ss(0.85, 0.95, c.t) * ss(100, 80, c.a) * ss(24, 14, c.e)], [hex('#c8261d'), ss(0.95, 1.05, c.t) * ss(30, 40, c.e) * ss(130, 110, c.a)]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['クルルッ', [[0.28, 0, [0.85, 1], reed({ am: 26 })]]], ['クォー', [[0.32, 0, [0.8, 1.1, 0.95], reed()]]]],
          song: [['クルルー カッカッ', [[0.7, 0.06, [0.85, 1.15, 1], reed({ am: 24 })], ...rep(2, [0.09, 0.09, [1.4, 1.2], reed()])]], ['コー クォー', [[0.42, 0.08, [0.9, 0.95], reed({ am: 20 })], [0.5, 0, [1.15, 1.35, 1.1], reed()]]]] }),
      },
      aosagi: {
        name: 'アオサギ', r: 1,
        note: '水辺でじっと動かず、魚が近づくのを待つ。大きなサギのなかま。',
        zones: ['plank', 'bank'], at: [620, 446, 20],
        chick: ['#a9b4bd', '#f0f2f2'], flap: ['#6d7c8a', -8, 0],
        art: ({ pa, INK, eye }) => `<path d="M42 70V96M51 70V96M41 97H49M50 97H58" stroke="#8a7a52" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${pa('M20 58L4 72L12 77L34 70Z', '#6d7c8a')}${pa('M16 62C20 46 42 42 58 46C70 50 68 66 54 72C38 78 16 76 16 62Z', '#93a3b0')}
      <path d="M57 56C74 48 54 34 64 18" stroke="#f3f5f5" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M62 50C68 44 61 36 62 26" stroke="${INK}" stroke-width="2.2" stroke-dasharray="4 4" fill="none"/>
      <path d="M60 58C62 64 60 70 57 76" stroke="#e8eced" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="67" cy="14" r="7.5" fill="#f3f5f5"/><path d="M71 9C62 6 54 12 42 16" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${pa('M73 11L98 17L73 18Z', '#e0a83a')}${pa('M50 52C38 50 24 58 14 72C32 78 48 72 54 62Z', '#6d7c8a')}${pa('M56 48C62 50 64 56 60 60C56 56 55 52 56 48Z', INK)}${eye(70, 13, 2.3)}`,
        model({ hex, K, bird, V, paint, ss, box }, { grey = hex('#8496a5'), pale = hex('#eef1f1'), slate = hex('#5b6b7a'), dark = K, flight = [hex('#343d48'), hex('#3e4854')], edge = hex('#66747f'), covertEdge = hex('#9dadba'), bill = hex('#d9a441'), leg = hex('#857550') } = {}) {
          const neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.14 - 0.07 * Math.min(1, t * 1.8); return [0.36 + 0.13 * Math.sin(t * 5.2), 0.2 + 0.7 * t, 0, r, 0.12, r]; });
          return bird({
            balls: [[0, 0.04, 0, 0.46, 0.27, 0.26], [0.42, 0.96, 0, 0.16, 0.1, 0.1], [-0.34, 0, 0, 0.27, 0.19, 0.19], ...neckBalls], neck: [0.36, 0.24, 0], k: 0.11, fur: [0.06, 0.026], cell: 0.03, zoom: 0.86, view: [-0.02, 0.1], yaw: -0.62,
            beak: { len: 0.42, r: 0.04, sharp: 0.72, c: bill, e: -6 }, eye: { a: 56, e: 6, r: 0.024, iris: hex('#ecc53a') }, lid: hex('#cdd3d5'), stand: { on: 'rock', y: -1.2, hip: [-0.02, -0.12], z: 0.09, x: 0.02, r: 0.019, toe: 1.1, c: leg, thigh: 0.035, rock: hex('#8c8a80') },
            wing: { root: [0.16, 0.08], tip: [-0.72, -0.08], spread: 0.36, flight, edge, inner: slate, covert: grey, covertEdge },
            tail: { root: [-0.5, -0.04], dir: [-1, -0.35], len: 0.28, width: 0.07, n: 5, c: () => [slate] },
            extra(m, { hc }) { // 後ろ頭の黒いかざり羽と、胸の白いかざり羽
              for (const s of [-1, 1]) m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.42 * t, 0.055 - 0.05 * t - 0.16 * t * t, s * (0.045 + 0.02 * t)]), n: V.norm([-0.2, 1, s * 0.6]) }), 0.02, dark, { c: dark, from: 0.9, both: true }, 1);
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1; m.feather((t) => ({ p: [0.42 + 0.02 * t - 0.05 * Math.abs(k), 0.16 - 0.36 * t, k * (0.1 + 0.03 * t)], n: V.norm([1, 0.1, k]) }), 0.02, pale, { c: hex('#d6dcdf'), from: 0.6, both: true }, 0); }
            },
            color: (c) => paint(pale, [grey, c.B * (1 - ss(0.05, 0.2, c.t))], [hex('#cdd5da'), box(c.t, 0.1, 0.85, 0.08) * ss(70, 130, c.a) * 0.6], [dark, box(c.t, 0.05, 0.8, 0.05) * ss(0.04, 0.02, Math.abs(c.z - 0.045)) * ss(0.3, 0.42, c.x) * ss(-0.2, 0.3, Math.sin(c.y * 60))], [dark, ss(0.88, 0.98, c.t) * box(c.a, 48, 150, 10) * box(c.e, 22, 52, 5)]),
          });
        },
        voice: ({ raw }) => ({ call: [['ゴアッ', [[0.2, 0, [0.62, 0.78, 0.5], raw({ am: 58 })]]], ['クワッ', [[0.13, 0, [0.9, 0.65], raw({ am: 40 })]]]],
          song: [['グワァー ガッ', [[0.45, 0.12, [0.6, 0.8, 0.52], raw({ am: 50 })], [0.12, 0, [0.75, 0.55], raw({ am: 60 })]]]] }),
      },
      magamo: {
        name: 'マガモ', r: 0,
        note: '冬に北の国から渡ってくる。つやつやの緑の頭は、オスのしるし。',
        zones: ['lake', 'lake', 'bank'], at: [180, 510, 15],
        chick: ['#8d7440', '#f0dc92'], flap: ['#9a9186', -4, 10],
        art: ({ duck }) => duck({ tail: '#26312f', body: '#c9cdcf', chest: '#6b3f2b', wing: '#9a9186', head: '#1f6d4c', bill: '#e3bd36', over: '<path d="M55 63C62 67 73 68 80 65" stroke="#fff" stroke-width="4" fill="none"/><path d="M34 78L50 76" stroke="#2f5fa8" stroke-width="5" stroke-linecap="round"/>' }),
        model({ hex, duck, K, WHITE, paint, ss, box }) {
          const green = hex('#17684a'), grey = hex('#c3c6c6'), brown = hex('#5e3524');
          return duck({
            beak: { c: (t) => (t > 0.93 ? K : hex('#dcb52f')) }, lid: hex('#3f7a62'), stand: { c: hex('#e0782e') },
            wing: { flight: [hex('#6b625a'), hex('#776d63')], edge: hex('#b9b3aa'), inner: hex('#2b56a4'), innerEdge: WHITE, covert: hex('#9b948a'), covertEdge: hex('#b7b0a6') }, tail: { n: 7, root: [-0.82, -0.02], dir: [-1, 0.16], len: 0.44, width: 0.085, spread: 0.055, c: (a) => (a > 0.2 ? [hex('#eceae4'), hex('#cfcac0')] : [hex('#8d877e'), hex('#c4beb4')]) },
            color: (c) => { const s = 0.5 + 0.5 * Math.sin(c.y * 70 + Math.sin(c.x * 30) * 2); return paint(grey, [hex('#a3a6a6'), s * 0.35], [hex('#77706a'), c.B * 0.7], [K, ss(-0.74, -0.82, c.x)], [brown, ss(0.2, 0.32, c.x) * ss(-0.95, -0.6, c.by)], [WHITE, box(c.t, 0.16, 0.34, 0.05)], [green, ss(0.3, 0.4, c.t)], [hex('#2c8a78'), ss(0.3, 0.4, c.t) * ss(0.3, 0.9, Math.sin(c.a * 0.05 + 1)) * 0.5]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['グワッ', [[0.15, 0, [0.95, 0.8], raw({ am: 40 })]]], ['クワックワッ', rep(2, [0.11, 0.08, [1, 0.8], raw({ am: 45 })])]],
          song: [['グワッグワッグワッ', [1.1, 1, 0.92, 0.85].map((f) => [0.14, 0.07, [f, f * 0.82], raw({ am: 40 })])]] }),
      },
      kaitsuburi: {
        name: 'カイツブリ', r: 0,
        note: 'もぐるのがとても得意。水草を集めて、水に浮かぶ巣をつくる。',
        zones: ['lake'], at: [300, 510, 11.5],
        chick: ['#6d5d52', '#d9cbb8'], flap: ['#513f34', -4, 10],
        art: ({ duck, pa, el }) => duck({ tail: '#a58d72', body: '#6b5444', chest: '#7d5f4a', wing: '#513f34', head: '#8c3b25', bill: '#33363a', billD: 'M83 40L96 45L83 48Z', over: `${pa('M55 38C58 26 76 22 85 36C76 38 64 38 55 38Z', '#33261f')}${el(83, 47, 3.4, 3, '#f0e08a')}` }),
        model({ hex, duck, K, paint, ss, V }) {
          const brown = hex('#5b473a'), rust = hex('#8e3a22'), cap = hex('#2c221d');
          return duck({
            balls: [[-0.04, -0.12, 0, 0.6, 0.42, 0.42], [0.36, 0.42, 0, 0.26, 0.24, 0.24], [0.3, 0.12, 0, 0.23, 0.3, 0.22], [-0.52, -0.08, 0, 0.3, 0.25, 0.25]], neck: [0.28, 0.08, 0], fur: [0.085, 0.045], zoom: 1.04,
            beak: { len: 0.2, r: 0.048, wide: 0.8, sharp: 0.7, up: -0.05, c: (t) => (t > 0.85 ? hex('#efe6c0') : K), e: -10 }, eye: { iris: hex('#e9df8c'), r: 0.044 }, lid: hex('#9a5a44'), stand: { c: hex('#4b5150'), toe: 1.4 },
            wing: { tip: [-0.72, -0.08], spread: 0.3, flight: [hex('#46372d'), hex('#4f3f34')], edge: hex('#6d594a'), covert: brown, covertEdge: hex('#6f5a4b') }, tail: null,
            color: (c) => paint(hex('#a58c74'), [brown, ss(-0.5, 0.1, c.by)], [hex('#d8c7ae'), ss(-0.66, -0.8, c.x) * 0.7], [rust, ss(0.0, 0.25, c.t)], [cap, c.H * ss(6, 18, c.e + 10 * ss(100, 150, c.a))], [hex('#f0e58a'), ss(0.085, 0.05, V.len(V.sub(c.p, [0.61, 0.36, Math.sign(c.p[2]) * 0.09])))]),
          });
        },
        voice: ({ soft, rep }) => ({ call: [['ピッ', [[0.07, 0, [2.6, 3.2]]]], ['キュッ', [[0.09, 0, [2, 2.9, 2.4], soft()]]]],
          song: [['キュルルルルル', [[0.95, 0, [2.5, 3, 2.7], soft({ fm: [17, 0.45], am: 17 })]]], ['ケレケレケレ', rep(7, [0.06, 0.04, [2.8, 2.2], soft()])]] }),
      },
      yoshikiri: {
        name: 'オオヨシキリ', r: 1,
        note: 'ヨシの茎にとまり、「ギョギョシ」とにぎやかに歌う夏の鳥。',
        zones: ['reed', 'snag'], at: [128, 344, 11.5],
        chick: ['#b7a27c', '#efe4c8'], flap: ['#7f6c4c'],
        art: ({ song, pa }) => song({ back: '#9c8762', belly: '#eee4cb', wing: '#7f6c4c', tail: 'mid', leg: '#8d8f94', under: pa('M52 22L46 10L58 17L58 8L66 18Z', '#9c8762'),
          inside: '<path d="M56 33C64 30 74 31 82 34" stroke="#ece0c0" stroke-width="3" fill="none"/>', beakD: 'M79 34L94 36L82 40L93 47L79 46Z', beak: '#c96a4a' }),
        model({ hex, song, paint, ss, box }) {
          const up = hex('#93805c'), under = hex('#eee4cc');
          return song({
            balls: [[0, -0.06, 0, 0.55, 0.42, 0.4], [0.38, 0.4, 0, 0.32, 0.29, 0.28], [-0.48, -0.16, 0, 0.38, 0.2, 0.2]],
            beak: { len: 0.24, r: 0.045, c: (t) => (t < 0.35 ? hex('#c08a6a') : hex('#5a4a3c')) }, stand: { c: hex('#8a8f94') }, lid: hex('#bfae8a'),
            wing: { flight: [hex('#655539'), hex('#705f42')], edge: hex('#a6936a'), covert: hex('#86734f'), covertEdge: hex('#a08c64') }, tail: { len: 0.82, width: 0.065, c: () => [hex('#695a3e'), hex('#8c7a55')] },
            color: (c) => paint(under, [hex('#d9c49a'), ss(0.2, 0.36, c.z) * 0.6], [up, c.B], [up, c.H * ss(-14, 0, c.e)], [hex('#f0e6c8'), c.H * box(c.a, 12, 100, 7) * box(c.e, 16, 25, 3)]),
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ジャッ', [[0.07, 0, [2.2, 1.8], raw({ am: 80 })]]], ['ギョッギョッ', rep(2, [0.1, 0.06, [1.6, 1.3], raw({ am: 55 })])]],
          song: [['ギョギョシ ギョギョシ ケケシ', [...rep(2, [0.09, 0.04, [1.6, 1.3], raw({ am: 55 })], [0.09, 0.04, [1.6, 1.3], raw({ am: 55 })], [0.13, 0.08, [3.8, 3.4], raw({ am: 90 })]), ...rep(2, [0.06, 0.04, [2.8, 2.4], raw()]), [0.13, 0, [3.9, 3.4], raw({ am: 90 })]]]] }),
      },
      ooban: {
        name: 'オオバン', r: 1,
        note: '真っ黒な体に白いくちばし。足の指には、泳ぐためのひれがある。',
        zones: ['lake', 'bank'], at: [420, 510, 13.5],
        chick: ['#3f4246', '#d9684a'], flap: ['#25292c', -4, 10],
        art: ({ duck }) => duck({ tail: '#1f2326', body: '#33383c', chest: '#2b3034', wing: '#25292c', head: '#1b1e21', bill: '#f6efe6', billD: 'M74 27C82 26 86 34 86 39L98 44L85 48C82 42 78 34 74 27Z' }),
        model({ hex, duck, onSurface, V, polar, KIND, paint, ss }) {
          const slate = hex('#34393d'), head = hex('#17191b');
          return duck({
            beak: { len: 0.22, r: 0.062, wide: 0.75, sharp: 0.6, c: hex('#f5ece2') }, eye: { iris: hex('#b3261c') }, lid: hex('#3a3d40'), stand: { c: hex('#8a9a86'), toe: 1.7 },
            wing: { tip: [-0.95, -0.06], flight: [hex('#24282b'), hex('#2b3033')], edge: hex('#444a4e'), covert: slate, covertEdge: hex('#474d52') }, tail: { len: 0.32, c: () => [hex('#22262a')] },
            extra(m, { f, hc }) { m.tube(Array.from({ length: 9 }, (_, i) => onSurface(f, V.add(hc, polar(0, -6 + i * 6.5, 0.27)), 0.024)), (t) => 0.052 * Math.sin(Math.PI * (0.16 + t * 0.8)), hex('#f7f0e8'), KIND.beak, 1, 12); }, // ひたいの白い板
            color: (c) => paint(slate, [hex('#444a4e'), ss(0, -0.7, c.by) * 0.4], [head, ss(-0.1, 0.35, c.t)]),
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['キュン', [[0.1, 0, [1.5, 2.2, 1.4], soft()]]], ['クッ', [[0.06, 0, [1.3, 1], reed()]]]],
          song: [['キョン キョン クルル', [...rep(2, [0.1, 0.1, [1.5, 2.3, 1.4], soft()]), [0.28, 0, [1.3, 1.5], reed({ am: 28 })]]]] }),
      },
      ohakucho: {
        name: 'オオハクチョウ', r: 2,
        note: '冬になると、家族で北の国から渡ってくる。くちばしの黄色が目じるし。',
        zones: ['lake', 'lake', 'bank'], at: [250, 580, 21],
        chick: ['#cfd4d8', '#fff'], flap: ['#f3f7fa', -6, 4],
        art: ({ pa, INK, eye }) => `<path d="M42 86V96M56 86V96M37 97H49M52 97H64" stroke="#2f3336" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M62 66C84 54 60 38 71 18" stroke="#cfdae2" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M12 66C10 60 4 58 0 60C8 48 34 42 54 50C76 54 82 74 70 84C52 94 16 90 12 66Z" fill="#fff" stroke="#cfdae2" stroke-width="1.6"/>
      <path d="M62 66C84 54 60 38 71 18" stroke="#fff" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="73" cy="15" r="8.4" fill="#fff"/>${pa('M79 10L98 19C96 22 88 23 79 21Z', INK)}${pa('M78 9L92 15.5L79 21Z', '#f2c230')}
      <path d="M18 64C28 56 46 58 56 66C48 78 28 80 18 64Z" fill="#eef3f6"/><path d="M26 68C34 72 44 72 52 68" stroke="#cfdae2" stroke-width="2" fill="none" stroke-linecap="round"/>${eye(75, 13.5, 2.3)}`,
        model({ hex, bird, K, WHITE, paint, ss, box }) {
          const neckBalls = Array.from({ length: 9 }, (_, i) => { const t = i / 8, r = 0.155 - 0.06 * Math.min(1, t * 1.6); return [0.42 + 0.13 * Math.sin(t * 5), 0.08 + 0.88 * t, 0, r, 0.13, r]; }), yel = hex('#f0be2c');
          return bird({
            balls: [[-0.05, -0.16, 0, 0.68, 0.38, 0.4], [0.42, 1.0, 0, 0.18, 0.13, 0.125], [-0.58, -0.08, 0, 0.34, 0.2, 0.22], ...neckBalls], neck: [0.42, 0.2, 0], k: 0.13, fur: [0.06, 0.028], zoom: 0.84, view: [0.02, 0.14], yaw: -0.62,
            beak: { len: 0.32, r: 0.066, wide: 1.05, sharp: 0.42, up: -0.22, c: (t) => (t < 0.5 ? yel : K), e: -12 }, eye: { a: 56, e: 8, r: 0.024 }, lid: hex('#e4e4e0'), stand: { on: 'rock', y: -0.86, z: 0.17, hip: [-0.05, -0.45], r: 0.034, toe: 1.6, c: hex('#26282b') },
            wing: { root: [0.16, 0.0], tip: [-0.98, 0.06], spread: 0.4, flight: [WHITE, hex('#f0f1ef')], edge: hex('#e0e4e6'), covert: WHITE, covertEdge: hex('#e6e9ea') }, tail: { root: [-0.76, -0.04], dir: [-1, 0.05], len: 0.3, width: 0.08, n: 5, c: () => [WHITE] },
            color: (c) => paint(WHITE, [hex('#dfe5e9'), ss(0, -0.8, c.by) * 0.5], [yel, ss(0.95, 1.02, c.t) * ss(48, 36, c.a) * box(c.e, -30, 14, 6)]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['コォ', [[0.2, 0, [0.85, 1, 0.8], reed()]]], ['コホッ', [[0.08, 0.04, [0.8, 0.9], reed()], [0.15, 0, [1.05, 0.9], reed()]]]],
          song: [['コォー コォー', rep(2, [0.16, 0.03, [0.8, 0.85], reed()], [0.36, 0.13, [1.05, 1.15, 0.95], reed()])], ['コホー コッコッ', [[0.45, 0.1, [0.85, 1.15, 0.95], reed()], ...rep(2, [0.09, 0.07, [1.1, 0.95], reed()])]]] }),
      },
      kounotori: {
        name: 'コウノトリ', r: 3,
        note: '声のかわりに、くちばしをカタカタ鳴らす。一度は日本の空から姿を消した。',
        zones: ['plank', 'bank'], at: [560, 446, 20],
        chick: ['#e6e8ea', '#fff'], flap: ['#2b2f33', -6, 2],
        art: ({ pa, INK, el, eye }) => `<path d="M44 68V96M53 68V96M43 97H51M52 97H60" stroke="#c94a3a" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${pa('M22 58L2 70L10 77L34 72Z', INK)}<path d="M16 58C20 42 44 38 60 46C70 52 68 68 54 73C36 80 16 74 16 58Z" fill="#fff" stroke="#cfdae2" stroke-width="1.4"/>
      <path d="M59 54C72 46 62 34 67 22" stroke="#cfdae2" stroke-width="13.5" fill="none" stroke-linecap="round"/><path d="M58 55C71 47 62 34 67 21" stroke="#fff" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="69" cy="17" r="9" fill="#fff"/>
      ${pa('M76 12L104 23L76 23Z', '#2b2f33')}${pa('M36 58C26 60 14 66 6 75C24 80 44 74 54 64Z', INK)}${el(72.5, 15.5, 4.4, 3.8, '#cf3f30')}${eye(72.5, 15.5, 2.2)}`,
        model({ hex, bird, K, WHITE, paint, ss, near }) {
          const neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.16 - 0.06 * Math.min(1, t * 1.6); return [0.36 + 0.12 * Math.sin(t * 2.4), 0.22 + 0.62 * t, 0, r, 0.13, r]; }), red = hex('#c33a2c');
          return bird({
            balls: [[0, 0.06, 0, 0.48, 0.29, 0.28], [0.5, 0.92, 0, 0.17, 0.125, 0.12], [-0.34, 0.03, 0, 0.27, 0.2, 0.2], ...neckBalls], neck: [0.36, 0.26, 0], k: 0.13, fur: [0.06, 0.03], cell: 0.03, zoom: 0.86, view: [0.04, 0.12], yaw: -0.6,
            beak: { len: 0.54, r: 0.072, sharp: 0.75, c: hex('#2b2d30'), e: -6 }, eye: { a: 58, e: 6, r: 0.025, iris: hex('#f1ecd6'), ring: red }, lid: red, stand: { on: 'rock', y: -1.2, hip: [-0.02, -0.12], z: 0.1, x: 0.02, r: 0.021, toe: 1, c: hex('#cf4a3a'), thigh: 0.035, rock: hex('#7d9468') },
            wing: { root: [0.16, 0.1], tip: [-0.84, -0.06], spread: 0.36, flight: [K, hex('#24272b')], edge: hex('#3b4046'), covert: WHITE, covertEdge: hex('#e4e6e6') }, tail: { root: [-0.5, 0.0], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [WHITE] },
            color: (c) => paint(WHITE, [hex('#e2e4e4'), ss(0, -0.8, c.by) * 0.5], [red, ss(0.85, 0.95, c.t) * near((c.a - 45) / 24, (c.e - 2) / 16, 1) * 0.8]),
          });
        },
        voice: ({ rep, raw }) => ({ call: [['カタカタ', rep(5, [0.025, 0.05, [1.5, 0.9], raw()])], ['カタッ', rep(2, [0.025, 0.07, [1.6, 0.9], raw()])]],
          song: [['カタカタカタカタカタ', Array.from({ length: 20 }, (_, i) => [0.025, 0.075 - i * 0.002, [1.4 + i * 0.02, 0.9], raw()])]] }),
      },
      tageri: {
        name: 'タゲリ', r: 1,
        note: 'ぴんと立ったかんむりと、緑に光る翼。「ミュウ」と子ネコのように鳴く。',
        zones: ['bank', 'plank'], at: [500, 446, 13],
        chick: ['#a58a5e', '#fff'], flap: ['#27594a'],
        art: ({ song, INK, pa, el }) => song({ back: '#2f6b55', belly: '#fff', wing: '#27594a', bar: '#8b5fa0', tail: 'short', tailC: INK, leg: '#b5564a',
          under: `<path d="M56 22C48 12 40 6 28 4M54 25C46 18 38 15 30 15" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
          inside: pa('M48 48C60 54 74 54 86 48V66C74 74 58 72 48 62Z', INK) + pa('M42 32C50 14 78 12 84 30C74 28 60 30 46 40Z', INK) + el(66, 44, 14, 7, '#f6f3ea') + '<path d="M62 41L80 45" stroke="#26312f" stroke-width="3"/>' + el(40, 92, 14, 8, '#d9853b'), beakD: 'M80 38L91 41L80 44Z', beak: INK }),
        model({ hex, bird, K, WHITE, V, paint, ss, near, box }) {
          const green = hex('#23604a'), violet = hex('#6f4590'), buff = hex('#f4efe2');
          return bird({
            balls: [[0, -0.06, 0, 0.57, 0.41, 0.4], [0.38, 0.42, 0, 0.29, 0.26, 0.26], [0.26, 0.15, 0, 0.27, 0.28, 0.26], [-0.48, -0.12, 0, 0.35, 0.21, 0.21]], neck: [0.25, 0.12, 0], fur: [0.06, 0.036], zoom: 0.94, view: [0.06, 0.12],
            beak: { len: 0.17, r: 0.036, c: K }, eye: { a: 56, e: 7, r: 0.05 }, lid: hex('#d8d0be'), stand: { on: 'rock', y: -0.92, hip: [0.02, -0.4], z: 0.13, r: 0.024, toe: 1.1, c: hex('#a4483e'), rock: hex('#7d9468') },
            wing: { root: [0.12, 0.0], tip: [-0.98, -0.16], spread: 0.4, flight: [K, hex('#23272a')], edge: hex('#3b4a46'), inner: green, innerEdge: hex('#3f9a78'), covert: [green, hex('#2c6f58')], covertEdge: violet }, tail: { root: [-0.64, -0.12], dir: [-1, -0.14], len: 0.42, width: 0.08, c: () => [WHITE], tip: { c: K, from: 0.62 } },
            extra(m, { hc }) { for (let i = 0; i < 5; i++) { const k = i / 2 - 1; m.feather((t) => ({ p: V.add(hc, [-0.06 - 0.46 * t, 0.2 + 0.1 * t + 0.34 * t * t, k * (0.03 + 0.03 * t)]), n: V.norm([-0.7, 1, k]) }), 0.022, K, { c: green, from: 0.7, both: true }, 1); } },
            color: (c) => paint(WHITE, [hex('#c87a34'), ss(-0.52, -0.66, c.x) * ss(0.1, -0.2, c.by)], [green, c.B], [violet, c.B * near((c.x - 0.02) / 0.22, (c.z - 0.24) / 0.18, 1) * 0.7], [buff, c.H], [K, box(c.t, -0.5, 0.08, 0.08) * ss(0, 0.16, c.x)], [K, c.H * ss(18, 26, c.e)], [K, c.H * ss(30, 18, c.a) * ss(26, 10, c.e)], [hex('#4a4740'), c.H * box(c.a, 50, 125, 8) * box(c.e, -12, -4, 3) * 0.8]),
          });
        },
        voice: ({ soft }) => ({ call: [['ミュウ', [[0.26, 0, [1.7, 2.9, 2.2], soft()]]], ['ミャッ', [[0.12, 0, [1.9, 2.7], soft()]]]],
          song: [['ミュウー ミュウ', [[0.4, 0.1, [1.6, 2.9, 2.1], soft()], [0.26, 0, [1.8, 3.1, 2.4], soft()]]]] }),
      },
      seitakashigi: {
        name: 'セイタカシギ', r: 2,
        note: 'すらりと長いピンク色の足で、浅い水の中を歩いてえさをさがす。',
        zones: ['lake', 'bank'], at: [320, 500, 16.5],
        chick: ['#c0ab88', '#fff'], flap: ['#26312f', -8, -8],
        art: ({ pa, INK, el, eye }) => `<path d="M44 58L42 97M53 58L55 97M42 97H50M55 97H63" stroke="#ee8f9b" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M22 50C26 38 46 36 58 40C68 44 66 56 54 60C40 64 22 62 22 50Z" fill="#fff" stroke="#cfdae2" stroke-width="1.3"/><path d="M57 48C70 42 62 30 68 20" stroke="#cfdae2" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M57 48C70 42 62 30 68 20" stroke="#fff" stroke-width="8.6" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="17" r="8" fill="#fff"/>${pa('M62 17C62 8 72 6 77 12C70 12 68 18 64 24Z', '#5a6066')}<path d="M77 17L104 21" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>${pa('M54 42C40 38 22 46 2 56C22 62 46 62 56 52Z', INK)}${el(72.5, 15.5, 3.4, 3.4, '#d8452f')}${eye(72.5, 15.5, 2.2)}`,
        model({ hex, bird, K, WHITE, paint, ss, box }) {
          const pink = hex('#e8808e'), neckBalls = Array.from({ length: 6 }, (_, i) => { const t = i / 5, r = 0.13 - 0.055 * Math.min(1, t * 1.6); return [0.32 + 0.1 * Math.sin(t * 2.6), 0.28 + 0.42 * t, 0, r, 0.12, r]; });
          return bird({
            balls: [[0, 0.14, 0, 0.42, 0.23, 0.22], [0.42, 0.78, 0, 0.165, 0.135, 0.13], [-0.32, 0.12, 0, 0.25, 0.14, 0.14], ...neckBalls], neck: [0.32, 0.3, 0], k: 0.12, fur: [0.05, 0.03], cell: 0.03, zoom: 0.86, view: [0.02, 0.1], yaw: -0.62,
            beak: { len: 0.46, r: 0.024, sharp: 0.5, c: K, e: -5 }, eye: { a: 58, e: 6, r: 0.032, iris: hex('#c8281c') }, lid: hex('#dcdcd8'), stand: { on: 'rock', y: -1.24, hip: [0, -0.02], z: 0.075, x: 0.03, r: 0.017, toe: 0.9, c: pink, thigh: 0.02, rock: hex('#7d9468') },
            wing: { root: [0.14, 0.16], tip: [-0.95, 0.06], spread: 0.26, flight: [K, hex('#222628')], edge: hex('#33403e'), covert: hex('#1f2628'), covertEdge: hex('#35504a') }, tail: { root: [-0.46, 0.11], dir: [-1, -0.1], len: 0.26, width: 0.06, n: 5, c: () => [WHITE, hex('#d6dadc')] },
            color: (c) => paint(WHITE, [hex('#1f2628'), c.B * (1 - ss(-0.1, 0.1, c.t)) * ss(0.24, 0.1, c.x)], [hex('#4c5257'), c.H * ss(16, 28, c.e) * ss(40, 65, c.a)], [hex('#6b7176'), box(c.t, 0.3, 0.95, 0.1) * ss(120, 150, c.a) * 0.8]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ケッ', [[0.07, 0, [2.4, 2], reed()]]], ['ピューイ', [[0.26, 0, [2.2, 2.1, 3.1]]]]],
          song: [['ケッケッケッケッ', rep(6, [0.07, 0.07, [2.5, 2.1], reed()])]] }),
      },
      manazuru: {
        name: 'マナヅル', r: 3,
        note: '目のまわりが赤いツル。冬になると、鹿児島県の出水などに渡ってくる。',
        zones: ['plank', 'bank', 'lake'], at: [680, 446, 20],
        chick: ['#c79a68', '#f0dcb8'], flap: ['#7d8996', -6, 2],
        art: ({ INK, ART, el, eye }) => ['#c94a3a:#c98a86', `${INK}:#aab6c1`, 'fill="#fff" stroke="#cfdae2" stroke-width="1.4":fill="#7d8996" stroke="#6d7985" stroke-width="1.4"', '#2b2f33:#b4b183'].reduce((s, p) => { const i = p.indexOf(':'); return s.replaceAll(p.slice(0, i), p.slice(i + 1)); }, ART.kounotori())
          + `<path d="M57 60C62 55 66 50 65 43" stroke="#7d8996" stroke-width="7" fill="none" stroke-linecap="round"/>${el(73, 16, 6, 5.4, '#d23f30')}${eye(73, 15.5, 2.3)}`,
        model({ hex, bird, WHITE, V, ss, paint, box, DEG }) {
          const grey = hex('#74818e'), pale = hex('#b3bec8'), red = hex('#cb3426'), neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6, r = 0.15 - 0.075 * Math.min(1, t * 1.8); return [0.34 + 0.17 * Math.sin(t * 1.9), 0.24 + 0.66 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[0, 0.08, 0, 0.46, 0.27, 0.27], [0.55, 0.96, 0, 0.145, 0.105, 0.1], [-0.34, 0.06, 0, 0.26, 0.2, 0.2], ...neckBalls], neck: [0.34, 0.28, 0], k: 0.12, fur: [0.06, 0.028], cell: 0.03, zoom: 0.86, view: [0.02, 0.12], yaw: -0.6,
            beak: { len: 0.4, r: 0.035, sharp: 0.7, c: hex('#a9a878'), e: -6 }, eye: { a: 58, e: 8, r: 0.023, iris: hex('#e8902a') }, lid: red, stand: { on: 'rock', y: -1.22, hip: [-0.02, -0.1], z: 0.09, x: 0.02, r: 0.018, c: hex('#c07f7c'), thigh: 0.03, rock: hex('#7d9468') },
            wing: { root: [0.16, 0.1], tip: [-0.66, 0.02], spread: 0.32, flight: [hex('#cdd6dd'), WHITE], edge: WHITE, covert: pale, covertEdge: hex('#dbe2e8') }, tail: { root: [-0.45, 0.05], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [hex('#4a535c')] },
            extra(m) { for (let i = 0; i < 13; i++) { const k = i / 6 - 1; m.feather((t) => ({ p: [-0.26 - 0.46 * t - 0.05 * Math.abs(k) * t, 0.29 - 0.05 * Math.abs(k) + 0.07 * Math.sin(t * 2.6) - (0.34 + 0.1 * Math.abs(k)) * t * t, k * (0.17 + 0.05 * t)], n: V.norm([-0.5 * t, 1, k * 0.9]) }), 0.05, i % 2 ? pale : hex('#dfe6eb'), { c: WHITE, from: 0.6, both: true }, 0); } },
            trim: (c) => 1 - 0.75 * ss(0.88, 0.98, c.t) * ss(95, 75, c.a),
            color: (c) => paint(WHITE, [grey, 1 - ss(-0.05, 0.12, c.t)], [grey, box(c.t, -0.1, 0.62, 0.06) * ss(95, 65, Math.atan2(c.z, c.x - (0.34 + 0.17 * Math.sin((c.y - 0.24) / 0.66 * 1.9))) / DEG)], [red, ss(0.88, 0.97, c.t) * ss(92, 78, c.a) * ss(48, 36, c.e)]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['グルルッ', [[0.28, 0, [0.7, 0.85], reed({ am: 28 })]]], ['クルー', [[0.34, 0, [0.75, 0.95, 0.8], reed({ am: 22 })]]]],
          song: [['グルルー グルルー', rep(2, [0.5, 0.12, [0.7, 0.98, 0.8], reed({ am: 25 })])]] }),
      },
      aosagibi: {
        name: 'あおさぎび', r: 4,
        note: '日本の昔話に出てくるサギ。夜になると、体が青白く光るという。',
        zones: ['lake', 'bank', 'plank'], at: [360, 580, 21],
        chick: ['#9fdcf2', '#f0fcff'], flap: ['#4aa9e0', -8, 0],
        art: ({ INK, ART }) => `<circle cx="46" cy="52" r="50" fill="#8fe6ff" fill-opacity=".16"/><circle cx="46" cy="52" r="38" fill="#b8f1ff" fill-opacity=".22"/>`
          + ['#93a3b0:#7fd4f2', '#6d7c8a:#4aa9e0', '#f3f5f5:#eafcff', '#e8eced:#c9f4ff', '#e0a83a:#ffe28a', '#8a7a52:#5f8fc0', INK + '" stroke-width="4:#3f86d8" stroke-width="4'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.aosagi())
          + '<g fill="#d9f8ff"><path d="M8 40q-6 -8 0 -16q6 8 0 16ZM88 62q-5 -7 0 -14q5 7 0 14ZM26 30q-4 -6 0 -11q4 5 0 11Z" fill="#6fd0ff" fill-opacity=".85"/></g>',
        model: ({ build, hex }) => build.aosagi({ grey: hex('#74ccf0'), pale: hex('#effdff'), slate: hex('#4aa6e2'), dark: hex('#2f7fd6'), flight: [hex('#3f97dc'), hex('#55abea')], edge: hex('#c4f3ff'), covertEdge: hex('#d6f8ff'), bill: hex('#ffe08a'), leg: hex('#5f94c8') }),
        voice: ({ soft, rep }) => ({ call: [['ヒュウ', [[0.34, 0, [1.1, 1.7, 1.3], { fm: [8, 0.03] }]]], ['ポゥ', [[0.22, 0, [0.8, 0.95], soft()]]]],
          song: [['ヒュウゥ ポゥポゥ', [[0.6, 0.08, [1, 1.8, 1.2], { fm: [7, 0.04] }], ...rep(2, [0.18, 0.1, [0.8, 0.95], soft()])]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
