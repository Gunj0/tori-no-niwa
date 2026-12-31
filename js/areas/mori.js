/* もりのしま：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'もりのしま', base: 6000,
    eggs: [
      { id: 'shida', name: 'シダのもりのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#b9cf8e', spot: '#4f7d49' },
      { id: 'ooki', name: 'おおきなつばさのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#4a3a33', spot: '#d9c65a' },
    ],
    feeder: { at: [56, 94], roof: ['#4f7d49', '#93b86a'], food: ({ berry }) => berry('#e08a2c') },
    ground: ['moriB', 'moriF', 'hama'], water: ['irie'],
    zones: ({ between }) => ({
      edaUp: (r) => [between(r, 95, 320), 214],
      edaLow: (r) => [between(r, 95, 290), 338],
      misaki: (r) => [between(r, 640, 735), 302],
      moriB: (r) => [between(r, 90, 450), between(r, 474, 488)],
      hama: (r) => [between(r, 560, 730), between(r, 458, 474)],
      irie: (r) => [between(r, 430, 590), between(r, 400, 410)],
      moriF: (r) => [between(r, 80, 480), between(r, 568, 588)],
    }),
    /* 雪をのせた山と入り江、シダの木の森。夜はツチボタルがともる */
    scene: ({ wrap, cloud, leaf, tuft }) => {
      const frond = (x, y, dx, dy, c) => `<path class="${c}" d="M${x} ${y}Q${x + dx * 0.5} ${y + dy - 26} ${x + dx} ${y + dy + 14}Q${x + dx * 0.55} ${y + dy + 4} ${x} ${y}Z"/>`;
      const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="bark" d="M-7 0C-4 -40 -4 -80 -3 -120H5C5 -80 6 -40 9 0Z"/>${[[-74, 4], [74, 4], [-60, -22], [60, -22], [-32, -38], [34, -38], [-46, 26], [48, 26]].map(([a, b], i) => frond(1, -118, a, b, i % 2 ? c : 'l2')).join('')}</g>`;
      const fern = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-44, -8], [44, -8], [-30, -32], [32, -32], [2, -44]].map(([a, b], i) => frond(0, 0, a, b, i % 2 ? 'l1' : 'l2')).join('')}</g>`;
      const flower = (x, y, r = 9) => `<g stroke="#e0383a" stroke-width="2.6" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI * (1 + i / 6); return `<path d="M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>`;
      return wrap(`<circle class="sun" cx="560" cy="96" r="34"/>${cloud(380, 60, 0.8)}${cloud(640, 150, 0.6)}
    <path class="rock2" d="M300 330L420 196L476 250L560 160L640 246L700 206L800 300V340H300Z"/><path class="snow1" d="M420 196L372 250L402 240L424 262L448 240L468 244ZM560 160L506 218L536 210L560 236L588 208L616 222ZM700 206L664 230L690 230L708 246L730 236Z"/>
    <path class="hill1" d="M0 260C120 230 260 260 360 300C480 316 640 300 800 292V400H0Z"/><path class="sea1" d="M300 336H800V480H300Z"/><path class="hill2" d="M330 338C390 318 460 320 520 338ZM0 250C130 240 250 280 340 350C380 384 380 420 360 470H0Z"/><path class="foam" d="M420 352h50M560 346h60M480 378h44M610 392h40"/>
    ${[[40, 270, 46], [130, 280, 44], [220, 310, 42], [290, 356, 38]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l1' : 'l2')).join('')}${tree(395, 452, 1.05, 'l1')}${tree(300, 440, 0.8, 'l1')}
    <path class="rock2" d="M604 440C614 390 612 340 630 304C690 292 750 292 800 286V460H604Z"/><path class="crack" d="M664 324L654 372L668 410M730 318L738 370L728 416"/><path class="hill2" d="M618 312C680 288 750 290 800 280V312C770 322 740 308 712 318C680 308 648 324 618 312Z"/>${tuft(640, 300)}${tuft(778, 290)}
    <path class="sandy" d="M430 470C470 436 560 430 640 432L800 424V540H430Z"/><path class="wet" d="M440 462C480 436 560 428 640 430L700 428C640 440 540 440 480 470Z"/>
    <path class="ground" d="M0 456C120 440 300 446 430 458C520 468 560 490 640 500C700 506 760 500 800 496V600H0Z"/>
    <g class="bark"><path d="M0 0H56C50 160 54 320 84 470C90 494 104 506 124 512H0Z"/><path d="M36 224C130 214 240 210 340 212C347 212 347 222 340 223C240 224 140 232 36 256Z"/><path d="M44 346C130 336 220 334 306 336C313 336 313 346 306 347C220 348 140 356 50 374Z"/></g><path class="crack" d="M20 30C16 160 22 300 44 450M40 90C36 200 42 300 60 400"/><path class="hill2" d="M80 216C130 210 190 208 230 210C200 220 170 214 140 220C120 224 96 226 80 216Z"/>
    ${leaf(14, 8, 84, 'l1')}${leaf(110, -2, 58, 'l2')}${leaf(66, 62, 38, 'l1')}${leaf(196, 6, 40, 'l1')}${leaf(344, 212, 17, 'l1')}${leaf(330, 200, 12, 'l2')}${leaf(310, 336, 15, 'l2')}${[[30, 66], [96, 44], [150, 26], [212, 36], [66, 92], [338, 200], [120, 8]].map(([x, y]) => flower(x, y, 10)).join('')}
    ${fern(40, 540, 1.2)}${fern(250, 470, 0.7)}${fern(420, 480, 0.8)}${fern(560, 540, 0.8)}${fern(770, 540, 1.1)}${[[150, 548], [340, 552], [470, 560], [660, 540]].map(([x, y]) => tuft(x, y)).join('')}
    <path d="M180 560q-4 -32 12 -36q14 -2 12 10q-3 8 -10 4M700 566q4 -34 -12 -38q-14 0 -12 11q4 7 10 3" fill="none" class="stem"/>
    <g style="--sun:#a8f4ff">${[[110, 130], [190, 170], [270, 140], [80, 300], [230, 300], [150, 420], [320, 400], [440, 520], [690, 360]].map(([x, y]) => `<circle class="glow" style="fill:#a8f4ff" cx="${x}" cy="${y}" r="12"/><circle class="glow" style="fill:#d8fbff" cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`);
    },
    track: { bpm: 84, grid: 6, key: 64, lead: 'flute',
      A: ['14151645', '5--8-- 9-8-6- 5--3-- 5----- 6--8-- a-9-8- 6--4-- 5-----'],
      A2: ['14151451', '5--8-- 9-8-6- 5--3-- 5----- 6-8-a- 9-8-6- 7--9-- 8-----'],
      B: ['64156455', 'a--8-- 6--8-- a-9-8- 9----- a--b-- a-8-6- 5-6-8- 9-----'] },
    yard: {
      water: ['irie', 400, 385, 605, 422],
      items: {
        msShida: { name: '銀のシダ', note: '葉のうらが、月の色', at: [250, 520, 18], art: ({ P }) => ['0 0 160 100', [[-70, -30], [70, -30], [-52, -62], [52, -62], [-22, -80], [24, -80]].map(([a, b], i) => P.pa(`M80 98Q${80 + a * 0.5} ${98 + b - 24} ${80 + a} ${98 + b + 16}Q${80 + a * 0.55} ${98 + b + 12} 80 98Z`, i % 2 ? '#dfe9e2' : '#5f9464') + P.line(`M80 98Q${80 + a * 0.5} ${98 + b - 6} ${80 + a * 0.9} ${98 + b + 14}`, i % 2 ? '#a9c4b2' : '#8fbf86', 2)).join('')] },
        msKoru: { name: 'シダのうずまき', note: 'これからひらく、新しい葉', at: [420, 516, 11], art: ({ P }) => ['0 0 90 110', [[22, 34, 1], [48, 20, -1], [70, 46, 1]].map(([x, y, d], i) => P.line(`M${45 + (x - 45) * 0.3} 110Q${x - d * 8} ${y + 40} ${x - d * 9} ${y + 4}C${x - d * 9} ${y - 14} ${x + d * 15} ${y - 14} ${x + d * 13} ${y + 3}C${x + d * 11} ${y + 14} ${x - d * 3} ${y + 10} ${x} ${y + 1}`, ['#5f9a4c', '#7fb55c', '#4f8747'][i], 6)).join('')] },
        msHana: { name: '赤い糸の花', note: '夏にさく、みつのたっぷりな花', at: [130, 520, 20], art: ({ P }) => P.tree('#4a7a52', '#6a9a66', (x, y) => [-60, -30, 0, 30, 60].map((a) => P.line(`M${x} ${y + 5}L${(x + 11 * Math.sin(a / 57.3)).toFixed(1)} ${(y + 5 - 13 * Math.cos(a / 57.3)).toFixed(1)}`, '#e0383a', 2.8)).join('')) },
        msKuchiki: { name: 'こけの丸太', note: '虫たちの、しずかなすみか', at: [140, 600, 19], art: ({ P }) => P.log('#6f5a42', '#54432f', '#a08660', P.pa('M30 13H146C132 26 112 17 94 22C72 27 48 22 30 13Z', '#7da552')) },
        msRyuboku: { name: '流木', note: '波がみがいた、白い枝', at: [650, 490, 16], art: ({ P }) => ['0 0 150 60', P.line('M10 52C44 40 90 48 140 38', '#cbb89a', 14) + P.line('M60 44C64 28 74 18 92 10M100 42C108 32 118 28 130 24', '#cbb89a', 8) + P.line('M22 49C54 42 90 48 128 39', '#a8947a', 2.4)] },
        msAna: { name: '森の巣あな', note: 'ふかふかの土の、玄関', at: [360, 602, 16], art: ({ P }) => P.mound('#7a9a56', '#5f7d44', '#33271c', P.line('M28 30l-4 -12M34 26l3 -13M108 24l-3 -12M116 30l6 -11', '#a5c37a', 4)) },
      },
      scenes: {
        msOugi: { name: 'ひらく扇', items: ['msShida'], time: ['hiru'], hint: '昼、銀色の葉のまわりで、小さな扇が、ぱっ。', text: 'ニュージーランドオウギビタキは、尾を扇のようにひらいて、くるくる飛ぶ。人のあとをついてくるのは、とび出す虫がおめあて。', cast: { ougi: [[210, 484, 'wing'], [300, 484, 'peer', 1], [210, 484, 'wing']] }, fx: [] },
        msMane: { name: 'ものまね歌手', items: ['msHana'], time: ['asa'], hint: '朝、赤い糸の花のそばで、白いえりかざりの歌手がリハーサル。', text: 'エリマキミツスイは、鈴のような声と、せきばらいのような声をまぜて歌う。ほかの鳥や、人の声をまねることもある。', cast: { erimaki: [[210, 338, 'sing'], [120, 338, 'peck', 1], [210, 338, 'sing']] }, fx: [['note', 210, 260]] },
        msDorobou: { name: 'なくなったおべんとう', items: ['msKuchiki'], time: ['hiru'], hint: '昼、丸太のうしろから、茶色い足がそろり、そろり。', text: 'ニュージーランドクイナは、気になるものを何でもくわえてにげる。飛べないけれど、にげ足ははやい。', cast: { weka: [[250, 588, 'peer', 1], [70, 588, 'peck'], [290, 588, 'peer', 1]] }, fx: [] },
        msTane: { name: '森をうえる鳥', items: ['msHana'], time: ['yu'], hint: '夕方、枝の上に、白いエプロンの大きな影。おなかがいっぱいらしい。', text: 'ニュージーランドバトは、大きな木の実をまるごとのみこんで、種を遠くへはこぶ。この森の木は、この鳥がうえたのかもしれない。', cast: { nzbato: [[240, 214, 'peck'], [240, 214, 'peer', 1], [150, 214, 'sleep']] }, fx: [['leaf', 200, 200]] },
        msTadaima: { name: 'ただいまの行列', items: ['msRyuboku'], time: ['yoru'], hint: '夜、流木のある浜に、海から青くて小さなお客さん。', text: 'コガタペンギンは、昼は海で魚をとり、暗くなってから浜へもどる。背の高さは30センチほど。', cast: { kogata: [[520, 406, 'splash'], [585, 466, 'peer'], [715, 466, 'peer', 1]] }, fx: [['drop', 520, 390]] },
        msKunkun: { name: 'くんくん', items: ['msKuchiki'], time: ['yoru'], hint: '夜、丸太のそばの落ち葉に、長いくちばしがさくっ。', text: 'キーウィの鼻のあなは、くちばしの先にある。暗い森で、土の中のミミズをにおいでさがす。', cast: { kiwi: [[240, 588, 'peck'], [310, 588, 'peck'], [240, 588, 'peer', 1]] }, fx: [] },
        msItazura: { name: 'いたずらの天才', items: ['msRyuboku'], time: ['hiru'], hint: '昼、流木の上で、かぎのようなくちばしが、なにかをたくらんでいる。', text: 'ミヤマオウムは、とてもかしこくて、遊ぶのが大すき。雪の上ですべったり、車のゴムを引っぱったりする。', cast: { kea: [[600, 466, 'peck'], [725, 466, 'peck', 1], [600, 466, 'wing']] }, fx: [] },
        msTaiko: { name: '夜の太鼓', items: ['msAna'], time: ['yoru'], hint: '夜、森のあなのそばから、「ボーン…」とひくい音。', text: 'フクロウオウムのオスは、地面のくぼみで胸をふくらませ、太鼓のような声を出す。何キロも先までとどく。', cast: { kakapo: [[270, 588, 'sing'], [270, 588, 'sing'], [270, 588, 'peer']] }, fx: [['note', 270, 480]] },
        msGochisou: { name: '草のいちばんおいしいところ', items: ['msKoru'], time: ['asa'], hint: '朝、うずまきの葉のそばで、赤い大きなくちばしが草をぬいている。', text: 'タカヘは、草を足でつかんで、根もとのやわらかいところだけを食べる。ほろんだと思われていたが、1948年にまた見つかった。', cast: { takahe: [[340, 484, 'peck'], [500, 486, 'peck', 1], [340, 484, 'peer']] }, fx: [] },
        msYoasobi: { name: '飛べないなかまの夜', items: ['msShida', 'msKuchiki'], time: ['yoru'], hint: '夜、銀の葉とこけの丸太。飛べない鳥がふたり、ばったり。', text: 'この島には、もともと地面をかける けものがいなかった。キーウィもフクロウオウムも、歩いてくらすうちに飛ばなくなった。', cast: { kiwi: [[240, 588, 'peer'], [240, 588, 'peck']], kakapo: [[420, 588, 'peer', 1], [420, 588, 'peck', 1]] }, fx: [['star', 330, 500]] },
        msPouakai: { name: '山からの影', items: ['msHana', 'msKoru', 'msAna'], time: ['yu'], hint: '夕方、赤い花とうずまきと巣あな。雪の山から、大きな影がおりてくる。', text: 'ポウアカイが、岬にとまった。マオリの人びとが語りついだ大きな鳥。この島には、むかし、世界一大きなワシがほんとうにいた。', cast: { pouakai: [[690, 302, 'wing', 1], [690, 302, 'glow', 1]], weka: [[270, 588, 'peer'], [270, 588, 'still']] }, fx: [['star', 680, 220]] },
      },
    },
    birds: {
      ougi: {
        name: 'ニュージーランドオウギビタキ', r: 0,
        note: '長い尾を扇のように広げる小鳥。くるくる向きをかえて飛びながら、小さな虫をつかまえる。',
        zones: ['edaUp', 'edaLow', 'moriB'], at: [280, 338, 12],
        chick: ['#8f7a66', '#e6cfae'], flap: ['#5d4c40'],
        art: ({ song, pa, el }) => song({ back: '#7a6350', belly: '#eab87c', wing: '#54453a', bar: '#d9c4a6', tail: 'none', leg: '#3d3835',
          under: [[-30, 46, 0], [-34, 60, 1], [-34, 75, 0], [-30, 90, 1], [-20, 103, 0]].map(([x, y, k]) => `<path d="M32 70L${x} ${y}" stroke="${k ? '#4a3d34' : '#fbf8f0'}" stroke-width="9" stroke-linecap="round"/>`).join('') + '<path d="M32 70L-34 67M32 70L-33 83M32 70L-26 97M32 70L-33 53" stroke="#cfc4b2" stroke-width="1.4"/>',
          inside: pa('M36 8H88V40C74 46 56 46 44 38Z', '#4d4540') + pa('M60 46C68 50 78 50 88 45V52C78 57 66 56 60 52Z', '#fff') + pa('M58 57C68 60 78 59 88 55V59C78 64 66 64 58 61Z', '#3a332f') + '<path d="M62 29Q70 26 78 29" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>', beakD: 'M79 37L90 41L79 44Z', beak: '#2b2928' }),
        model({ hex, song, V, paint, ss, box, WHITE, K, near }) {
          const brown = hex('#6f5846'), buff = hex('#e0a868'), dark = hex('#38302c');
          return song({
            zoom: 0.92, view: [0.2, 0.0], beak: { len: 0.12, r: 0.042, c: K }, eye: { r: 0.056 }, stand: { c: hex('#35302e'), r: 0.018 }, lid: hex('#5a4f48'),
            wing: { flight: [hex('#463930'), hex('#53443a')], edge: hex('#9a836c'), covert: brown, covertEdge: hex('#a08a72'), bar: 1, barColor: hex('#e3d6c0') },
            tail: { len: 0.04, width: 0.02, c: () => [dark] },
            extra(m) { for (let i = 0; i < 11; i++) { const k = i / 5 - 1, a = k * 0.95; m.feather((t) => ({ p: [-0.58 - 0.95 * t * Math.cos(a), -0.16 + 0.24 * t * Math.cos(a) - 0.004 * i, 0.03 * k + 0.95 * t * Math.sin(a)], n: V.norm([0.25, 1, 0]) }), 0.09, Math.abs(i - 5) < 2 ? dark : WHITE, { c: Math.abs(i - 5) < 2 ? hex('#4a403a') : hex('#d8cfc0'), from: 0.7, both: true }, -1); } }, // 扇のようにひらく尾
            color: (c) => paint(buff, [brown, c.B], [hex('#474039'), ss(0.0, 0.25, c.t)], [WHITE, ss(-0.35, -0.2, c.t) * ss(96, 80, c.a) * ss(-12, -20, c.e)], [dark, box(c.t, -0.62, -0.4, 0.07) * ss(100, 80, c.a)], [WHITE, c.H * box(c.a, 28, 82, 6) * box(c.e, 21, 28, 3)]),
          });
        },
        voice: ({ rep }) => ({ call: [['チッ', [[0.05, 0, [5.2, 6]]]], ['チチッ', rep(2, [0.045, 0.06, [5.4, 6.2]])]],
          song: [['チッチチ チュイチュイ', [...rep(3, [0.045, 0.06, [5.2, 6]]), ...rep(4, [0.09, 0.04, [4, 5.6, 4.4]])]]] }),
      },
      erimaki: {
        name: 'エリマキミツスイ', r: 0,
        note: 'のどの白いふさ羽が、えりかざりのよう。花のみつが好きで、ほかの鳥の声をまねるのも上手。',
        zones: ['edaUp', 'edaLow'], at: [180, 214, 14],
        chick: ['#4f5557', '#8a8f8d'], flap: ['#22343a'],
        art: ({ song, pa, el }) => song({ back: '#1f4a4c', belly: '#3c3a44', wing: '#23323c', bar: '#4a8f9a', tail: 'mid', tailC: '#1d3f4c', leg: '#3a3836',
          inside: pa('M30 40C40 34 54 40 66 54L48 74L22 70Z', '#5b4a44') + pa('M38 8H88V48C72 54 54 48 44 36Z', '#1c4a48') + '<path d="M44 40l8 8M50 36l9 9M41 47l7 7M56 34l8 9" stroke="#d3dedc" stroke-width="1.6" stroke-linecap="round"/>',
          beakD: 'M78 34C90 34 98 38 102 45C94 43 86 44 78 45Z', beak: '#26282b', over: el(76, 53, 5.4, 5.8, '#ffffff') + el(83, 54, 4.6, 5.2, '#f1f4f3') + '<path d="M50 63C46 67 41 69 36 70" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' }),
        model({ hex, song, V, onSurface, KIND, paint, ss, box, WHITE, K, near }) {
          const teal = hex('#164a4c'), brown = hex('#4d3d38'), blue = hex('#1b4f66');
          return song({
            beak: { len: 0.3, r: 0.055, curve: 0.08, sharp: 0.62, c: K }, eye: { iris: hex('#4a2416') }, stand: { c: hex('#353332'), r: 0.026, toe: 1.2 }, lid: hex('#2c4a4a'),
            wing: { flight: [hex('#1c2c36'), hex('#22363f')], edge: hex('#3f8a98'), covert: [hex('#234a55'), hex('#3d3a44')], covertEdge: hex('#3b7f8c'), bar: 1, barColor: WHITE }, tail: { len: 0.8, width: 0.07, c: () => [hex('#173743'), hex('#256074')] },
            extra(m, { f, hc }) { // のどの白いふさ羽。左右にひとつずつ
              for (const s of [-1, 1]) {
                const o = onSurface(f, V.add(hc, [0.22, -0.32, s * 0.075]), 0.02);
                m.grid(18, 14, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], r = 1 + 0.07 * Math.sin(a * 5 + d[1] * 6); return { p: V.add(o, [d[0] * 0.06 * r, d[1] * 0.085 * r, d[2] * 0.062 * r]), n: d, c: V.mix(WHITE, hex('#dfe4e3'), ss(0.2, -0.9, d[1])), uv: [u, t], kind: KIND.ring, bone: 1 }; });
              }
            },
            color: (c) => { const lace = ss(0.35, 0.8, Math.sin(c.z * 44 + c.x * 10) * Math.sin(c.y * 17 + c.x * 15 + 1)); return paint(hex('#33323d'), [brown, c.B], [hex('#1c5a60'), ss(0.3, 0.9, Math.sin(c.x * 9 + c.y * 7)) * 0.55 * (1 - c.B * 0.6)], [teal, ss(-0.45, -0.05, c.t)], [hex('#1f6a5e'), c.H * ss(0.2, 0.9, Math.sin(c.a * 0.09 + c.e * 0.05)) * 0.5], [hex('#d6e0de'), box(c.t, -0.42, 0.1, 0.12) * ss(74, 100, c.a) * lace * 0.9]); },
          });
        },
        voice: ({ raw, rep, soft }) => ({ call: [['コロン', [[0.09, 0.03, [1.9, 1.85], soft()], [0.16, 0, [2.6, 2.5], soft()]]], ['ケッ', [[0.07, 0, [1.2, 0.8], raw({ am: 60 })]]]],
          song: [['ティンコロン ケッケッ カァ', [[0.16, 0.05, [2.8, 2.75], soft()], [0.14, 0.05, [2.1, 2.05], soft()], [0.26, 0.09, [3.1, 3.05], soft()], ...rep(2, [0.06, 0.07, [1.2, 0.8], raw({ am: 60 })]), [0.3, 0, [1.6, 1.5], soft({ fm: [14, 0.1] })]]]] }),
      },
      weka: {
        name: 'ニュージーランドクイナ', r: 0,
        note: 'マオリ語の名前は「ウェカ」。飛べないけれど走るのが速く、気になるものを持っていってしまう。',
        zones: ['moriB', 'moriF', 'hama'], at: [380, 484, 14], runs: true, // 飛べない鳥
        chick: ['#4d403a', '#6f5f56'], flap: ['#7a5230', -4, 6],
        art: ({ song, pa }) => song({ back: '#9a6a3e', belly: '#a5907e', wing: '#855629', tail: 'mid', tailC: '#6f4826', leg: '#b8604a',
          inside: pa('M58 33C68 31 80 34 88 40V56C76 58 64 54 56 46Z', '#a9a39d') + '<path d="M56 37C64 34 74 36 82 40" stroke="#6f4a2a" stroke-width="3.6" fill="none"/><path d="M34 52l7 4M30 60l7 4M44 42l7 4M50 30l6 5M52 70l6 4M60 78l6 3M48 82l6 3M64 68l6 3" stroke="#4d3018" stroke-width="2.8" stroke-linecap="round"/>',
          over: '<path d="M50 59l-7 5M43 62l-7 5M52 65l-7 4M36 66l-6 4" stroke="#4d3018" stroke-width="2.6" stroke-linecap="round"/>', beakD: 'M78 35C88 36 96 40 100 45C92 46 85 46 78 46Z', beak: '#c08478' }),
        model({ hex, bird, paint, ss, box }) {
          const rust = hex('#935f32'), dark = hex('#452b18'), grey = hex('#a39a92');
          return bird({
            balls: [[-0.02, -0.08, 0, 0.6, 0.45, 0.42], [0.45, 0.4, 0, 0.26, 0.23, 0.22], [0.32, 0.14, 0, 0.27, 0.3, 0.26], [-0.5, -0.06, 0, 0.36, 0.26, 0.26]], neck: [0.3, 0.12, 0], fur: [0.075, 0.04], zoom: 0.94, view: [0.06, 0.06], lid: hex('#8a7a6c'),
            beak: { len: 0.3, r: 0.066, sharp: 0.55, hook: 0.02, c: (t) => (t > 0.6 ? hex('#a9a09a') : hex('#b86a5c')) }, eye: { a: 56, e: 9, r: 0.042, iris: hex('#a8321e') }, stand: { on: 'rock', y: -0.92, hip: [0.02, -0.42], z: 0.15, r: 0.038, toe: 1.45, c: hex('#b45a44'), thigh: 0.03, rock: hex('#6f8a58') },
            wing: { root: [0.1, 0.0], tip: [-0.66, -0.12], spread: 0.36, flight: [dark, hex('#5a3a22')], edge: rust, covert: [hex('#7d4f28'), dark], covertEdge: hex('#b07c48') }, tail: { root: [-0.64, 0.0], dir: [-1, -0.05], len: 0.44, width: 0.075, n: 5, c: () => [dark, rust] },
            color: (c) => { const s = ss(0.15, 0.6, Math.sin(c.z * 26 + c.x * 3) * Math.sin(c.x * 17 + c.y * 15)); return paint(grey, [rust, Math.max(c.B, ss(-0.5, -0.1, c.t) * ss(60, 90, c.a))], [rust, box(c.t, -0.75, -0.25, 0.12)], [dark, s * 0.75 * Math.max(c.B, 0.35) * (1 - c.H * 0.4)], [grey, c.H * ss(4, -6, c.e)], [hex('#c2bab2'), c.H * box(c.a, 24, 90, 8) * box(c.e, 18, 26, 4)], [rust, c.H * box(c.a, 22, 110, 8) * box(c.e, -2, 9, 3) * 0.9], [rust, c.H * ss(28, 38, c.e)]); },
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['クイッ', [[0.16, 0, [1.4, 2.2], soft()]]], ['ボッ', [[0.09, 0, [0.5, 0.4], reed()]]]],
          song: [['クーイー クーイー', rep(3, [0.42, 0.12, [1.3, 1.6, 2.5], reed({ v: 0.6 })])]] }),
      },
      nzbato: {
        name: 'ニュージーランドバト', r: 1,
        note: '緑の胸と、まっ白なおなかの大きなハト。大きな木の実をまるのみして、森に種をまく。',
        zones: ['edaUp', 'edaLow'], at: [120, 338, 16],
        chick: ['#a39a94', '#e3ddd6'], flap: ['#6a5a6c'],
        art: ({ song, pa, el }) => song({ back: '#7d6272', belly: '#fdfcf7', wing: '#6d5664', bar: '#93a58f', tail: 'mid', tailC: '#3f4a48', leg: '#c8404a',
          inside: pa('M36 8H88V60C76 66 60 62 50 50C42 40 36 28 36 8Z', '#3f8f70') + pa('M50 36C58 44 66 52 88 54V44C74 44 62 40 56 32Z', '#6fae8a') + pa('M34 34C40 42 46 52 54 58L44 62C38 54 34 46 34 34Z', '#8a5a72'), beakD: 'M79 38L91 42.5L79 45Z', beak: '#dd4a3a', over: '<circle cx="69" cy="37" r="5" fill="#d8323a"/>' }),
        model({ hex, bird, paint, ss, box, WHITE }) {
          const green = hex('#2c7d5e'), plum = hex('#6f4d61'), bronze = hex('#8a6a5c');
          return bird({
            balls: [[0, -0.08, 0, 0.64, 0.5, 0.48], [0.42, 0.54, 0, 0.24, 0.22, 0.22], [0.29, 0.22, 0, 0.28, 0.33, 0.28], [-0.52, -0.16, 0, 0.38, 0.24, 0.24]], neck: [0.28, 0.18, 0], fur: [0.055, 0.032], zoom: 0.92, view: [0.12, 0.08], lid: hex('#4f8f78'),
            beak: { len: 0.16, r: 0.042, hook: 0.02, c: (t) => (t > 0.75 ? hex('#eda23c') : hex('#cf3a2c')) }, eye: { a: 60, e: 8, r: 0.043, iris: hex('#b8242a') }, stand: { c: hex('#b83440'), r: 0.03, hip: [0, -0.46] },
            wing: { root: [0.12, 0.02], tip: [-1.0, -0.16], spread: 0.45, flight: [hex('#3f4e4c'), hex('#4a5a58')], edge: hex('#7d9088'), covert: [plum, hex('#7d5c60')], covertEdge: hex('#7f8f7c') }, tail: { root: [-0.68, -0.16], dir: [-1, -0.18], len: 0.62, width: 0.085, c: () => [hex('#2f3a38'), hex('#4a5a55')], tip: { c: hex('#8a9490'), from: 0.88 } },
            color: (c) => { const g = ss(0.1, 0.9, Math.sin(c.a * 0.05 + c.y * 6)); return paint(WHITE, [plum, c.B], [hex('#7f8f86'), c.B * ss(-0.3, -0.6, c.x)], [green, ss(-0.72, -0.6, c.t - 0.12 * c.z)], [plum, ss(-0.5, -0.2, c.t) * ss(96, 130, c.a)], [hex('#4aa588'), ss(-0.6, -0.1, c.t) * ss(110, 70, c.a) * g * 0.6], [bronze, box(c.t, 0.1, 0.55, 0.1) * g * 0.4]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['ウー', [[0.24, 0, [0.44, 0.4], soft()]]], ['バサッ', rep(3, [0.05, 0.05, [0.6, 0.45], soft({ am: 60 })])]],
          song: [['ウー クゥー', [[0.42, 0.14, [0.4, 0.47, 0.4], soft()], [0.7, 0, [0.43, 0.5, 0.42, 0.38], soft()]]]] }),
      },
      kogata: {
        name: 'コガタペンギン', r: 1,
        note: '世界でいちばん小さなペンギン。青い背中が目じるし。夜になると、海から浜べの巣へ帰ってくる。',
        zones: ['irie', 'hama', 'moriF'], at: [600, 466, 10], runs: true,
        chick: ['#8f8078', '#d9d0c8'], flap: ['#4a6f96', -4, 6],
        art: (k) => k.penguin({ back: '#4a74a0', flip: '#3f6690', foot: '#e6c4c2', beak: '#3a4450', edge: '#dfe8f0', inside: k.pa('M73 27C75 35 77 42 78 50L54 56C52 48 54 40 60 34C64 30 69 28 73 27Z', '#fdfcf8') + k.pa('M58 26C64 29 70 30 74.4 30L75 33C68 34 60 33 55 29Z', '#9fb2c4'), over: '<circle cx="65" cy="23" r="4.6" fill="#cfdbe4"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss }) => penguin({
          zoom: 0.96, eye: { iris: hex('#a9bcc8'), r: 0.046 }, beak: { len: 0.2, r: 0.052, hook: 0.03, c: hex('#2f3843') }, stand: { c: hex('#dcb8b4'), rock: hex('#dfc894') }, flip: { dark: hex('#34597f') }, tail: { len: 0.2, c: () => [hex('#3a5f86')] }, lid: hex('#7f99b0'),
          color: (c, front) => { const s = ss(0.2, 0.9, Math.sin(c.z * 40 + c.x * 12) * Math.sin(c.y * 34)); return paint(hex('#3f6a96'), [hex('#7fa3c4'), s * 0.35], [WHITE, front * Math.max(ss(0.05, -0.15, c.t), ss(-2, -10, c.e))], [hex('#a9b9c6'), c.H * ss(12, 2, c.e) * ss(-12, -4, c.e) * ss(110, 95, c.a) * 0.8]); },
        }),
        voice: ({ raw, soft, rep }) => ({ call: [['クァッ', [[0.12, 0, [0.9, 1.3, 0.8], raw({ am: 44 })]]], ['ムー', [[0.26, 0, [0.7, 0.85, 0.6], soft()]]]],
          song: [['グルル ワァー', rep(2, [0.34, 0.04, [0.6, 0.72], raw({ am: 24 })], [0.34, 0.12, [0.9, 1.4, 0.9], raw({ am: 40 })])]] }),
      },
      kiwi: {
        name: 'キーウィ', r: 2,
        note: 'つばさも尾もほとんど見えない、毛むくじゃらの鳥。夜の森を歩き、長いくちばしの先の鼻でミミズをさがす。',
        zones: ['moriF', 'moriB'], at: [280, 584, 15], runs: true,
        chick: ['#6d5644', '#8f7660'], flap: ['#6d5240', -4, 14],
        art: ({ el, pa, eye }) => `<path d="M34 76L30 92M52 76L54 92M24 96.5H40M47 96.5H63" stroke="#a08f86" stroke-width="5.4" stroke-linecap="round" fill="none"/>
      ${pa('M80 46C92 52 104 63 113 77C101 70 89 62 77 57Z', '#e6cfc0')}${pa('M4 62C2 40 20 26 42 28C54 29 60 34 68 34C80 34 87 42 86 50C84 59 76 61 69 62C66 78 50 88 34 87C16 86 5 76 4 62Z', '#7a5c46')}
      <path d="M12 56C16 44 26 36 38 35M10 68C14 56 26 46 42 45M18 77C22 66 34 57 50 56M30 83C34 74 44 67 58 66M58 40C62 38 68 38 72 40" stroke="#5c4332" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M16 62C20 52 30 44 42 41M22 72C28 62 38 54 52 52M42 82C46 76 52 72 60 70" stroke="#a3836a" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M80 55l9 8M77 57l6 9M82 49l10 4" stroke="#5c4332" stroke-width="1.2" stroke-linecap="round"/>${eye(75, 45, 2.7)}`,
        model({ hex, bird, paint, ss }) {
          const brown = hex('#6a4e3b'), dark = hex('#3d2b20'), pale = hex('#a08570');
          return bird({
            balls: [[-0.1, -0.04, 0, 0.62, 0.5, 0.48], [0.56, 0.24, 0, 0.23, 0.195, 0.185], [0.36, 0.14, 0, 0.26, 0.27, 0.25], [-0.5, -0.1, 0, 0.36, 0.36, 0.36]], neck: [0.34, 0.08, 0], k: 0.22, fur: [0.17, 0.05], zoom: 0.9, view: [-0.12, 0.08], yaw: -0.7, lid: hex('#6f5846'),
            beak: { len: 0.66, r: 0.052, sharp: 0.45, up: -0.42, curve: 0.05, e: -14, c: (t) => (t < 0.1 ? hex('#c9a896') : hex('#e3cbb8')) }, eye: { a: 58, e: 12, r: 0.03 }, stand: { on: 'rock', y: -0.92, hip: [-0.02, -0.4], z: 0.18, x: 0.04, r: 0.052, toe: 1.6, thigh: 0.05, c: hex('#97877e'), rock: hex('#6f8a58') },
            color: (c) => { const w = Math.atan2(c.p[2], c.y + 0.5), s = ss(0.1, 0.8, Math.sin(w * 15 + Math.sin(c.x * 6) * 2)); return paint(brown, [dark, s * 0.6], [pale, ss(0.55, 0.95, Math.sin(w * 11 + 1 + Math.sin(c.x * 7) * 2)) * 0.4], [hex('#8a6f5c'), ss(0.2, 0.7, c.t) * 0.6]); },
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['フンッ', [[0.09, 0, [1.4, 1], raw({ am: 110, v: 0.45 })]]], ['キィ', [[0.26, 0, [1.6, 2.3, 1.9], soft()]]]],
          song: [['キィーウィ キィーウィ', rep(4, [0.4, 0.14, [1.5, 2.4, 2.1], soft({ am: 26 })])]] }),
      },
      kea: {
        name: 'ミヤマオウム', r: 2,
        note: 'マオリ語の名前は「ケア」。雪のふる高い山にもくらすオウム。とてもかしこく、いたずらと遊びが大すき。',
        zones: ['misaki', 'hama', 'edaLow'], at: [690, 302, 16],
        chick: ['#8b9178', '#c8cbb0'], flap: ['#d9652c'],
        art: ({ song, pa }) => song({ back: '#6f7d45', belly: '#818b58', wing: '#58683a', bar: '#8fa055', tail: 'mid', tailC: '#4a6a55', leg: '#6d6a62',
          inside: '<path d="M46 40q5 4 10 0M42 50q5 4 10 0M52 48q5 4 10 0t10 0M54 60q5 4 10 0t10 0M54 72q5 4 10 0t10 0M46 83q5 4 10 0t10 0M54 28q5 4 10 0" stroke="#46502c" stroke-width="2" fill="none"/>', over: '<path d="M34 72C40 73 46 71 51 68" stroke="#e06a2c" stroke-width="3.4" stroke-linecap="round" fill="none"/><circle cx="69" cy="37" r="5.2" fill="#e8c84a"/>',
          beakD: 'M78 32C90 30 101 38 102 56C96 50 89 47 80 47Q74 40 78 32Z', beak: '#4a4c50' }),
        model({ hex, parrot, paint, ss }) {
          const olive = hex('#66733c'), dark = hex('#3a4322'), pale = hex('#8d9760'), fire = hex('#d8571f');
          return parrot({
            zoom: 0.86, beak: { len: 0.24, r: 0.085, hook: 0.2, curve: 0.04, sharp: 0.45, wide: 0.7, c: hex('#3f4146') }, eye: { r: 0.046, iris: hex('#4a3018'), ring: hex('#e3c23e') }, stand: { c: hex('#615e57'), r: 0.034, toe: 1.4 }, lid: hex('#8a9060'),
            wing: { flight: [hex('#4a5a34'), hex('#3f5a4c')], edge: hex('#6f9a8a'), inner: olive, innerEdge: fire, covert: [olive, hex('#5a6836')], covertEdge: dark }, tail: { len: 0.58, width: 0.085, c: () => [hex('#4f6a4a'), hex('#5f8a78')], tip: { c: hex('#2a2f22'), from: 0.82 } },
            color: (c) => { const s = Math.sin(c.y * 27 + 1.5 * Math.sin(c.z * 18 + c.x * 6)); return paint(olive, [pale, ss(-0.2, 0.6, s) * 0.45], [dark, ss(0.72, 0.95, s) * 0.75], [hex('#7d8458'), c.H * 0.5], [fire, c.B * ss(-0.26, -0.4, c.x) * ss(-0.1, -0.3, c.y) * 0.7]); },
          });
        },
        voice: ({ raw, soft, rep }) => ({ call: [['キィーア', [[0.42, 0, [2.2, 2.8, 1.5], raw({ am: 30, v: 0.6 })]]], ['クルッ', [[0.16, 0, [1.3, 1.8, 1.4], soft({ am: 34 })]]]],
          song: [['キィーア キィーアッ', [...rep(2, [0.46, 0.1, [2.1, 2.9, 1.4], raw({ am: 30, v: 0.6 })]), [0.2, 0, [1.5, 2.2, 1.7], soft({ am: 34 })]]]] }),
      },
      kakapo: {
        name: 'フクロウオウム', r: 3,
        note: 'マオリ語の名前は「カカポ」。世界でただ1種の飛べないオウムで、いちばん重い。夜に歩き、こけのような色で身をかくす。',
        zones: ['moriF', 'moriB'], at: [420, 584, 17], runs: true,
        chick: ['#d9d8cf', '#f3f1ea'], flap: ['#6f8f3a', -4, 8],
        art: ({ el, pa, eye }) => `<path d="M42 88V94M60 88V94M34 96.5H47M53 96.5H66" stroke="#9aa0a0" stroke-width="4.6" stroke-linecap="round" fill="none"/>${pa('M20 70L2 90L10 95L34 86Z', '#6a7d34')}
      ${pa('M57 12C76 11 87 24 86 40C87 50 86 58 84 66C80 84 66 92 48 92C28 92 16 80 18 64C20 48 32 44 36 32C40 18 47 12 57 12Z', '#86a044')}${pa('M84 60C84 80 68 91 52 90C42 84 42 70 52 62C62 56 76 56 84 60Z', '#b9c165')}
      ${pa('M60 24C72 18 85 26 87 38C88 50 80 58 70 57C58 56 52 48 52 40C52 32 55 27 60 24Z', '#d6c98c')}<path d="M57 34l-6 -3M55 41l-7 0M57 48l-6 4M63 54l-3 6M71 57l0 6M64 26l-3 -6M73 23l0 -6" stroke="#8f7f45" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 34l6 4M36 46l7 4M46 24l6 4M30 56l7 4M54 66l5 4M66 66l5 4M58 76l5 4M72 74l4 4M48 80l5 3" stroke="#4f6326" stroke-width="3" stroke-linecap="round"/>${pa('M50 58C38 54 26 62 21 76C32 86 48 80 54 68Z', '#6a8236')}<path d="M46 63l-7 5M38 66l-7 5M48 70l-7 5M36 75l-6 3" stroke="#3f5220" stroke-width="2.8" stroke-linecap="round"/>
      ${pa('M80 38C89 37 94 43 92 53C88 50 84 50 80 50Q75 44 80 38Z', '#cfd0c4')}${eye(70, 37, 3.6)}`,
        model({ hex, parrot, paint, ss, near }) {
          const moss = hex('#6f8a34'), dark = hex('#3c4c1e'), yel = hex('#b4bb58'), face = hex('#cbb878');
          return parrot({
            balls: [[-0.02, -0.12, 0, 0.52, 0.5, 0.49], [0.2, 0.42, 0, 0.36, 0.33, 0.35], [-0.32, -0.34, 0, 0.36, 0.34, 0.33]], fur: [0.1, 0.075], zoom: 0.9, view: [0.04, 0.02], beak: { len: 0.11, r: 0.09, hook: 0.11, c: hex('#c6c8ba'), e: -12 }, eye: { a: 48, e: 8, r: 0.046 }, lid: hex('#a89a60'),
            stand: { on: 'rock', y: -0.88, hip: [0.04, -0.54], z: 0.2, r: 0.045, toe: 1.45, c: hex('#8f9696'), rock: hex('#6f8a58') }, wing: { root: [0.02, 0.06], tip: [-0.6, -0.66], spread: 0.48, flight: [hex('#4c5f26'), hex('#6d7a3a')], edge: yel, covert: [moss, dark], covertEdge: hex('#93a848') }, tail: { root: [-0.5, -0.48], dir: [-0.8, -0.5], len: 0.44, width: 0.09, c: () => [hex('#55682a'), hex('#8a964a')] },
            color: (c) => {
              const s = ss(0.1, 0.6, Math.sin(c.z * 24 + c.x * 7) * Math.sin(c.y * 26 + c.x * 11)), d = near((c.a - 34) / 46, (c.e + 2) / 34, 1);
              return paint(moss, [yel, ss(0.1, -0.5, c.by) * 0.75], [dark, s * 0.75], [face, c.H * d * 0.95], [hex('#7d6a38'), c.H * d * ss(0.2, 0.8, Math.sin(c.a * 0.55)) * ss(0.1, 0.2, c.eye) * 0.45]);
            },
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['ボン', [[0.3, 0, [0.4, 0.37], soft()]]], ['スクラーク', [[0.34, 0, [1.4, 1.9, 1], raw({ am: 50, v: 0.6 })]]]],
          song: [['ボーン ボーン ボーン', rep(3, [0.5, 0.2, [0.36, 0.42, 0.36], soft({ am: 9 })])]] }),
      },
      takahe: {
        name: 'タカヘ', r: 3,
        note: '青と緑にかがやく、飛べない大きなクイナ。ほろんだと思われていたが、1948年に山の奥で見つかった。',
        zones: ['moriB', 'moriF'], at: [180, 484, 18], runs: true,
        chick: ['#4a464c', '#77727a'], flap: ['#2f7f86', -4, 8],
        art: ({ song, pa, el }) => song({ back: '#2f6f62', belly: '#33479c', wing: '#2d7f86', bar: '#5fb0a8', tail: 'short', tailC: '#fff', leg: '#dd5a4a',
          inside: pa('M38 8H90V60C74 62 56 56 46 42Z', '#2b3a86') + pa('M34 34C42 44 52 52 62 54L46 64L28 58Z', '#2f5f8a'), over: '<circle cx="69" cy="37" r="4.8" fill="#c8323a"/>', beakD: 'M72 23C84 22 98 32 101 47C94 51 86 52 79 51C78 40 74 32 72 23Z', beak: '#e2483c' }) + '<path d="M79 42C87 42 94 44 100 47" stroke="#f3a99a" stroke-width="2" fill="none"/>',
        model({ hex, bird, paint, ss, near, V, KIND, WHITE }) {
          const blue = hex('#263a8c'), green = hex('#2f6a50'), teal = hex('#1f6f86'), red = hex('#d63a2c');
          return bird({
            balls: [[-0.04, -0.06, 0, 0.62, 0.5, 0.48], [0.44, 0.52, 0, 0.27, 0.25, 0.23], [0.32, 0.22, 0, 0.29, 0.34, 0.28], [-0.52, -0.06, 0, 0.38, 0.32, 0.32]], neck: [0.3, 0.18, 0], fur: [0.08, 0.04], zoom: 0.88, view: [0.04, 0.06], lid: hex('#3f5296'),
            beak: { len: 0.32, r: 0.135, sharp: 0.55, curve: 0.07, wide: 0.6, e: -6, c: (t) => (t > 0.55 ? hex('#ec9484') : red) }, eye: { a: 60, e: 10, r: 0.04, iris: hex('#a8281e') },
            stand: { on: 'rock', y: -0.98, hip: [0.0, -0.44], z: 0.18, r: 0.052, toe: 1.6, thigh: 0.05, c: hex('#d2503e'), rock: hex('#6f8a58') }, wing: { root: [0.1, 0.02], tip: [-0.76, -0.1], spread: 0.44, flight: [hex('#22508a'), teal], edge: hex('#3f98a0'), covert: [teal, hex('#2b7a6c')], covertEdge: hex('#4aa596') }, tail: { root: [-0.7, -0.04], dir: [-1, 0.08], len: 0.38, width: 0.09, n: 5, c: () => [green, hex('#4a8a6a')] },
            extra(m, { hc }) { // くちばしからひたいへつづく、赤い板
              m.grid(20, 14, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; return { p: V.add(hc, [0.205 + d[0] * 0.05 - d[1] * 0.055, 0.1 + d[1] * 0.13, d[2] * 0.085]), n: V.norm([d[0] / 0.05 + 6, d[1] / 0.13, d[2] / 0.085]), c: red, uv: [u, t], kind: KIND.beak, bone: 1 }; });
            },
            color: (c) => { const g = ss(0.2, 0.9, Math.sin(c.x * 8 + c.z * 6)); return paint(blue, [teal, c.B * 0.9], [green, c.B * ss(0.15, -0.15, c.x)], [hex('#3f55b8'), ss(0, -0.6, c.by) * g * 0.6], [hex('#20307a'), ss(-0.1, 0.3, c.t)], [WHITE, ss(-0.72, -0.84, c.x) * ss(-0.1, -0.2, c.y)]); },
          });
        },
        voice: ({ reed, soft, rep }) => ({ call: [['クープ', [[0.24, 0, [0.8, 1.2, 1], reed({ v: 0.6 })]]], ['ウム', [[0.2, 0, [0.42, 0.38], soft()]]]],
          song: [['クゥーイ クゥーイ', rep(3, [0.38, 0.12, [0.9, 1.1, 1.6], reed({ v: 0.6 })])]] }),
      },
      pouakai: {
        name: 'ポウアカイ', r: 4,
        note: 'マオリの伝説の、人をさらうほど大きな鳥。むかしこの島にいた世界一大きなワシが、もとになったといわれる。',
        zones: ['misaki', 'edaUp', 'moriF'], at: [690, 302, 24],
        chick: ['#cfc4ac', '#f6f0de'], flap: ['#2b2320'],
        art: ({ song, pa }) => '<circle cx="50" cy="52" r="50" fill="#e6d36a" fill-opacity=".2"/>' + song({ back: '#2e2624', belly: '#4a3a32', wing: '#241d1c', bar: '#d9c65a', tail: 'mid', tailC: '#241d1c', leg: '#e0ae38',
          under: '<g stroke-linecap="round" stroke-width="6"><path d="M32 66L-8 70" stroke="#a8b83e"/><path d="M32 70L-10 84" stroke="#241d1c"/><path d="M32 74L-4 96" stroke="#d9c65a"/></g>',
          inside: pa('M36 8H90V48C78 54 58 54 48 44C42 36 36 24 36 8Z', '#f3ead2') + '<path d="M46 40l-3 8M54 46l-2 8M62 48l0 8M70 49l1 7" stroke="#f3ead2" stroke-width="5" stroke-linecap="round"/><path d="M56 82C54 72 66 66 72 72C76 78 68 84 64 79C63 76 66 74 68 76" stroke="#d9c65a" stroke-width="3" fill="none" stroke-linecap="round"/>', beakD: 'M76 30C92 27 103 38 99 56C93 48 86 48 77 47Z', beak: '#4a4340',
          over: `${pa('M76 30C81 29 85 29 88 31L86 47L77 47Z', '#e8b93e')}<path d="M58 29L77 33" stroke="#5a4634" stroke-width="4" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#f2c23a"/>` }),
        model({ hex, build, paint, ss }) {
          const black = hex('#221b1a'), cream = hex('#efe5cb'), gold = hex('#d8c24a'), leafy = hex('#93a636');
          return build.inuwashi({ brown: hex('#2f2623'), dark: black, gold: cream, mid: hex('#4d3c33'), nape: cream, covertEdge: hex('#7d6a4a'),
            more: { zoom: 0.82, eye: { a: 48, e: 9, r: 0.05, iris: hex('#e8b02c') }, beak: { len: 0.25, r: 0.12, hook: 0.16, curve: 0.05, sharp: 0.45, wide: 0.66, e: -8, c: (t) => (t < 0.36 ? hex('#e2ae34') : hex('#38322f')) }, lid: hex('#cdbf9c'),
              stand: { y: -0.96, br: 0.1, hip: [0.02, -0.5], z: 0.19, r: 0.052, toe: 1.9, c: hex('#dcaa34'), thigh: 0.09 },
              wing: { root: [0.02, 0.22], tip: [-0.58, -1.14], spread: 0.58, zt: 0.2, flight: [black, hex('#2e2522')], edge: leafy, covert: [hex('#2f2623'), hex('#3d302b')], covertEdge: gold, flightTip: { c: gold, from: 0.88 } }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.72, width: 0.105, c: (a) => [black, a > 0.5 ? leafy : gold], tip: { c: cream, from: 0.88 } },
              color: (c) => { const s = Math.sin(c.y * 30 + 1.6 * Math.sin(c.z * 16)); return paint(hex('#2f2623'), [hex('#5c483a'), ss(0.4, 0.85, s) * ss(-0.02, 0.14, c.x) * 0.9], [cream, ss(-0.22, 0.12, c.t + 0.09 * Math.sin(c.z * 34 + c.x * 20))], [hex('#cdb98c'), c.H * ss(0.3, 0.9, s) * 0.4], [hex('#8a7252'), c.H * ss(0.13, 0.06, c.eye) * 0.7]); } } });
        },
        voice: ({ raw, soft }) => ({ call: [['クワァッ', [[0.28, 0, [0.9, 1.5, 0.8], raw({ am: 30 })]]], ['ゴォ', [[0.32, 0, [0.42, 0.55, 0.4], raw({ am: 20 })]]]],
          song: [['ヒィーヨォー ゴォー', [[0.7, 0.08, [1.6, 2.3, 1.9, 1.1], soft({ fm: [7, 0.05] })], [0.7, 0, [0.5, 0.66, 0.4], raw({ am: 18 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
