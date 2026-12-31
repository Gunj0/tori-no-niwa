/* ねったいのもり：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'ねったいのもり', short: 'ねったい', base: 2600,
    eggs: [
      { id: 'tsuta', name: 'つたのはのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#a9d98c', spot: '#2f7d4a' },
      { id: 'hisui', name: 'ひすいのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#1f9a7a', spot: '#f2c84a' },
    ],
    feeder: { at: [56, 97], roof: ['#2f6b45', '#5a9a58'], food: ({ berry }) => berry('#ff8a2b') },
    ground: ['fernB', 'fernF'], water: [],
    zones: ({ between }) => ({
      canopyL: (r) => { const x = between(r, 90, 330); return [x, 224 - (x - 60) * 0.05]; },
      canopyR: (r) => { const x = between(r, 490, 690); return [x, 236 - (700 - x) * 0.06]; },
      vine: (r) => { const x = between(r, 110, 330); return [x, 356 + (x - 60) * 0.03]; },
      root: (r) => [between(r, 560, 680), 392],
      fernB: (r) => [between(r, 90, 560), between(r, 474, 492)],
      fernF: (r) => [between(r, 80, 480), between(r, 564, 588)],
    }),
    /* 大きな木がならぶ森。奥に川ときり、枝からつるがたれる */
    scene: ({ wrap, cloud, leaf, el }) => {
      const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${[-80, -45, -10, 25, 60].map((a) => `<path class="${c}" transform="rotate(${a})" d="M0 0C-14 -34 -10 -74 0 -104C10 -74 14 -34 0 0Z"/>`).join('')}<path d="M0 0L-60 -12M0 0L-52 -56M0 0L-10 -74M0 0L38 -66M0 0L62 -28" class="crack" style="stroke-width:3"/></g>`;
      const fern = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="stem" d="M0 0Q-10 -34 -40 -40M0 0Q-4 -44 -10 -62M0 0Q10 -40 34 -48M0 0Q18 -22 46 -20"/></g>`;
      const liana = (x, y, h, w) => `<path class="stem" style="stroke-width:4" d="M${x} ${y}C${x - 14} ${y + h * 0.7} ${x + w + 14} ${y + h * 0.7} ${x + w} ${y}"/>${[0.25, 0.5, 0.75].map((t, i) => leaf(x + w * t, y + h * (i === 1 ? 0.62 : 0.5), 8, i % 2 ? 'l1' : 'l2')).join('')}`;
      const heliconia = (x, y) => `<path class="stem" d="M${x} ${y}Q${x + 6} ${y - 40} ${x} ${y - 66}"/>${[0, 1, 2].map((i) => `<path d="M${x + 2} ${y - 30 - i * 14}l${i % 2 ? -26 : 26} -14l${i % 2 ? 12 : -12} 18Z" fill="${i === 1 ? '#f7b32b' : '#e2432f'}"/>`).join('')}`;
      return wrap(`<circle class="sun" cx="410" cy="92" r="30"/>${cloud(330, 130, 0.8)}<path class="hill1" d="M0 300C90 200 190 250 270 220C370 180 450 250 540 214C640 180 730 240 800 206V600H0Z"/>
    ${[[60, 270, 56], [160, 262, 48], [250, 290, 52], [350, 268, 44], [440, 290, 50], [540, 262, 54], [640, 260, 50], [730, 262, 60]].map(([x, y, r]) => leaf(x, y, r, 'hill2')).join('')}<path class="hill2" d="M0 290H800V600H0Z"/>
    <path class="pond" d="M392 330C440 326 470 336 440 356C390 384 330 396 372 424C420 452 470 444 520 470H250C240 430 280 410 340 384C392 362 402 346 392 330Z"/><path class="ripple" d="M392 366h22M350 410h34M390 440h40"/>
    ${palm(300, 420, 0.8, 'l1')}${palm(500, 414, 0.9, 'l2')}<path class="ground" d="M0 444C90 430 220 440 300 458C420 482 540 452 800 440V600H0Z"/>
    <g class="bark"><path d="M0 0H70C62 150 60 290 84 420C92 462 116 486 150 498H0Z"/><path d="M40 214C140 204 240 202 344 204C351 204 351 213 344 215C240 218 140 226 40 246Z"/><path d="M50 344C140 346 240 354 340 360C347 361 347 370 340 371C240 368 140 366 56 376Z"/>
      <path d="M720 0H800V520H600C660 500 706 450 712 380C722 260 728 130 720 0Z"/><path d="M740 218C660 214 570 214 476 217C469 217 469 226 476 228C570 230 660 240 740 252Z"/><path d="M544 402C590 384 650 384 700 392L716 470H552C534 470 526 410 544 402Z"/></g>
    <path class="crack" d="M26 20C22 160 24 300 44 440M54 60C46 200 46 320 70 430M752 30C746 180 744 320 720 440M780 80C776 240 776 360 770 490M570 412h70M590 436h60"/><path class="hill2" d="M548 400C590 382 650 382 700 392C680 404 650 396 620 402C590 408 566 400 548 400Z"/>
    ${liana(96, 212, 90, 90)}${liana(236, 212, 64, 76)}${liana(520, 226, 80, 110)}
    ${leaf(20, 10, 90, 'l1')}${leaf(130, 0, 70, 'l1')}${leaf(80, 60, 44, 'l2')}${leaf(220, 6, 48, 'l2')}${leaf(780, 10, 96, 'l1')}${leaf(670, 0, 70, 'l1')}${leaf(720, 70, 46, 'l2')}${leaf(580, 4, 46, 'l2')}${leaf(344, 206, 18, 'l1')}${leaf(330, 194, 12, 'l2')}${leaf(478, 218, 16, 'l1')}${leaf(338, 362, 15, 'l2')}${leaf(10, 130, 34, 'l2')}${leaf(796, 150, 40, 'l2')}
    ${palm(40, 560, 0.62, 'l1')}${palm(770, 520, 0.66, 'l2')}${fern(180, 540)}${fern(330, 534, 0.8)}${fern(470, 530, 0.8)}${fern(650, 520, 0.9)}${heliconia(250, 548)}${heliconia(706, 540)}
    ${[[120, 594], [300, 596], [500, 600]].map(([x, y]) => fern(x, y, 0.7)).join('')}${[[88, 540, '#f06a9b'], [400, 548, '#fff'], [590, 536, '#f06a9b']].map(([x, y, c]) => [0, 72, 144, 216, 288].map((a) => el(x + 7 * Math.cos(a / 57.3), y + 7 * Math.sin(a / 57.3), 5.5, 5.5, c)).join('') + el(x, y, 4, 4, '#f6c945')).join('')}`);
    },
    track: { bpm: 100, grid: 8, key: 62, lead: 'pluck',
      A: ['16451645', '5.5.8.a. 8.6.5--- 6.6.8.a. 9---7--- 8.8.a.c. a.8.6--- 6.8.9.8. 7-----5.'],
      A2: ['16451451', '5.5.8.a. 8.6.5--- 6.6.8.a. 9---7--- 8.8.a.c. b.a.8--- 9.7.5.7. 8-------'],
      B: ['63416345', 'a-8.6.8. 7---5--- 6-8.a.b. a---8--- c-a.8.a. b---9--- 8.6.8.a. 9---7---'] },
    yard: {
      items: {
        ntHana: { name: 'みつの花のしげみ', note: 'つつの形の、赤い花', at: [180, 530, 17], art: ({ P }) => P.bush('#2f7d4f', '#4a9d60', (x, y) => P.line(`M${x} ${y}l-7 12M${x} ${y}l1 14M${x} ${y}l8 11`, '#ee4038', 6) + P.el(x, y, 5, 4, '#f7a934')) },
        ntMango: { name: 'マンゴーの木', note: '森じゅうにあまいかおり', at: [350, 532, 19], art: ({ P }) => P.tree('#2f7a4a', '#4b9a58', (x, y) => P.el(x, y + 2, 8, 10, '#f2a531', 15) + P.el(x - 2, y - 2, 4, 5, '#ec6d3b', 15)) },
        ntIzumi: { name: '森の泉', note: 'すずしい、青い水', at: [235, 598, 18], art: ({ P }) => P.puddle('#4c8a57', '#3fa4bd', '#7ed3e2') },
        ntButai: { name: '落ち葉の舞台', note: 'だれかが、きれいにならした', at: [365, 598, 14], art: ({ P }) => P.puddle('#8a5f38', '#a87843', null, [[26, 13], [46, 21], [62, 11], [80, 20], [98, 13], [110, 19]].map(([x, y], i) => P.el(x, y, 9, 4, ['#d39a4c', '#c06a37', '#7f8d42'][i % 3], i * 35)).join('')) },
        ntTsuru: { name: 'つるのブランコ', note: 'つるがからんでできた輪', at: [535, 356, 9], art: ({ P }) => P.ring('#5f8a45', '#6f9a4e', P.el(10, 50, 9, 5, '#4f9a55', 40) + P.el(62, 52, 9, 5, '#4f9a55', -40) + P.el(66, 92, 9, 5, '#4f9a55', 40)) },
        ntHora: { name: '木のほら', note: 'たたくと、いい音がする', at: [655, 400, 10], art: ({ P }) => P.stump('#8a6a4a', '#674c34', '#b08a60') },
      },
      scenes: {
        ntTomaru: { name: '1秒に何十回', items: ['ntHana'], time: ['asa'], hint: '朝、赤い花のまえの空中で、宝石がぴたりと止まっている。', text: 'ハチドリは、1秒に何十回も羽ばたいて、空中で止まる。後ろ向きに飛ぶこともできる。', cast: { hachidori: [[255, 480, 'wing', 1], [255, 450, 'wing', 1], [105, 470, 'wing']] }, fx: [] },
        ntToss: { name: 'くだものトス', items: ['ntMango'], time: ['hiru'], hint: '昼、あまい実をぽーん。大きなくちばしが、うまくうけとめる。', text: 'オニオオハシは、くちばしの先でつまんだ実を、ほうり上げてのみこむ。大きなくちばしは、見た目より軽い。', cast: { onioohashi: [[310, 448, 'peck'], [310, 448, 'sing'], [395, 448, 'peck', 1]] }, fx: [] },
        ntYurari: { name: '赤と青のブランコ', items: ['ntTsuru'], time: ['hiru'], hint: '昼、つるの輪を大きくゆらして、赤い鳥があそんでいる。', text: 'コンゴウインコは、足もくちばしも器用。つるにぶらさがって、さかさまになるのもへいき。', cast: { kongouinko: [[535, 350, 'wing'], [535, 350, 'splash', 1], [535, 350, 'wing']] }, fx: [] },
        ntBrush: { name: 'ブラシの舌', items: ['ntHana'], time: ['hiru'], hint: '昼、赤い花にとまった七色の鳥。舌の先に、ひみつがある。', text: 'ゴシキセイガイインコの舌の先は、ブラシのよう。花のみつや花粉を、からめとってなめる。', cast: { goshikiseigai: [[140, 450, 'peck'], [220, 450, 'peck', 1], [180, 432, 'peer']] }, fx: [['petal', 180, 450]] },
        ntWarai: { name: '森の笑い声', items: ['ntHora'], time: ['asa'], hint: '朝、木のほらの上から、人の笑い声そっくりの声。', text: 'ワライカワセミの声は、夜明けと夕方によくひびく。笑っているのではなく、なわばりの合図。', cast: { waraikawasemi: [[655, 328, 'sing', 1], [655, 328, 'splash', 1], [655, 328, 'sing', 1]] }, fx: [['note', 640, 240]] },
        ntBento: { name: '葉っぱのお弁当', items: ['ntHana'], time: ['yu'], hint: '夕方、花には目もくれず、葉っぱばかり食べている鳥。', text: 'ツメバケイは、葉をおなかの中でゆっくり発酵させる。ひなのころは、翼につめがある。', cast: { tsumebakei: [[150, 450, 'peck'], [215, 450, 'peck', 1], [180, 445, 'peer']] }, fx: [] },
        ntMarunomi: { name: 'エメラルドの朝ごはん', items: ['ntMango'], time: ['asa'], hint: '朝、実のなる木から、長い緑のかざり羽がたれている。', text: 'ケツァールは、実をまるごとのみこんで、あとで大きな種だけをはき出す。その種から、また木が育つ。', cast: { ketsaru: [[390, 448, 'peck', 1], [310, 448, 'peck'], [390, 448, 'peer', 1]] }, fx: [['star', 350, 380]] },
        ntTaiko: { name: '棒をもった音楽家', items: ['ntHora'], time: ['hiru'], hint: '昼、木のほらを、トン、トン、トン。黒い大きなインコの演奏会。', text: 'ヤシオウムは、折った枝をにぎって木をたたく。道具でリズムをとる、めずらしい鳥。', cast: { yashioumu: [[650, 328, 'peck', 1], [650, 328, 'peck', 1], [650, 328, 'wing', 1]] }, fx: [['note', 640, 220]] },
        ntMono: { name: 'ものまねの舞台', items: ['ntButai'], time: ['asa'], hint: '朝、落ち葉の舞台で、つぎつぎと声がかわる。いるのは1羽だけ。', text: 'コトドリは、ほかの鳥の声も物音もそっくりにまねる。歌いながら、尾羽を広げておどる。', cast: { kotodori: [[365, 590, 'sing', 1], [365, 590, 'wing', 1], [365, 590, 'sing', 1]] }, fx: [['note', 365, 460]] },
        ntHikui: { name: '泉のおおきなお客', items: ['ntIzumi'], time: ['hiru'], hint: '昼、泉がざぶんとゆれた。かぶとをかぶった、大きな足の鳥。', text: 'ヒクイドリは、水あびも泳ぎも得意。大きなつめのある足で、ざぶざぶとはいっていく。', cast: { hikuidori: [[235, 588, 'splash'], [235, 588, 'splash', 1], [235, 588, 'peer']] }, fx: [['drop', 235, 555]] },
        ntOugi: { name: '夕ぐれの森の王', items: ['ntHora'], time: ['yu'], hint: '夕方、木のほらの上で、頭の羽がおうぎのようにひらいた。', text: 'オウギワシのうしろのつめは、クマのつめほどもある。森の上を、静かに見わたしている。', cast: { ougiwashi: [[650, 328, 'peer', 1], [650, 328, 'wing', 1], [650, 328, 'peer', 1]] }, fx: [] },
        ntOdori: { name: '赤いかざりの舞', items: ['ntTsuru'], time: ['asa'], hint: '朝、つるの輪の上。赤いかざり羽が、噴水のようにひろがる。', text: 'アカカザリフウチョウは、かざり羽を広げてめすをさそう。おどりの前には、まわりの葉をちぎってかたづける。', cast: { kazarifuuchou: [[535, 350, 'wing', 1], [535, 350, 'wing'], [535, 350, 'peer', 1]] }, fx: [['petal', 535, 280]] },
        ntOyatsu: { name: '泉のおやつどき', items: ['ntIzumi', 'ntHana'], time: ['yu'], hint: '夕方、青い水と赤い花。七色の鳥と小さな宝石が、おなじ花をねらっている。', text: 'ゴシキセイガイインコとハチドリが、かわるがわるみつをなめる。のどがかわいたら、泉はすぐそこ。', cast: { goshikiseigai: [[140, 450, 'peck'], [235, 588, 'splash']], hachidori: [[255, 460, 'wing', 1], [230, 450, 'wing', 1]] }, fx: [['drop', 235, 560]] },
        ntYoru: { name: '七色のねむり', items: ['ntMango'], time: ['yoru'], hint: '夜、あまいかおりのとなりの枝。昼はうるさい2羽が、ねむっている。', text: 'コンゴウインコとゴシキセイガイインコも、夜はしずか。くちばしを羽にうずめている。', cast: { kongouinko: [[185, 362, 'sleep'], [185, 362, 'sleep']], goshikiseigai: [[285, 364, 'sleep', 1], [285, 364, 'sleep', 1]] }, fx: [['zzz', 240, 270]] },
        ntKaze: { name: '風をはこぶ神さま', items: ['ntHana', 'ntIzumi', 'ntButai'], time: ['hiru'], hint: '赤い花と、青い泉と、落ち葉の舞台。昼の森に、羽のあるヘビが風をつれてくる。', text: 'ケツァルコアトルがまいおりると、落ち葉がいっせいにまい上がった。風の神ともいわれている。', cast: { ketsarukoatoru: [[330, 590, 'glow'], [330, 590, 'glow']], ketsaru: [[290, 219, 'peer'], [290, 219, 'peer']] }, fx: [['leaf', 330, 480], ['star', 330, 430]] },
      },
    },
    birds: {
      goshikiseigai: {
        name: 'ゴシキセイガイインコ', r: 0,
        note: '虹のように色とりどりのインコ。ブラシのような舌で、花のみつや花粉をなめとる。',
        zones: ['canopyL', 'canopyR', 'vine'], at: [150, 220, 13],
        chick: ['#7fae6a', '#f4b27a'], flap: ['#3a8f3a'],
        art: ({ song, el, pa }) => song({ back: '#3f9a3c', belly: '#f0892c', wing: '#358a37', bar: '#a8d24a', tail: 'long', tailC: '#358a37', leg: '#8d8f92',
          inside: pa('M38 46C52 56 72 56 88 48V68C74 78 54 74 42 64Z', '#e5502a') + el(66, 88, 24, 9, '#2f57b8') + el(64, 31, 28, 20, '#2f57b8') + pa('M34 42C38 48 44 52 52 53L48 60C40 58 34 52 32 46Z', '#b5d84a') + '<path d="M54 62q5 3 10 0t10 0M52 70q5 3 10 0t10 0" stroke="#f7b23c" stroke-width="2.6" fill="none"/>',
          over: '<circle cx="69" cy="37" r="5" fill="#e2502c"/>', beakD: 'M78 32C88 31 93 39 89 51C86 46 83 47 78 47Q74 39 78 32Z', beak: '#e2352b' }),
        model({ hex, parrot, ss, paint, box }) {
          const green = hex('#2f8a34'), blue = hex('#2449ae'), red = hex('#d93f1f'), orange = hex('#f08a24'), lime = hex('#a9cf3c');
          return parrot({
            beak: { r: 0.082, c: hex('#d8301f') }, eye: { iris: hex('#d8421f') }, stand: { c: hex('#83868a') }, lid: hex('#3a5cb8'),
            wing: { flight: [hex('#25702f'), hex('#2d7d36')], edge: hex('#7fc04a'), covert: green, covertEdge: hex('#86c84c') }, tail: { len: 0.84, width: 0.06, spread: 0.014, c: () => [green, hex('#9cc83f')] },
            color: (c) => { const s = ss(0.1, 0.8, Math.sin(c.y * 38 + Math.sin(c.z * 16))), f = ss(-0.06, 0.08, c.x); return paint(green, [blue, f * ss(-0.18, -0.3, c.y)], [orange, f * box(c.y, -0.24, 0.1, 0.06)], [red, f * ss(0.02, 0.14, c.y)], [orange, f * box(c.y, -0.2, 0.2, 0.06) * s * 0.7], [lime, box(c.t, -0.2, 0.1, 0.08) * ss(70, 95, c.a)], [blue, ss(0.05, 0.25, c.t)], [hex('#4a78d8'), c.H * ss(10, 40, c.e) * 0.4]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['キッ', [[0.08, 0, [2.8, 3.8, 2.7], raw({ am: 80 })]]], ['キリリッ', [[0.2, 0, [3, 3.8, 2.9], raw({ am: 50 })]]]],
          song: [['キリッキリッ チュルル', [...rep(3, [0.11, 0.05, [2.8, 3.9, 2.8], raw({ am: 75 })]), [0.3, 0, [2.6, 3.4], reed({ am: 32 })]]]] }),
      },
      waraikawasemi: {
        name: 'ワライカワセミ', r: 0,
        note: '人が大笑いしているような声で鳴く、大きなカワセミのなかま。魚よりトカゲや虫をよくとる。',
        zones: ['canopyR', 'vine', 'root'], at: [560, 228, 15],
        chick: ['#a48e7c', '#f3eadc'], flap: ['#5d4433'],
        art: ({ song, el, pa }) => song({ back: '#75573f', belly: '#f8f3e8', wing: '#5d4433', bar: '#6fb4dd', tail: 'mid', tailC: '#a8683c', leg: '#8f8a72',
          inside: el(64, 34, 30, 21, '#f5eee0') + pa('M40 26C48 14 68 12 84 22C70 25 56 28 46 35Z', '#6b4d37') + pa('M46 40C56 33 72 32 86 36V43C72 41 60 43 48 49Z', '#513a2b'), over: '<path d="M28 68l6 -4M36 71l7 -5" stroke="#6fb4dd" stroke-width="3" stroke-linecap="round"/>' + pa('M79 42L108 42L79 50Z', '#e2c9a2'), beakD: 'M78 33L100 37L108 42L78 44Z', beak: '#2c2a2a' }),
        model({ hex, song, paint, ss, box }) {
          const brown = hex('#5c412f'), cream = hex('#f3ebdc'), sky = hex('#5aa9dc');
          return song({
            balls: [[0, -0.1, 0, 0.45, 0.47, 0.42], [0.26, 0.46, 0, 0.41, 0.34, 0.36], [-0.32, -0.26, 0, 0.33, 0.27, 0.25]], fur: [0.085, 0.055], zoom: 0.94, view: [0.02, 0.1], eye: { a: 50, e: 6, r: 0.054, iris: hex('#3a2618') }, lid: hex('#8a6a50'),
            beak: { len: 0.5, r: 0.115, sharp: 0.62, wide: 1.05, e: -8, c: (t, u) => (u > 0.5 || t > 0.96 ? hex('#d9bd93') : hex('#26241f')) }, stand: { z: 0.13, r: 0.028, hip: [0.02, -0.5], c: hex('#8c876c') },
            wing: { root: [0.1, 0.0], tip: [-0.74, -0.46], spread: 0.42, flight: [hex('#3f2d21'), hex('#4b3628')], edge: hex('#7a5c45'), covert: brown, covertEdge: hex('#83644b'), bar: 1, barColor: sky }, tail: { root: [-0.45, -0.34], dir: [-1, -0.5], len: 0.58, width: 0.075, c: (a) => (a > 0.7 ? [cream] : [hex('#96562d'), hex('#4a3020')]) },
            color: (c) => { const m = Math.sin(c.y * 30 + c.z * 8); return paint(cream, [hex('#d9cdb8'), ss(0, -0.8, c.by) * 0.4], [brown, c.B * ss(0.4, 0.1, c.t) * ss(0.28, 0.1, c.x)], [hex('#7d5c44'), c.H * ss(26, 36, c.e) * (0.6 + 0.4 * ss(-0.3, 0.5, m))], [hex('#48321f'), c.H * box(c.a, 38, 150, 8) * box(c.e, -8 - c.a * 0.03, 12 - c.a * 0.03, 4)]); },
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['ククッ', rep(2, [0.09, 0.06, [0.8, 1.1, 0.75], reed({ am: 40 })])], ['クワァ', [[0.26, 0, [0.9, 1.4, 1], raw({ am: 36 })]]]],
          song: [['クックックッ ワッハッハッハ', [...rep(4, [0.08, 0.06, [0.7, 0.95], reed({ am: 40 })]), ...[1.1, 1.35, 1.55, 1.6, 1.45, 1.25].map((f) => [0.15, 0.06, [f * 0.8, f, f * 0.7], raw({ am: 34 })])]]] }),
      },
      onioohashi: {
        name: 'オニオオハシ', r: 0,
        note: '体の3分の1ほどもある大きなくちばしは、見た目よりずっと軽い。ここから熱をにがし、体を冷やす。',
        zones: ['canopyL', 'canopyR', 'root'], at: [260, 214, 15],
        chick: ['#4b4a50', '#efe8dc'], flap: ['#17171b'],
        art: ({ song, el, pa }) => song({ back: '#1e1e23', belly: '#24242a', wing: '#17171b', tail: 'mid', leg: '#6b87a3',
          inside: pa('M58 44C70 36 84 40 90 46V66C78 72 62 66 58 54Z', '#fdfcf7') + el(38, 88, 14, 7, '#d8342c'),
          over: pa('M77 27C94 17 118 22 121 50C113 45 98 52 78 49Z', '#f28d1e') + pa('M80 40C94 38 108 40 118 44C112 43 98 51 78 49Z', '#e36a17') + pa('M111 27C119 32 122 40 121 50C117 47 113 46 110 46C114 40 114 33 111 27Z', '#1b1b1f') + pa('M76 27L81 25L82 49L77 49Z', '#1b1b1f') + el(69, 37, 8, 7.4, '#f6a52c') + el(69, 37, 5, 5, '#2f66bd'), beakD: 'M77 27L82 25V49H77Z', beak: '#1b1b1f' }),
        model({ hex, parrot, K, WHITE, paint, ss, near }) {
          const orange = hex('#ee8217'), deep = hex('#d95a10');
          return parrot({
            balls: [[0, -0.1, 0, 0.45, 0.48, 0.41], [0.18, 0.46, 0, 0.32, 0.31, 0.31], [-0.3, -0.36, 0, 0.3, 0.28, 0.25]], zoom: 0.84, view: [-0.16, 0.04],
            beak: { len: 0.92, r: 0.205, hook: 0.1, curve: 0.2, sharp: 0.34, wide: 0.52, up: 0.12, e: -4, c: (t, u) => (t < 0.09 ? K : Math.hypot((t - 0.92) / 0.14, (u - 0.25) / 0.34) < 1 ? K : u > 0.5 ? deep : orange) }, eye: { a: 58, e: 12, r: 0.046, iris: hex('#2c5cae'), ring: hex('#2f66bd') }, stand: { c: hex('#5f7c98'), r: 0.03, toe: 1.25 }, lid: hex('#ee962a'),
            wing: { flight: [K, hex('#202126')], edge: hex('#34363e'), covert: hex('#1c1d21'), covertEdge: hex('#34363e') }, tail: { len: 0.66, width: 0.09, c: () => [K, hex('#2a2c33')] },
            trim: (c) => 1 - 0.9 * ss(0.15, 0.1, c.eye),
            color: (c) => paint(K, [WHITE, ss(0.02, 0.2, c.t) * ss(92, 74, c.a) * ss(14, 2, c.e)], [hex('#f09a26'), ss(0.17, 0.12, c.eye)], [hex('#c92b22'), near((c.x + 0.2) / 0.22, (c.y + 0.56) / 0.12, 1)]),
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['グワッ', [[0.18, 0, [0.7, 0.85, 0.6], raw({ am: 42 })]]], ['カタッ', rep(2, [0.03, 0.06, [1.4, 0.9], raw()])]],
          song: [['グワァ グワァ グワァ', rep(3, [0.3, 0.12, [0.66, 0.86, 0.6], raw({ am: 40 })])], ['ググッ カタカタ', [[0.2, 0.08, [0.6, 0.7], reed({ am: 30 })], ...rep(5, [0.03, 0.05, [1.4, 0.9], raw()])]]] }),
      },
      kongouinko: {
        name: 'コンゴウインコ', r: 1,
        note: '赤・黄・青の大きなインコ。つがいはとても仲がよく、いつも並んで空を飛ぶ。',
        zones: ['canopyL', 'canopyR', 'vine'], at: [330, 212, 18],
        chick: ['#c0584a', '#e8b090'], flap: ['#2a5fb5'],
        art: ({ song, el, pa }) => song({ back: '#d92f27', belly: '#dd3a2e', wing: '#2a5fb5', tail: 'none', leg: '#5a5c60', under: pa('M32 60L-12 90C-14 94 -10 97 -5 95L38 78Z', '#d92f27') + pa('M-4 85L-12 90C-14 94 -10 97 -5 95L2 91Z', '#3f7fcb'),
          inside: '<path d="M54 64q5 3 10 0t10 0M52 74q5 3 10 0t10 0" stroke="#f0605a" stroke-width="2.4" fill="none"/>' + el(74, 41, 14, 11, '#f8ebe2') + '<path d="M66 45q8 3 15 0M68 49q6 2 12 0" stroke="#d92f27" stroke-width="1.4" fill="none"/>', over: pa('M55 54C46 50 34 55 25 66C36 70 50 66 58 58Z', '#f6c62c') + pa('M55 53C47 50 38 53 31 59C40 62 50 60 57 56Z', '#d92f27'),
          beakD: 'M78 27C95 27 100 41 93 58C89 49 85 50 79 50Q72 38 78 27Z', beak: '#f1e3cd' }) + pa('M81 49C86 47 90 49 91 53C87 56 83 55 80 52Z', '#2c2b2d'),
        model({ hex, parrot, K, paint, ss, near }) {
          const red = hex('#cf2118'), yellow = hex('#f4bd1c'), blue = hex('#1f55ad'), skin = hex('#f4e4da');
          return parrot({
            zoom: 0.78, view: [0.12, -0.12], beak: { len: 0.2, r: 0.16, hook: 0.22, curve: 0.08, c: (t, u) => (u > 0.56 && t < 0.7 ? K : t > 0.86 ? K : hex('#eeddc2')) }, eye: { r: 0.044, iris: hex('#ead56a') }, stand: { c: hex('#54565a'), r: 0.034, toe: 1.4 }, lid: skin,
            wing: { flight: [blue, hex('#2a63bf')], edge: hex('#5a93dc'), inner: yellow, innerEdge: hex('#4f9a4a'), covert: red, covertEdge: hex('#ee5a3c'), bar: 1, barColor: yellow }, tail: { len: 1.35, width: 0.075, n: 7, spread: 0.012, c: (a) => (a < 0.5 ? [red, hex('#e4412e')] : [blue, hex('#4a86d6')]), tip: { c: blue, from: 0.86 } },
            trim: (c) => 1 - 0.85 * c.H * near((c.a - 50) / 34, (c.e + 6) / 26, 1),
            color: (c) => { const f = c.H * near((c.a - 50) / 34, (c.e + 6) / 26, 1); return paint(red, [hex('#e8452f'), ss(0.2, 0.8, Math.sin(c.z * 22) * Math.sin(c.y * 24 + c.x * 6)) * 0.4], [hex('#5aa6d8'), ss(-0.3, -0.5, c.x) * c.B * 0.9], [skin, f], [red, f * ss(0.75, 0.9, Math.sin(c.e * 0.6 + 1)) * ss(-4, -10, c.e) * 0.8]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['ギャア', [[0.32, 0, [0.9, 1.3, 0.8], raw({ am: 55 })]]], ['グアッ', [[0.14, 0, [0.8, 1.1, 0.7], raw({ am: 60 })]]]],
          song: [['ギャーア ギャーア', rep(2, [0.45, 0.12, [0.95, 1.4, 1.1, 0.8], raw({ am: 50 })])], ['アァッ ギャッギャッ', [[0.28, 0.08, [0.8, 1.1], reed({ am: 45 })], ...rep(2, [0.13, 0.07, [1, 1.4, 0.9], raw({ am: 60 })])]]] }),
      },
      hachidori: {
        name: 'ハチドリ', r: 1,
        note: '1秒に何十回もはばたいて、空中で止まりながら花のみつを吸う。うしろ向きにも飛べる。',
        zones: ['vine', 'canopyL', 'canopyR'], at: [200, 360, 9],
        chick: ['#6d8f7c', '#dfe6d8'], flap: ['#5f7f8c'],
        art: ({ song, el, pa }) => song({ back: '#1f9a62', belly: '#eef1e6', wing: '#4f6a76', bar: '#7fd6a4', tail: 'fork', tailC: '#27506a', leg: '#3a3436',
          inside: pa('M58 44C68 40 80 42 88 46V60C76 68 62 62 57 52Z', '#d8307a') + '<path d="M62 50q4 3 8 0t8 0M64 56q4 3 8 0t6 0" stroke="#ff86b8" stroke-width="2.2" fill="none"/>' + '<path d="M44 30C52 20 64 18 74 22M38 44C44 40 48 38 54 38" stroke="#6fe0a4" stroke-width="3" fill="none" stroke-linecap="round"/>' + el(75, 33, 3, 2, '#eef1e6'), beakD: 'M79 37.5C98 36 114 38 124 43C112 42 96 42.5 79 43Z', beak: '#25262a' }),
        model({ hex, song, K, paint, ss }) {
          const green = hex('#178a50'), bright = hex('#4fd68a'), pink = hex('#d0246e'), hot = hex('#ff6aa8');
          return song({
            balls: [[0, -0.08, 0, 0.42, 0.38, 0.35], [0.28, 0.36, 0, 0.3, 0.28, 0.28], [-0.34, -0.18, 0, 0.3, 0.19, 0.18]], fur: [0.05, 0.03], zoom: 0.98, view: [-0.16, 0.06], beak: { len: 0.82, r: 0.034, sharp: 0.3, curve: 0.06, up: 0.05, c: hex('#1d1e21') }, eye: { r: 0.05 }, stand: { c: hex('#2c2a2b'), r: 0.016, y: -0.72, hip: [0, -0.4], z: 0.11 }, lid: hex('#3a9a68'),
            wing: { root: [0.1, 0.02], tip: [-0.98, -0.2], spread: 0.27, flight: [hex('#2c3a44'), hex('#374853')], edge: hex('#5d7481'), covert: green, covertEdge: bright }, tail: { root: [-0.5, -0.2], len: 0.5, width: 0.06, fork: 0.35, c: () => [hex('#1c4a52'), hex('#2f7a74')] },
            color: (c) => { const s = ss(0.1, 0.75, Math.sin(c.y * 44 + c.x * 6) * Math.sin(c.z * 40 + 1)); return paint(hex('#e9ede0'), [hex('#7fae8c'), ss(0.24, 0.32, c.z) * 0.6], [green, Math.max(c.B, c.H)], [bright, Math.max(c.B, c.H) * s * 0.4], [pink, ss(0.0, 0.16, c.t) * ss(84, 68, c.a) * ss(4, -4, c.e)], [hot, ss(0.0, 0.16, c.t) * ss(84, 68, c.a) * ss(4, -4, c.e) * s]); },
          });
        },
        voice: ({ rep, soft }) => ({ call: [['チッ', [[0.04, 0, [6.6, 5.6]]]], ['チチチッ', rep(3, [0.035, 0.035, [6.8, 5.8]])]],
          song: [['ブーン チチチチ', [[0.45, 0.04, [0.4, 0.44, 0.4], soft({ am: 45 })], ...rep(6, [0.035, 0.03, [6.9, 5.7]])]]] }),
      },
      tsumebakei: {
        name: 'ツメバケイ', r: 1,
        note: 'ひなの翼にはツメがあり、枝をよじのぼる。葉っぱを食べるので、ちょっと牛のようなにおいがする。',
        zones: ['vine', 'root', 'canopyL'], at: [290, 364, 16],
        chick: ['#6b5142', '#d6a878'], flap: ['#5b3d2a'],
        art: ({ song, el, pa }) => song({ back: '#6d4c35', belly: '#e9c18a', wing: '#553a29', bar: '#f0dcb4', tail: 'long', tailC: '#4a3325', leg: '#5a5450',
          under: '<g fill="none" stroke="#b5622c" stroke-width="3.6" stroke-linecap="round"><path d="M50 24L36 2M56 21L46 -6M62 19L57 -8M68 19L68 -6M46 29L28 12"/></g>' + pa('M-4 80L0 86L8 83L4 77Z', '#f0dcb4'), inside: el(63, 34, 26, 18, '#b5733c') + el(36, 80, 14, 14, '#a8542e') + '<path d="M40 48l8 6M36 54l8 6M46 44l7 5" stroke="#f0dcb4" stroke-width="2.4"/>' + el(72, 37, 13, 10, '#3f8fcf'), over: '<circle cx="69" cy="37" r="5.4" fill="#d9372c"/>', beakD: 'M79 34C88 33 93 39 91 46C87 44 83 46 79 46Z', beak: '#555b60' }),
        model({ hex, bird, V, paint, ss, near, box }) {
          const brown = hex('#523726'), buff = hex('#e3b87c'), rust = hex('#9c4a22'), blue = hex('#2f82c6'), pale = hex('#f0dcb4');
          return bird({
            balls: [[0, -0.08, 0, 0.55, 0.42, 0.4], [0.4, 0.58, 0, 0.23, 0.21, 0.21], [0.29, 0.24, 0, 0.23, 0.36, 0.21], [-0.46, -0.14, 0, 0.35, 0.23, 0.22]], neck: [0.28, 0.14, 0], fur: [0.07, 0.035], zoom: 0.78, view: [0.12, -0.04],
            beak: { len: 0.15, r: 0.065, hook: 0.03, wide: 0.7, c: hex('#4c5358') }, eye: { a: 58, e: 8, r: 0.044, iris: hex('#cf2a20') }, lid: blue, stand: { c: hex('#55504c'), r: 0.032, toe: 1.4 },
            wing: { root: [0.12, 0.02], tip: [-0.86, -0.18], spread: 0.44, flight: [rust, hex('#ab5628')], edge: hex('#c97a45'), inner: brown, innerEdge: pale, covert: brown, covertEdge: pale }, tail: { root: [-0.62, -0.16], dir: [-1, -0.16], len: 1.05, width: 0.1, n: 7, c: () => [hex('#38261c'), hex('#4f3727')], tip: { c: pale, from: 0.86 } },
            extra(m, { hc }) { for (let i = 0; i < 17; i++) { const k = (i % 6) / 2.5 - 1, r = Math.floor(i / 6); m.feather((t) => ({ p: V.add(hc, [0.1 - 0.1 * r - (0.16 + 0.05 * r) * t, 0.15 + (0.44 - 0.07 * r) * t, k * (0.05 + 0.2 * t)]), n: V.norm([-1, 0.3, k * 0.5]) }), 0.017, hex('#b45a24'), { c: hex('#d98a4a'), from: 0.6, both: true }, 1, { c: hex('#38261c'), from: 0.84 }); } },
            trim: (c) => 1 - 0.85 * c.H * near((c.a - 58) / 42, (c.e + 2) / 32, 1),
            color: (c) => { const s = ss(0.5, 0.8, Math.sin(c.a * 0.5 + c.z * 6)); return paint(buff, [rust, ss(-0.1, -0.35, c.x)], [brown, c.B], [pale, c.B * s * ss(-0.1, 0.3, c.t)], [hex('#a5622f'), ss(0.3, 0.6, c.t) * 0.8], [blue, ss(0.5, 0.75, c.t) * near((c.a - 58) / 42, (c.e + 2) / 32, 1)]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['グェッ', [[0.15, 0, [0.9, 0.7], raw({ am: 48 })]]], ['フシュー', [[0.34, 0, [2.6, 2.1], raw({ am: 130, v: 0.5 })]]]],
          song: [['グェッグェッ フゴフゴ', [...rep(3, [0.14, 0.08, [0.95, 0.7], raw({ am: 48 })]), ...rep(3, [0.1, 0.05, [0.5, 0.42], reed({ am: 30 })])]]] }),
      },
      ketsaru: {
        name: 'ケツァール', r: 2,
        note: '世界一美しいといわれる鳥のひとつ。オスのかざり羽は1メートル近くにもなり、昔の王がかんむりに使った。',
        zones: ['canopyL', 'canopyR'], at: [110, 222, 15.5],
        chick: ['#8a7f5c', '#d9c79a'], flap: ['#0c7f62'],
        art: ({ song, el, pa }) => song({ back: '#12a072', belly: '#d3262c', wing: '#0c8463', bar: '#6fe0b0', tail: 'mid', tailC: '#f1f4f2', leg: '#7c7a66',
          under: '<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M30 66C10 74 -6 92 -14 122" stroke="#0f9a78"/><path d="M32 72C16 82 6 98 4 126" stroke="#27b98a"/></g>' + pa('M46 30C42 14 56 4 70 8C80 11 84 18 82 28Z', '#17ab78'),
          inside: pa('M30 40V60C46 72 66 66 90 58V10H30Z', '#14a474') + '<path d="M50 30q4 5 8 0t8 0M44 42q4 5 8 0t8 0M46 53q4 5 8 0t8 0t8 0" stroke="#5fdcab" stroke-width="2.4" fill="none"/>', beakD: 'M79 35C86 34 91 38 90 44C86 43 83 45 79 45Z', beak: '#f2c93c' }),
        model({ hex, parrot, V, onSurface, DEG, paint, ss, WHITE }) {
          const green = hex('#0c8a60'), bright = hex('#3fd69c'), red = hex('#bf1a20'), teal = hex('#0f7f86');
          return parrot({
            zoom: 0.64, view: [0.16, 0.42], fur: [0.09, 0.075], beak: { len: 0.12, r: 0.062, hook: 0.03, c: hex('#ecc02f') }, eye: { r: 0.05 }, stand: { c: hex('#77745f') }, lid: hex('#1c8a66'),
            wing: { flight: [hex('#17221f'), hex('#1e2c28')], edge: hex('#2f4a42'), covert: [green, hex('#0e9468')], covertEdge: bright }, tail: { len: 0.66, width: 0.08, c: (a) => (a > 0.4 ? [WHITE] : [hex('#1a2422')]) },
            extra(m, { f, hc }) { // こしから長くたれるかざり羽と、丸いかんむり
              for (let i = 0; i < 4; i++) { const s = i % 2 ? 1 : -1, L = i < 2 ? 2.0 : 1.4; m.feather((t) => ({ p: [-0.36 - 0.5 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 9 + i), -0.42 - L * t * (0.4 + 0.6 * t), s * (0.06 + 0.14 * t)], n: V.norm([-1, 0.35, s * 0.3]) }), 0.07, i < 2 ? green : teal, { c: bright, from: 0.5, both: true }, -1); }
              for (let r = 0; r < 17; r++) for (let i = 0; i < 17; i++) { // ひたいから首のうしろまで、短い羽を毛並みのように立てる
                const a = (24 + r * 7.5 + (i % 2) * 3.7) * DEG, k = (i - 8) / 8, b = k * 50 * DEG, d = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)], o = onSurface(f, V.add(hc, d, 0.33), -0.01), L = 0.172 - 0.05 * k * k + 0.007 * ((i * 5 + r * 3) % 4 - 1.5);
                m.feather((t) => ({ p: V.add(o, [d[0] * L * t - 0.05 * t * t, d[1] * L * t, d[2] * L * t]), n: V.norm([-d[1], d[0], ((i + r) % 3 - 1) * 0.8]) }), 0.017, hex('#17a06c'), { c: hex('#2fbd80'), from: 0.5, both: true }, 1, { c: hex('#5fae45'), from: 0.86 });
              }
            },
            color: (c) => { const s = ss(0.1, 0.8, Math.sin(c.y * 36 + Math.sin(c.z * 18) * 1.3)); const g = Math.max(ss(0.02, 0.1, c.y), ss(0.1, -0.05, c.x) * ss(-0.5, -0.3, c.y), c.H); return paint(red, [hex('#dc4040'), s * 0.35], [green, g], [bright, g * s * 0.55]); },
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['クワッ', [[0.13, 0, [1.1, 1.4, 1], reed()]]], ['ホゥ', [[0.24, 0, [1.05, 1.25, 1.1], soft()]]]],
          song: [['クォー クゥー クォー クゥー', rep(2, [0.3, 0.1, [1.05, 1.3, 1.15], soft()], [0.28, 0.14, [0.95, 1.05, 0.9], soft()])]] }),
      },
      yashioumu: {
        name: 'ヤシオウム', r: 2,
        note: '黒い大きなオウム。オスは木の枝をバチのように足で持ち、木をたたいて音を鳴らす。',
        zones: ['canopyR', 'root', 'canopyL'], at: [640, 232, 18],
        chick: ['#55575d', '#8b8c92'], flap: ['#26282e'],
        art: ({ song, el, pa }) => song({ back: '#3a3d45', belly: '#444750', wing: '#2b2d34', bar: '#565a65', tail: 'mid', tailC: '#26282e', leg: '#4d4f55',
          under: '<g fill="none" stroke="#2f3138" stroke-width="5" stroke-linecap="round"><path d="M68 20C66 4 56 -10 42 -16"/><path d="M62 20C58 6 48 -4 34 -8"/><path d="M56 23C50 12 40 4 27 2"/><path d="M50 28C44 19 34 13 23 13"/></g>', inside: '<path d="M50 62q5 3 10 0t10 0M48 72q5 3 10 0t10 0t10 0" stroke="#5a5e69" stroke-width="2.4" fill="none"/>' + el(75, 44, 13, 9, '#d8343a'),
          beakD: 'M77 25C100 24 108 42 97 63C92 52 87 53 79 52Q71 38 77 25Z', beak: '#24262b' }) + el(84, 52, 3.4, 2.6, '#d8343a'),
        model({ hex, parrot, V, paint, ss, near }) {
          const slate = hex('#34373f'), dark = hex('#1f2127'), pale = hex('#575b66'), red = hex('#cc2430');
          return parrot({
            zoom: 0.8, view: [0.04, -0.06], beak: { len: 0.24, r: 0.175, hook: 0.26, curve: 0.08, c: hex('#25272c') }, eye: { a: 56, e: 14, r: 0.046, iris: hex('#3a2418') }, stand: { c: hex('#45474c'), r: 0.036, toe: 1.45 }, lid: hex('#a8323a'),
            wing: { flight: [dark, hex('#282b32')], edge: pale, covert: slate, covertEdge: pale }, tail: { len: 0.66, width: 0.095, c: () => [dark, slate] },
            extra(m, { hc }) { for (let i = 0; i < 15; i++) { const k = i / 14, s = (i % 3 - 1) * 0.045; m.feather((t) => ({ p: V.add(hc, [0.14 - 0.34 * k - (0.18 + 0.24 * k) * t - 0.18 * t * t, 0.27 - 0.07 * k + (0.78 - 0.42 * k) * t - 0.04 * t * t, s * (1 + 1.6 * t)]), n: V.norm([-1, 0.4, s * 8]) }), 0.036, dark, { c: pale, from: 0.6, both: true }, 1); } },
            trim: (c) => 1 - 0.9 * c.H * near((c.a - 48) / 28, (c.e + 14) / 20, 1),
            color: (c) => paint(slate, [pale, ss(0.2, 0.8, Math.sin(c.y * 30 + Math.sin(c.z * 16) * 1.5)) * 0.4], [dark, c.H * ss(16, 34, c.e) * 0.7], [red, c.H * near((c.a - 48) / 28, (c.e + 14) / 20, 1)]),
          });
        },
        voice: ({ reed, raw, rep, soft }) => ({ call: [['ヒューイ', [[0.34, 0, [1.3, 1.5, 2.3], soft()]]], ['ギャッ', [[0.14, 0, [1.2, 1.6, 1], raw({ am: 55 })]]]],
          song: [['コンコンコン ヒューイッ', [...rep(5, [0.04, 0.14, [0.75, 0.5], reed()]), [0.42, 0, [1.2, 1.5, 2.5, 2.2], soft()]]]] }),
      },
      kotodori: {
        name: 'コトドリ', r: 2,
        note: 'オスの尾は、たて琴のような形。ほかの鳥の声や、カメラの音までまねる、ものまね名人。',
        zones: ['fernB', 'fernF', 'root'], at: [200, 484, 17],
        chick: ['#8b7460', '#cdb9a2'], flap: ['#6a4a35'],
        art: ({ song, pa }) => song({ back: '#7d6352', belly: '#a89788', wing: '#6b4833', bar: '#94694a', tail: 'none', leg: '#4d4744',
          under: '<g fill="none" stroke-linecap="round"><path d="M32 66C20 50 14 30 18 8M32 68C14 56 2 40 -2 18M32 70C10 66 -8 54 -18 34M32 66C26 48 26 28 32 6" stroke="#d8cfc4" stroke-width="2.4"/><path d="M34 66C24 44 32 22 40 8C46 -4 38 -14 30 -8" stroke="#94613a" stroke-width="7"/><path d="M32 72C8 74 -16 62 -26 44C-32 32 -26 20 -18 26" stroke="#94613a" stroke-width="7"/><path d="M29 38l8 3M31 26l7 4M4 73l4 -8M-9 67l6 -6M-19 57l7 -4" stroke="#f0dfc6" stroke-width="2.6"/></g>',
          inside: pa('M60 46C68 42 80 44 88 48V56C78 60 66 58 60 52Z', '#a5653c'), beakD: 'M79 37L95 41L79 45Z', beak: '#3c3a3a' }),
        model({ hex, bird, V, paint, ss, box }) {
          const brown = hex('#6b5344'), grey = hex('#96877a'), rust = hex('#8a4a28'), silver = hex('#dcd3c6');
          return bird({
            balls: [[0, -0.06, 0, 0.55, 0.4, 0.38], [0.44, 0.52, 0, 0.23, 0.2, 0.2], [0.32, 0.22, 0, 0.23, 0.32, 0.22], [-0.44, -0.06, 0, 0.32, 0.24, 0.23]], neck: [0.3, 0.14, 0], fur: [0.07, 0.04], zoom: 0.68, view: [0.24, -0.2],
            beak: { len: 0.24, r: 0.046, c: hex('#333132') }, eye: { a: 58, e: 8, r: 0.046 }, lid: hex('#8d7c70'), stand: { on: 'rock', y: -0.96, c: hex('#3f3b39'), r: 0.032, toe: 1.7, hip: [0, -0.42], thigh: 0.03, rock: hex('#5f7a4c') },
            wing: { root: [0.12, 0.02], tip: [-0.72, -0.14], spread: 0.4, flight: [rust, hex('#96522d')], edge: hex('#b5754a'), covert: hex('#72503a'), covertEdge: hex('#96694c') }, tail: { root: [-0.6, 0.02], dir: [-1, 0.5], len: 0.55, width: 0.05, n: 7, c: () => [hex('#5d4636'), grey] },
            extra(m) { // たて琴の形の尾。外がわの2枚は先がくるりと巻き、内がわは糸のように細い
              for (const s of [-1, 1]) m.feather((t) => ({ p: [-0.58 - 0.62 * Math.sin(t * 1.7), 0.02 + 1.55 * t - 0.25 * Math.max(0, t - 0.8) * 5 * t, s * (0.06 + 0.72 * Math.sin(t * 2.2) + 0.55 * Math.max(0, t - 0.72))], n: V.norm([1, 0.4, 0]) }), 0.095, hex('#9a6238'), { c: silver, from: 0.45, side: s }, -1, { c: hex('#2c211b'), from: 0.88 });
              for (let i = 0; i < 14; i++) { const k = i / 6.5 - 1; m.feather((t) => ({ p: [-0.58 - 0.75 * Math.sin(t * 1.6), 0.03 + (1.5 - 0.2 * k * k) * t, k * (0.08 + 0.6 * t) + 0.02 * Math.sin(t * 14 + i)], n: V.norm([1, 0.4, 0]) }), 0.024, silver, { c: hex('#b9ada0'), from: 0.4, both: true }, -1); }
            },
            color: (c) => paint(grey, [brown, c.B], [hex('#7a6557'), c.H * 0.7], [rust, box(c.t, 0.3, 0.8, 0.1) * ss(74, 50, c.a) * ss(2, -10, c.e) * 0.9]),
          });
        },
        voice: ({ rep, raw, soft, reed }) => ({ call: [['ピィッ', [[0.18, 0, [2.6, 3.6, 2.4]]]], ['カシャッ', [[0.03, 0.05, [5, 3], raw({ am: 120 })], [0.05, 0, [3.6, 2.4], raw({ am: 130 })]]]],
          song: [['ホーホケキョ カシャッ チュイチュイ', [[0.45, 0.02, [1.7, 1.72], soft()], [0.09, 0.02, [2.2, 3.6]], [0.12, 0.12, [3.4, 2.2]], [0.03, 0.05, [5, 3], raw({ am: 120 })], [0.05, 0.12, [3.6, 2.4], raw({ am: 130 })], ...rep(4, [0.08, 0.04, [3.2, 4.8]])]], ['ブルルル ピューイ', [[0.4, 0.06, [0.5, 0.6], reed({ am: 28 })], [0.4, 0, [1.8, 2, 3.4]]]]] }),
      },
      hikuidori: {
        name: 'ヒクイドリ', r: 3,
        note: '頭にかぶとのようなトサカをもつ、飛べない大きな鳥。のどの赤い肉が、火を食べたように見えるのでこの名がついた。',
        zones: ['fernB', 'fernF'], at: [400, 580, 22], runs: true, // 飛べない鳥
        chick: ['#a37a4a', '#ead2a0'], flap: ['#1d1c20', -6, 8],
        art: ({ el, pa, eye }) => `<path d="M38 72L36 94M54 72L56 94M28 96.5H42M48 96.5H63" stroke="#7d8272" stroke-width="5" stroke-linecap="round" fill="none"/>
      ${pa('M4 62C2 40 26 28 46 32C64 34 74 46 70 62C66 78 48 84 32 81C14 80 5 76 4 62Z', '#1f1e23')}<path d="M8 66L2 78M16 72L11 85M26 76L23 88M38 78L38 89M50 77L53 87M62 70L67 79M20 44C28 38 38 38 46 42M16 56C28 48 42 50 52 56M26 66C36 62 46 62 56 68" stroke="#3a3942" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M60 46C74 42 68 28 72 14" stroke="#2467b8" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M57 45C67 40 64 30 66 22" stroke="#e0502e" stroke-width="4" fill="none" stroke-linecap="round"/>${pa('M71 30C76 33 78 42 74 50C70 46 69 38 71 30ZM77 29C82 32 84 38 81 45C77 42 76 35 77 29Z', '#e2322c')}
      ${el(75, 11, 9, 8, '#3d8fd0')}${pa('M66 8C64 -10 74 -20 82 -10C86 -4 86 2 84 6Z', '#a3855c')}${pa('M80 8L100 14L80 17Z', '#4a4640')}${eye(77, 10, 2.9)}`,
        model({ hex, bird, V, K, KIND, paint, ss, box }) {
          const neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.17 - 0.06 * Math.min(1, t * 1.5); return [0.44 + 0.13 * Math.sin(t * 2.4), 0.2 + 0.68 * t, 0, r, 0.13, r]; }), blue = hex('#1f5fb4'), sky = hex('#4aa0dc'), red = hex('#d8261c');
          return bird({
            balls: [[-0.04, 0.02, 0, 0.6, 0.42, 0.42], [0.58, 0.95, 0, 0.17, 0.13, 0.125], [-0.46, -0.04, 0, 0.36, 0.34, 0.32], ...neckBalls], neck: [0.46, 0.26, 0], k: 0.14, fur: [0.17, 0.02], cell: 0.034, zoom: 0.76, view: [-0.02, 0.0], yaw: -0.66, lid: sky,
            beak: { len: 0.3, r: 0.055, hook: 0.03, sharp: 0.55, e: -6, c: hex('#45413a') }, eye: { a: 58, e: 8, r: 0.034, iris: hex('#8a4a1c') }, stand: { on: 'rock', y: -1.24, hip: [-0.02, -0.26], z: 0.17, x: 0.02, r: 0.05, toe: 1.7, thigh: 0.09, c: hex('#777c6a'), rock: hex('#5f7a4c') },
            extra(m, { hc }) { // かぶとのようなトサカと、のどにたれる赤い肉
              m.grid(24, 14, (u, t) => { const w = u * Math.PI * 2, h = t * Math.PI / 2, x = Math.cos(w) * Math.cos(h), z = Math.sin(w) * Math.cos(h), y = Math.sin(h); return { p: V.add(hc, [-0.02 + 0.16 * x - 0.06 * y, 0.05 + 0.36 * y, 0.055 * z]), n: V.norm([x, y * 0.6, z * 3]), c: V.mix(hex('#8d7049'), hex('#5a4630'), y), uv: [u, t], kind: KIND.beak, bone: 1 }; });
              for (const s of [-1, 1]) m.tube(Array.from({ length: 11 }, (_, i) => { const t = i / 10; return V.add(hc, [0.115 + 0.03 * Math.sin(t * 3), -0.1 - 0.34 * t, s * (0.055 + 0.02 * t)]); }), (t) => 0.042 * Math.sin(Math.PI * (0.12 + 0.86 * t)) + 0.002, red, KIND.ring, 1, 10);
            },
            color: (c) => paint(hex('#1a191d'), [hex('#34323a'), ss(0.5, 0.9, Math.sin(c.z * 26 + c.x * 7)) * 0.7], [blue, ss(0.12, 0.26, c.t)], [red, box(c.t, 0.1, 0.62, 0.08) * ss(104, 135, c.a)], [sky, ss(0.72, 0.92, c.t)], [K, ss(0.09, 0.05, c.eye) * 0.6]),
          });
        },
        voice: ({ soft, reed, raw }) => ({ call: [['ブオッ', [[0.28, 0, [0.38, 0.44, 0.36], reed({ am: 22 })]]], ['フシュッ', [[0.16, 0, [1.8, 1.3], raw({ am: 120, v: 0.5 })]]]],
          song: [['ブォーン ブォーン', [[0.7, 0.15, [0.37, 0.42, 0.36], reed({ am: 18 })], [0.85, 0, [0.36, 0.4, 0.36], soft({ am: 16 })]]]] }),
      },
      ougiwashi: {
        name: 'オウギワシ', r: 3,
        note: '森でいちばん強いワシ。クマのツメほどもある太いかぎづめで、サルやナマケモノをつかまえる。',
        zones: ['canopyL', 'canopyR', 'root'], at: [650, 392, 19],
        chick: ['#e6e8e8', '#fff'], flap: ['#33383f'],
        art: ({ song, el, pa }) => song({ back: '#4b525b', belly: '#f6f6f3', wing: '#353b43', bar: '#6a737e', tail: 'long', tailC: '#565e68', leg: '#eebc38',
          under: pa('M54 24L32 -2L52 12L50 -10L66 16L74 -8L76 18Z', '#3a4048'), inside: el(64, 34, 30, 19, '#c3c8cc') + pa('M36 48C52 58 72 58 88 50V64C72 72 52 68 38 60Z', '#343a42') + '<path d="M56 82h14M58 88h12" stroke="#7a828b" stroke-width="2.4"/>', over: '<path d="M58 31L76 34" stroke="#4b525b" stroke-width="3.4" stroke-linecap="round"/><path d="M12 72l5 7M20 68l5 8" stroke="#c3c8cc" stroke-width="3"/>', beakD: 'M77 30C91 28 98 38 95 53C90 45 85 47 77 47Z', beak: '#2f3338' }),
        model: ({ hex, build, V, ss, paint, box }) => { const slate = hex('#3b424b'), ash = hex('#aeb5ba'), white = hex('#f2f2ee'); return build.inuwashi({ brown: slate, dark: hex('#262b32'), covertEdge: hex('#6d7782'),
          crest(m, hc) { for (let i = 0; i < 14; i++) { const k = (i % 7) / 3 - 1, r = i > 6 ? 1 : 0; m.feather((t) => ({ p: V.add(hc, [-0.06 - 0.09 * r - 0.2 * t, 0.18 - 0.05 * r + (0.34 - 0.1 * r - 0.06 * (1 - Math.abs(k))) * t, k * (0.13 + 0.2 * t)]), n: V.norm([-1, 0.4, k * 0.4]) }), 0.05, hex('#4a525c'), { c: ash, from: 0.7, both: true }, 1, { c: hex('#262b32'), from: 0.8 }); } },
          more: { zoom: 0.86, view: [0.06, -0.02], beak: { len: 0.2, r: 0.115, hook: 0.16, curve: 0.05, sharp: 0.45, wide: 0.66, c: hex('#2c3036'), e: -8 }, lid: hex('#8c949a'), eye: { a: 48, e: 9, r: 0.05, iris: hex('#a8a49a') }, stand: { y: -0.94, br: 0.1, hip: [0.02, -0.5], z: 0.17, r: 0.056, toe: 1.8, c: hex('#e2ac30'), thigh: 0.08 },
            wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [hex('#262b32'), hex('#2f353d')], edge: hex('#59626d'), covert: [slate, hex('#444c56')], covertEdge: hex('#7a848f') },
            tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.76, width: 0.1, c: () => [hex('#4d5560'), hex('#8b949d')], tip: { c: hex('#262b32'), from: 0.76, to: 0.9 } },
            color: (c) => paint(white, [ash, ss(-0.45, -0.6, c.y) * ss(0.4, 0.8, Math.sin(c.y * 60)) * 0.8], [slate, ss(0.06, -0.1, c.x)], [slate, box(c.t, -0.42, 0.05, 0.08)], [ash, ss(0.05, 0.25, c.t)], [hex('#8a9299'), c.H * ss(16, 40, c.e) * 0.7]) } }); },
        voice: ({ soft, rep, raw }) => ({ call: [['クィー', [[0.3, 0, [1.8, 2.4, 1.9], soft()]]], ['カッ', [[0.09, 0, [1.3, 0.95], raw({ am: 55 })]]]],
          song: [['ウィーーー クィークィー', [[0.6, 0.1, [1.7, 2.5, 2.3, 1.7], soft()], ...rep(2, [0.26, 0.09, [1.9, 2.5, 1.8], soft()])]]] }),
      },
      kazarifuuchou: {
        name: 'アカカザリフウチョウ', r: 3,
        note: 'ニューギニアの森の「極楽鳥」。オスは赤いかざり羽をふわりと広げ、枝の上でおどる。',
        zones: ['canopyL', 'canopyR', 'vine'], at: [520, 226, 16],
        chick: ['#8a5a44', '#d6a27c'], flap: ['#7a3420'],
        art: ({ song, el, pa }) => song({ back: '#8c3f26', belly: '#a65a3c', wing: '#7a3420', bar: '#b8694a', tail: 'none', leg: '#9a7f8c',
          under: `<g fill="none" stroke-linecap="round">${[[-20, 40, '#f0662f'], [-28, 52, '#e2432a'], [-32, 66, '#f58a4a'], [-30, 80, '#e2432a'], [-22, 92, '#f0662f'], [-10, 100, '#f58a4a']].map(([x, y, c]) => `<path d="M34 70C16 ${(y + 40) / 2} -4 ${y - 12} ${x} ${y}" stroke="${c}" stroke-width="6.5" stroke-opacity=".9"/>`).join('')}<path d="M32 74C8 96 -18 98 -40 112M32 70C6 76 -20 40 -42 34" stroke="#3b2620" stroke-width="1.8"/></g>`,
          inside: el(64, 32, 30, 20, '#f7c52e') + pa('M58 44C68 40 80 42 88 44V58C76 62 62 60 56 52Z', '#127a4e') + '<path d="M50 53C62 60 76 60 88 56" stroke="#f7c52e" stroke-width="3" fill="none"/>' + el(66, 66, 26, 8, '#5a2618'), beakD: 'M79 35L95 41L79 46Z', beak: '#8fb0c4' }),
        model({ hex, song, V, paint, ss, box, KIND }) {
          const maroon = hex('#702c18'), yellow = hex('#f2b81e'), green = hex('#0d6a40'), red = hex('#dd3c1c'), orange = hex('#f58038');
          return song({
            beak: { len: 0.25, r: 0.05, c: hex('#86a9be') }, eye: { iris: hex('#e8c83a') }, stand: { c: hex('#8d7480'), r: 0.027, toe: 1.25 }, lid: hex('#e8b428'), zoom: 0.72, view: [0.32, -0.02],
            wing: { flight: [hex('#5c2415'), hex('#6a2b19')], edge: hex('#a35336'), covert: maroon, covertEdge: hex('#a35336') }, tail: { len: 0.6, c: () => [hex('#5c2415'), hex('#7d3a22')] },
            extra(m) { // わきから流れるように広がるかざり羽と、針金のような2本の尾
              for (let i = 0; i < 44; i++) { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2) / 21, q = (i * 0.618) % 1; m.feather((t) => ({ p: [-0.42 - (1.2 + 0.35 * q) * t, -0.08 + (1.35 - 1.5 * k) * Math.sin(t * 1.9) * 0.62 - 0.62 * t * t * (0.5 + 0.5 * k), s * (0.1 + (0.12 + 0.42 * q) * t)], n: V.norm([0.3, 1, s * (0.6 - q)]) }), 0.05, i % 3 ? red : orange, { c: orange, from: 0.5, both: true }, -1, { c: hex('#f9b48a'), from: 0.86 }); }
              for (const s of [-1, 1]) m.tube(Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [-0.5 - 1.75 * t, -0.2 - 0.55 * Math.sin(t * 2.4), s * (0.04 + 0.5 * t * t)]; }), () => 0.009, hex('#2c1a14'), KIND.ring, -1, 6);
            },
            color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.z * 26) * Math.sin(c.y * 26)); return paint(hex('#96492f'), [maroon, c.B], [hex('#431a10'), box(c.y, 0.02, 0.16, 0.06) * ss(0, 0.15, c.x) * 0.9], [yellow, ss(0.0, 0.16, c.t)], [green, ss(0.08, 0.22, c.t) * ss(76, 62, c.a) * ss(-4, -12, c.e)], [hex('#2fae74'), ss(0.08, 0.22, c.t) * ss(76, 62, c.a) * ss(-4, -12, c.e) * s * 0.7], [hex('#1f2a22'), c.H * ss(34, 22, c.a) * ss(26, 14, c.e)]); },
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['ワウッ', [[0.18, 0, [1, 1.6, 1.1], reed({ am: 34 })]]], ['クァッ', [[0.12, 0, [1.5, 1.9, 1.2], raw({ am: 55 })]]]],
          song: [['ワウワウワウ ワーーッ', [...[0, 1, 2, 3].map((i) => [0.17, 0.06, [1 + i * 0.12, 1.6 + i * 0.16, 1.1 + i * 0.1], reed({ am: 34 })]), [0.6, 0, [1.7, 2.3, 2.1, 1.5], raw({ am: 42 })]]]] }),
      },
      ketsarukoatoru: {
        name: 'ケツァルコアトル', r: 4,
        note: '中央アメリカの神話に出てくる「羽毛のあるヘビ」。風をはこび、人にトウモロコシをあたえたという。',
        zones: ['canopyL', 'canopyR', 'fernF'], at: [150, 584, 20],
        chick: ['#4fb48c', '#f3d68a'], flap: ['#0f8f6c'],
        art: ({ song, el, pa }) => `<circle cx="48" cy="48" r="50" fill="#8ff0c8" fill-opacity=".22"/><g fill="none" stroke-linecap="round"><path d="M32 72C10 88 -20 84 -22 62C-23 46 -4 42 -4 56C-4 64 -12 66 -14 60" stroke="#12875f" stroke-width="12"/><path d="M32 72C10 88 -20 84 -22 62C-23 46 -4 42 -4 56" stroke="#f2c84a" stroke-width="4" stroke-dasharray="1 9"/></g>
      ${[[-150, '#d8352c'], [-125, '#f2c84a'], [-100, '#16a87c'], [-75, '#d8352c'], [-50, '#f2c84a'], [-175, '#16a87c']].map(([a, c]) => `<g transform="translate(60 34) rotate(${a + 90})"><path d="M0 0C-8 -18 -6 -38 0 -48C6 -38 8 -18 0 0Z" fill="${c}"/><circle cx="0" cy="-39" r="2.8" fill="#fff3c0"/></g>`).join('')}`
          + song({ back: '#12936c', belly: '#d8352c', wing: '#0f7f68', bar: '#f2c84a', tail: 'none', leg: '#d8a832', inside: `<g stroke="#5fe0ae" stroke-width="2.4" fill="none">${[[44, 40], [52, 32], [40, 52], [62, 26]].map(([x, y]) => `<path d="M${x} ${y}q4 5 8 0"/>`).join('')}</g><path d="M50 64q6 5 12 0t12 0t12 0M48 74q6 5 12 0t12 0t12 0M50 84q6 5 12 0t12 0" stroke="#f2c84a" stroke-width="2.6" fill="none"/>${el(72, 39, 14, 9, '#f2c84a')}`,
            over: '<circle cx="69" cy="37" r="5.6" fill="#d8352c"/><path d="M56 29L78 32" stroke="#0b5a46" stroke-width="3.6" stroke-linecap="round"/>', beakD: 'M78 31C92 28 100 38 97 52C92 45 86 47 78 47Z', beak: '#e8b02c' }),
        model({ hex, song, V, KIND, serpent, paint, ss }) {
          const jade = hex('#0f8a62'), bright = hex('#4fe0aa'), gold = hex('#f0be34'), red = hex('#c9241c'), deep = hex('#0a5c48');
          return song({
            zoom: 0.66, view: [0.26, -0.1], beak: { len: 0.27, r: 0.095, hook: 0.1, curve: 0.04, sharp: 0.5, wide: 0.7, c: hex('#e6ac28') }, eye: { r: 0.056, iris: hex('#e8481c'), ring: gold }, stand: { c: hex('#d09c2a'), r: 0.032, toe: 1.35 }, lid: gold,
            wing: { flight: [deep, hex('#0d7058')], edge: hex('#3fc89a'), inner: [red, gold], innerEdge: hex('#fff0b0'), covert: [jade, hex('#129a70')], covertEdge: gold, bar: 1, barColor: hex('#fff0b0') }, tail: { len: 0.5, c: () => [jade, bright] },
            extra(m, { hc }) { // 頭をかざる羽の輪と、羽の生えたヘビの体
              for (let i = 0; i < 22; i++) { const r = i > 10 ? 1 : 0, k = (i % 11) / 5 - 1, w = k * 1.75, L = r ? 0.36 : 0.62; m.feather((t) => ({ p: V.add(hc, [-0.1 - 0.05 * r - 0.3 * t * (1 - 0.3 * r), (0.16 + L * t) * Math.cos(w), (0.16 + L * t) * Math.sin(w)]), n: V.norm([-1, 0.3 * Math.cos(w), 0.3 * Math.sin(w)]) }), r ? 0.06 : 0.075, [jade, red, gold][(i + r) % 3], { c: bright, from: 0.55, both: true }, 1, { c: gold, from: 0.82 }); }
              const P = [[-0.4, -0.12, 0], [-0.78, -0.2, 0], [-1.2, -0.3, 0.05], [-1.62, -0.08, 0.1], [-1.66, 0.36, 0.05], [-1.3, 0.6, -0.05], [-1.02, 0.4, -0.1], [-1.14, 0.18, -0.08]];
              const S = serpent(m, P, (t) => 0.19 - 0.13 * t, (t, u) => (Math.sin(t * 90) * Math.sin(u * Math.PI * 12) > 0.35 ? gold : u > 0.5 ? red : jade));
              for (let i = 0; i < 18; i++) { const t0 = 0.16 + i * 0.043, p = S.at(t0), [, up] = S.frame(t0); m.feather((t) => ({ p: V.add(V.add(p, up, -(0.1 + 0.26 * t)), [-0.05 * t, 0, (i % 2 ? 1 : -1) * 0.1 * t]), n: V.norm([0, 0.2, 1]) }), 0.045, [jade, gold, red][i % 3], { c: bright, from: 0.6, both: true }, -1); }
              for (let i = 0; i < 7; i++) { const a = i / 6 * 2 - 1, p = S.at(0.98); m.feather((t) => ({ p: V.add(p, [0.34 * t, -0.3 * t * (1 - Math.abs(a) * 0.4), a * 0.26 * t]), n: V.norm([0.5, 1, a]) }), 0.055, i % 2 ? red : jade, { c: gold, from: 0.6, both: true }, -1); }
            },
            color: (c) => { const s = ss(0.35, 0.75, Math.sin(c.y * 34 + Math.abs(Math.sin(c.z * 15 + c.x * 5)) * 1.6)); return paint(red, [gold, s * 0.85], [jade, Math.max(c.B, c.H)], [bright, Math.max(c.B, c.H) * s * 0.6], [gold, c.H * ss(0.13, 0.09, c.eye)]); },
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['ヒュオッ', [[0.26, 0, [1, 2.2, 1.3], soft({ fm: [9, 0.05] })]]], ['シャララ', rep(5, [0.05, 0.03, [5.4, 4.2]])]],
          song: [['ヒュオオー シャララララ', [[0.8, 0.08, [0.8, 1.6, 2.3, 1.4], soft({ fm: [6, 0.04] })], ...rep(8, [0.05, 0.03, [5.6, 4.2]]), [0.4, 0, [2.2, 1.1], reed({ am: 18 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
