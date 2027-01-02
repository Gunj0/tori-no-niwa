/* こうようのもり：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'こうようのもり', base: 7800,
    eggs: [
      { id: 'kaede', name: 'カエデのもりのたまご', cost: 2e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#f2c27a', spot: '#c8502e' },
      { id: 'kaminari', name: 'いなずまのたまご', legend: true, cost: 1e10, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#33406e', spot: '#ffd94a' },
    ],
    feeder: { at: [57, 93], roof: ['#a8432c', '#d9762e'], food: ({ acorn }) => acorn },
    ground: ['ochibaB', 'ochibaF'], water: ['mizuumi'],
    zones: ({ between }) => ({
      kaedeUp: (r) => [between(r, 490, 700), 214],
      kaedeLow: (r) => [between(r, 510, 700), 338],
      kareki: (r) => [between(r, 90, 200), 248],
      ochibaB: (r) => [between(r, 180, 520), between(r, 478, 492)],
      ochibaF: (r) => [between(r, 80, 490), between(r, 568, 588)],
      mizuumi: (r) => [between(r, 90, 400), between(r, 418, 436)],
    }),
    /* 赤や黄色の森と、静かな湖。色は style.css の .mo1〜.mo4 が時間帯でかわる */
    scene: ({ wrap, cloud, leaf, tuft }) => {
      const crown = (x, y, r, c) => `${leaf(x, y, r, c)}${leaf(x - r * 0.7, y + r * 0.45, r * 0.66, c)}${leaf(x + r * 0.7, y + r * 0.45, r * 0.66, c)}`;
      const fir = (x, y, s) => `<path class="l1" d="M${x} ${y - 96 * s}L${x + 20 * s} ${y - 56 * s}H${x + 11 * s}L${x + 28 * s} ${y - 26 * s}H${x + 14 * s}L${x + 34 * s} ${y}H${x - 34 * s}L${x - 14 * s} ${y - 26 * s}H${x - 28 * s}L${x - 11 * s} ${y - 56 * s}H${x - 20 * s}Z"/>`;
      const maple = (x, y, s, c, r = 0) => `<path class="${c}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 -11L3 -5L7 -7L6 -1L11 0L6 4L7 8L1 6L0 12L-1 6L-7 8L-6 4L-11 0L-6 -1L-7 -7L-3 -5Z"/>`;
      return wrap(`<circle class="sun" cx="330" cy="96" r="32"/>${cloud(150, 70, 0.8)}${cloud(400, 150, 0.6)}
    <path class="hill1" d="M0 290C80 220 170 210 260 262C340 200 440 190 540 258C640 220 720 226 800 260V420H0Z"/>
    ${[[20, 330, 40, 'mo3'], [90, 322, 44, 'mo1'], [176, 330, 38, 'mo2'], [248, 324, 42, 'mo4'], [330, 328, 40, 'mo1'], [404, 322, 44, 'mo3'], [480, 330, 40, 'mo2'], [556, 322, 46, 'mo1'], [640, 326, 42, 'mo4'], [720, 322, 46, 'mo2'], [790, 330, 40, 'mo3']].map((a) => crown(...a)).join('')}
    ${fir(52, 378, 0.9)}${fir(212, 376, 1)}${fir(292, 376, 0.8)}${fir(446, 378, 1)}${fir(520, 376, 0.8)}
    <path class="hill2" d="M0 370C160 360 360 372 560 366C660 364 740 368 800 366V470H0Z"/><path class="pond" d="M0 386C130 374 340 376 450 392C540 408 500 436 430 448C300 470 130 470 0 462Z"/><path class="ripple" d="M60 404h56M190 396h40M300 412h60M130 440h44M260 446h52M390 428h34"/>
    ${[[30, 398], [84, 394], [226, 398], [330, 396]].map(([x, y]) => `<ellipse class="mo1" opacity=".35" cx="${x}" cy="${y}" rx="26" ry="5"/>`).join('')}
    <path class="ground" d="M0 462C130 466 300 462 430 448C540 430 680 430 800 424V600H0Z"/><path class="mo4" opacity=".5" d="M420 470C520 450 660 446 800 446V500C680 520 520 510 420 470ZM0 556C120 540 250 548 340 566C250 590 110 590 0 586Z"/>
    <g class="bark"><path d="M26 600C40 520 40 380 30 214L42 190L52 218L62 196L70 226C66 380 70 520 92 600Z"/><path d="M58 254C100 244 160 244 214 247C221 247 221 256 214 257C160 260 104 264 62 276Z"/></g><path class="crack" d="M44 250C50 340 46 440 52 540M58 300C62 360 58 400 64 450"/>
    <g class="bark"><path d="M800 0H742C748 160 744 320 716 470C710 494 696 506 676 512H800Z"/><path d="M764 226C670 216 560 212 462 214C455 214 455 223 462 224C560 226 668 236 764 258Z"/><path d="M756 348C670 338 580 336 488 338C481 338 481 347 488 348C580 350 660 360 750 378Z"/></g><path class="crack" d="M780 30C784 160 778 300 756 450M760 90C764 200 758 300 740 400"/>
    ${leaf(786, 8, 86, 'mo1')}${leaf(690, -2, 60, 'mo2')}${leaf(734, 62, 40, 'mo1')}${leaf(604, 4, 42, 'mo3')}${leaf(456, 214, 19, 'mo1')}${leaf(472, 200, 13, 'mo2')}${leaf(484, 338, 18, 'mo3')}${leaf(560, 212, 12, 'mo2')}${leaf(600, 336, 12, 'mo1')}
    ${[[770, 60, 1.3, 'mo2', 10], [716, 30, 1.2, 'mo3', 40], [660, 30, 1.1, 'mo1', -20], [610, 26, 1, 'mo2', 15], [744, 86, 1, 'mo3', 60]].map((a) => maple(...a)).join('')}
    ${[[150, 480, 0.7, 'mo1', 20], [240, 500, 0.6, 'mo2', 70], [350, 486, 0.7, 'mo3', 10], [470, 480, 0.6, 'mo1', 50], [560, 470, 0.7, 'mo2', -10], [640, 480, 0.6, 'mo1', 30], [700, 530, 0.9, 'mo2', 80], [120, 540, 0.8, 'mo2', 40], [200, 560, 0.9, 'mo1', -20], [310, 540, 0.8, 'mo2', 15], [400, 560, 0.9, 'mo1', 60], [500, 530, 0.8, 'mo3', -30], [540, 590, 1, 'mo1', 20], [270, 592, 1, 'mo3', 75], [770, 570, 1, 'mo1', 5]].map((a) => maple(...a)).join('')}
    ${[[130, 520], [300, 506], [430, 520], [600, 520], [740, 500]].map(([x, y]) => tuft(x, y)).join('')}`);
    },
    track: { bpm: 92, grid: 8, key: 62, lead: 'pluck',
      A: ['15461545', '5-3-5.8. 7---5--- 6-5-6.8. 9---5--- a-9-8.9. 7---5--- 6.8.9.a. 9-------'],
      A2: ['15461451', '5-3-5.8. 7---5--- 6-5-6.8. 9---5--- a-9-8.9. a---6--- 7.8.9.7. 8-------'],
      B: ['64156455', 'a-8-6.8. 8---6--- 5-8-a.9. 9---7--- a-b-a.8. 6---8--- 9.a.9.8. 9---7---'] },
    yard: {
      water: ['mizuumi', 40, 392, 440, 452],
      items: {
        kyKaede: { name: '小さなカエデ', note: 'いちばん先に、赤くなる', at: [150, 532, 19], art: ({ P }) => P.tree('#d2492c', '#ec7a34', (x, y) => P.pa(`M${x} ${y - 7}l2.500 4l4 -1l-1 4l4 2l-5 2l0 4l-4.500 -2l-4.500 2l0 -4l-5 -2l4 -2l-1 -4l4 1Z`, '#f8b53c')) },
        kyDonguri: { name: 'どんぐりの山', note: '冬のための、たからもの', at: [392, 600, 13], art: ({ P }) => P.pile('', (x, y) => P.pa(`M${x - 8} ${y - 2}C${x - 8} ${y + 7} ${x - 2} ${y + 11} ${x} ${y + 12}C${x + 2} ${y + 11} ${x + 8} ${y + 7} ${x + 8} ${y - 2}Z`, '#c67a35') + P.pa(`M${x - 9} ${y - 1}C${x - 9} ${y - 8} ${x + 9} ${y - 8} ${x + 9} ${y - 1}Z`, '#6f4a2a')) },
        kyKabocha: { name: '畑のカボチャ', note: 'ごろん、と3つ', at: [250, 600, 16], art: ({ P }) => ['0 0 160 84', [[38, 54, 32, 26], [122, 56, 30, 24], [80, 46, 40, 34]].map(([x, y, w, h]) => P.line(`M${x} ${y - h + 4}q2 -8 8 -11`, '#5b7d3f', 6) + P.el(x - w * 0.5, y, w * 0.5, h * 0.92, '#dd7420') + P.el(x + w * 0.5, y, w * 0.5, h * 0.92, '#dd7420') + P.el(x, y, w * 0.56, h, '#f08c2e') + P.line(`M${x - w * 0.5} ${y - h * 0.6}q-7 ${h * 0.6} 0 ${h * 1.2}M${x + w * 0.5} ${y - h * 0.6}q7 ${h * 0.6} 0 ${h * 1.2}`, '#c25f14', 2.4)).join('')] },
        kyKuchiki: { name: 'キノコの丸太', note: '雨のあと、にょきにょき', at: [330, 522, 18], art: ({ P }) => P.log('#7d5f45', '#5e4531', '#b08c64', [[60, 1], [84, 0.8], [132, 0.9]].map(([x, s]) => P.pa(`M${x - 4 * s} 14V${4 * s}H${x + 4 * s}V14Z`, '#f1e3c6') + P.pa(`M${x - 13 * s} 6C${x - 11 * s} ${-9 * s} ${x + 11 * s} ${-9 * s} ${x + 13 * s} 6Z`, '#c8452f') + P.el(x - 4 * s, 0, 2, 1.6, '#fff') + P.el(x + 5 * s, 1, 1.8, 1.4, '#fff')).join('')) },
        kySubako: { name: '柵の上の巣箱', note: '入り口は、小さな丸', at: [505, 512, 7], art: ({ P }) => ['0 0 70 150', P.pa('M30 70H42V150H30Z', '#8d6a48') + P.pa('M30 70H35V150H30Z', '#a5815a') + P.pa('M14 24H58V78H14Z', '#b98c5c') + P.pa('M14 24H24V78H14Z', '#a0754a') + P.pa('M36 2L68 24L64 32H8L4 24Z', '#5f7f9a') + P.el(38, 44, 8.5, 8.5, '#3a2a1e') + P.line('M38 58V62', '#6b4a33', 4)] },
        kyBeaver: { name: 'ビーバーの古い家', note: '枝をつんだ、湖の小島', at: [255, 440, 17], art: ({ P }) => ['0 0 170 72', P.pa('M4 70C20 30 54 8 88 8S150 34 166 70Z', '#7a5a40') + P.line('M20 62L70 22M40 66L96 12M70 68L120 20M100 68L140 34M30 44L110 60M60 24L146 56M84 12L60 62M118 24L96 66M136 66L112 36', '#a8835c', 6) + P.line('M26 68L54 38M84 66L132 44M52 54L104 28', '#5d432f', 5) + P.line('M2 69q20 5 42 0t42 0t42 0t40 0', '#ffffff99', 4)] },
      },
      scenes: {
        kyFuyu: { name: 'どんぐり銀行', items: ['kyDonguri'], time: ['hiru'], hint: '昼、どんぐりの山から、青い影がひとつ、またひとつとはこんでいく。', text: 'アオカケスは、どんぐりを地面にうめてたくわえる。食べのこしから芽が出て、カシの森がひろがっていく。', cast: { aokakesu: [[300, 582, 'peck', 1], [460, 484, 'peck'], [320, 582, 'peer']] }, fx: [['leaf', 380, 520]] },
        kyOboe: { name: 'ぜんぶ、おぼえてる', items: ['kyKuchiki'], time: ['asa'], hint: '朝、キノコの丸太に、黒いぼうしの小さなお客。', text: 'アメリカコガラは、種や虫をあちこちにかくし、何週間たっても場所をおぼえている。', cast: { kogara: [[240, 484, 'peck'], [420, 486, 'peck', 1], [300, 484, 'peer']] }, fx: [] },
        kyMinami: { name: '南へ行くまえに', items: ['kyBeaver'], time: ['yu'], hint: '夕方、湖の小島のそばで、白いほおの大きな鳥が旅のしたく。', text: 'カナダガンは、V字にならんで空をわたる。前の鳥の羽ばたきが、うしろの鳥をらくにする。', cast: { kanadagan: [[130, 428, 'peer'], [200, 428, 'splash'], [130, 428, 'wing']] }, fx: [['drop', 180, 400]] },
        kyAka: { name: '葉っぱじゃない赤', items: ['kyKaede'], time: ['yu'], hint: '夕方、赤いカエデの葉が1枚、歌いだした。', text: 'ショウジョウコウカンチョウは、葉がちっても、雪がふっても、ずっと赤いまま。めすも、きれいな声で歌う。', cast: { koukan: [[270, 486, 'sing', 1], [200, 486, 'peck', 1], [270, 486, 'sing', 1]] }, fx: [['note', 260, 420]] },
        kyBox: { name: '青い鳥のひっこし', items: ['kySubako'], time: ['asa'], hint: '朝、柵の上の小さな家を、だいだい色の胸がのぞいている。', text: 'ルリツグミは、木のあなに巣をつくる。数がへったとき、人びとが巣箱をたくさんかけて、またふえてきた。', cast: { ruritsugumi: [[560, 338, 'peer', 1], [450, 484, 'peck'], [560, 338, 'sing', 1]] }, fx: [] },
        kyTobi: { name: '高いところの子ども部屋', items: ['kyBeaver', 'kyKaede'], time: ['asa'], hint: '朝、湖の小島と赤い木。つやつやの頭のカモが、木を見上げている。', text: 'アメリカオシは、木のうろに巣をつくる。ひなは、うまれたつぎの日に、高い巣からとびおりて水べへ向かう。', cast: { amerikaoshi: [[370, 430, 'peer', 1], [330, 430, 'splash', 1], [370, 430, 'peck', 1]] }, fx: [['drop', 330, 400]] },
        kyOugi: { name: '落ち葉の上の大せんす', items: ['kyKabocha'], time: ['hiru'], hint: '昼、カボチャのよこで、大きなせんすが、ばさり。', text: 'シチメンチョウのおすは、尾をひらいて「ゴロゴロゴロ」と鳴く。気分しだいで、頭の色が赤や青にかわる。', cast: { shichimen: [[160, 582, 'wing'], [350, 584, 'sing', 1], [160, 582, 'peer']] }, fx: [['leaf', 250, 500]] },
        kyNirami: { name: '枯れ木の見はり台', items: ['kyBeaver'], time: ['hiru'], hint: '昼、枯れ木の上から、白い頭が湖をにらんでいる。', text: 'ハクトウワシの頭が白くなるのは、5才くらいから。若いうちは、頭までこげ茶色をしている。', cast: { hakutou: [[150, 248, 'peer'], [150, 248, 'still'], [150, 248, 'wing']] }, fx: [] },
        kyMimi: { name: '落ち葉の下の足音', items: ['kyKuchiki'], time: ['yoru'], hint: '夜、丸太のうらで、かさり。大きなまるい顔が、そちらを向いた。', text: 'カラフトフクロウの大きな顔は、音をあつめるお皿。深い雪の下のネズミの足音も、聞きわける。', cast: { karafuto: [[560, 338, 'still', 1], [440, 486, 'peck', 1], [560, 338, 'peer', 1]] }, fx: [] },
        kyTsuki: { name: 'カボチャと月夜', items: ['kyKabocha'], time: ['yoru'], hint: '夜、カボチャ畑のむこうの湖で、長い首がまるくなっている。', text: 'カナダガンとアメリカオシが、水の上でねむっている。くちばしを羽にうずめて、あたたかそう。', cast: { kanadagan: [[130, 428, 'sleep'], [130, 428, 'sleep']], amerikaoshi: [[300, 430, 'sleep', 1], [300, 430, 'sleep', 1]] }, fx: [['zzz', 200, 340]] },
        kyKaminari: { name: 'かみなりの翼', items: ['kyKaede', 'kyKabocha', 'kySubako'], time: ['yu'], hint: '夕方、赤い木と、カボチャと、柵の上の家。とおくで、ごろごろと空が鳴る。', text: 'サンダーバードが羽ばたくと、かみなりがとどろき、目をひらくと、いなずまが走るという。森の色が、いちだんとこくなった。', cast: { sandabado: [[150, 248, 'wing'], [150, 248, 'glow'], [150, 248, 'glow']], koukan: [[600, 338, 'peer', 1], [600, 338, 'still', 1]] }, fx: [['star', 150, 200], ['leaf', 400, 300]] },
      },
    },
    birds: {
      kogara: {
        name: 'アメリカコガラ', r: 0,
        note: '黒いぼうしとよだれかけの、まるい小鳥。「チカディーディー」という鳴き声から、英語ではチカディーとよばれる。',
        zones: ['kaedeLow', 'kaedeUp', 'ochibaB'], at: [560, 338, 12],
        chick: ['#8f938f', '#efe6d4'], flap: ['#75808a'],
        art: ({ song, pa, CAP, INK, el }) => song({ back: '#a5a69b', belly: '#f5e3c4', wing: '#76818b', bar: '#eef1f2', tail: 'mid', tailC: '#66717b', leg: '#5d6a75',
          inside: el(66, 56, 24, 12, '#fdfbf4') + pa('M40 36L60 28H88V54C74 58 56 54 46 48Z', '#fdfcf8') + pa(CAP, INK) + pa('M70 46C76 46 84 45 88 44V56C80 58 72 55 70 46Z', INK), beakD: 'M79 38L88 41.5L79 45Z', beak: '#2b2d30' }),
        model({ hex, song, WHITE, ss, paint, K }) {
          const grey = hex('#8d8f86'), buff = hex('#e8cba0');
          return song({
            beak: { len: 0.11, r: 0.044 }, stand: { c: hex('#58646f') }, lid: hex('#3a3c40'), eye: { e: 10 }, zoom: 1.12,
            wing: { flight: [hex('#3b4249'), hex('#474f57')], edge: hex('#d3dade'), covert: hex('#7d868c'), covertEdge: hex('#b5bdc2') }, tail: { len: 0.76, c: () => [hex('#434b53'), hex('#66717b')] },
            color: (c) => paint(WHITE, [buff, ss(0.18, 0.4, c.z) * ss(0.3, -0.3, c.by) * (1 - c.H)], [grey, c.B], [WHITE, ss(-0.25, 0, c.t) * ss(150, 130, c.a)], [K, c.H * ss(4, 11, c.e + 5 * ss(70, 120, c.a))], [K, ss(-0.2, 0.02, c.t) * ss(62, 46, c.a) * ss(-10, -18, c.e)]),
          });
        },
        voice: ({ rep, raw, soft }) => ({ call: [['チッ', [[0.05, 0, [6, 7]]]], ['ディー', [[0.18, 0, [3.6, 3.5], raw({ am: 70, v: 0.5 })]]]],
          song: [['チカ ディーディーディー', [[0.06, 0.03, [6.4, 7.2]], [0.06, 0.05, [5.2, 4.4]], ...rep(3, [0.19, 0.05, [3.7, 3.5], raw({ am: 70, v: 0.5 })])]], ['フィー ビー', [[0.38, 0.1, [4, 3.95], soft()], [0.4, 0, [3.4, 3.35], soft()]]]] }),
      },
      aokakesu: {
        name: 'アオカケス', r: 0,
        note: '青と白と黒の羽がきれいな、カラスのなかま。どんぐりが大すきで、タカの声をまねることもある。',
        zones: ['kaedeUp', 'kaedeLow', 'ochibaB', 'ochibaF'], at: [620, 214, 15],
        chick: ['#8797a8', '#e6eaee'], flap: ['#3f7fc8'],
        art: ({ song, pa, INK, el }) => song({ back: '#6f9bd2', belly: '#e9edf1', wing: '#3877c4', bar: '#fff', tail: 'none', leg: '#3a3d42',
          under: pa('M30 60L-14 80L-9 90L36 77Z', '#3f82cf') + '<path d="M20 63l4 13M10 68l4 12M0 72l4 12" stroke="#1f2f49" stroke-width="2.6"/>' + pa('M-14 80L-9 90L-3 88L-7 77Z', '#fff') + pa('M44 24C40 12 34 6 26 4C40 2 58 6 66 18Z', '#4f86ca'),
          inside: pa('M52 30C60 26 80 26 88 30V54C76 56 60 54 54 46Z', '#fbfcfd') + '<path d="M52 24C50 38 52 50 62 56C72 60 82 58 88 54" stroke="#26312f" stroke-width="3.6" fill="none"/><path d="M70 36L82 37" stroke="#26312f" stroke-width="3"/>', over: '<path d="M30 66l5 6M37 62l5 6" stroke="#1f2f49" stroke-width="2.4" stroke-linecap="round"/>', beakD: 'M79 34L95 41L79 46Z', beak: INK }),
        model({ hex, song, V, onSurface, paint, ss, box, WHITE, K }) {
          const blue = hex('#4f7fc4'), vivid = hex('#2a68c0'), pale = hex('#b9c6d8');
          return song({
            zoom: 0.92, view: [0.26, 0.04], beak: { len: 0.22, r: 0.06, sharp: 0.6, c: K }, stand: { c: hex('#33363a'), r: 0.026, toe: 1.15 }, lid: hex('#dfe5ec'),
            wing: { flight: [vivid, hex('#3a78cc')], edge: hex('#a9c6ec'), covert: [vivid, hex('#2c5ba4')], covertEdge: hex('#dfe9f6'), bar: 1, barColor: WHITE, flightTip: { c: WHITE, from: 0.9 } }, tail: { len: 1.0, width: 0.08, c: () => [hex('#2f6cc2'), hex('#4b87d6')], tip: { c: WHITE, from: 0.88 } },
            extra(m, { f, hc }) { // 後ろへたおれた、青い冠羽
              for (let i = 0; i < 21; i++) { const k = i % 3 - 1, r = Math.floor(i / 3) / 6, o = onSurface(f, V.add(hc, V.norm([0.5 + (-1.25) * r, 0.86 + (-0.24) * r, k * 0.42]), 0.33), -0.02), T = V.add(hc, [-0.52, 0.47 - 0.04 * r, k * 0.03]); m.feather((t) => ({ p: V.add(V.mix(o, T, t), [0, 0.03 * Math.sin(t * Math.PI), 0]), n: V.norm([0.3, 1, k * 1.4]) }), 0.075, blue, { c: hex('#7ea5dc'), from: 0.6, both: true }, 1); }
            },
            color: (c) => paint(WHITE, [pale, ss(0.1, 0.35, c.z) * ss(-0.6, 0, c.by) * 0.8], [blue, c.B], [WHITE, ss(-0.15, 0.05, c.t) * ss(150, 130, c.a)], [blue, c.H * ss(16, 24, c.e + 8 * ss(80, 140, c.a))], [K, box(c.t, -0.32, -0.17, 0.05) * ss(125, 105, c.a)], [K, ss(-0.3, 0, c.t) * box(c.a, 104, 116, 5) * ss(26, 18, c.e)], [K, c.H * box(c.e, 5, 11, 2.5) * ss(58, 48, c.a)]),
          });
        },
        voice: ({ raw, rep, soft }) => ({ call: [['ジェイ', [[0.24, 0, [3, 2.8, 2.2], raw({ am: 50 })]]], ['トゥルリ', [[0.1, 0.03, [1.9, 2.2], soft()], [0.12, 0, [2.5, 2.1], soft()]]]],
          song: [['ジェイ ジェイ トゥルリ', [...rep(2, [0.26, 0.1, [3.1, 2.8, 2.2], raw({ am: 50 })]), [0.1, 0.03, [1.9, 2.2], soft()], [0.14, 0, [2.5, 2.1], soft()]]]] }),
      },
      kanadagan: {
        name: 'カナダガン', r: 0,
        note: '黒い首に、白いほおが目じるし。秋になると、V字にならんで南へわたる。',
        zones: ['mizuumi', 'mizuumi', 'ochibaF'], at: [150, 428, 19],
        chick: ['#b8a24a', '#f0dc86'], flap: ['#7a6756', -6, 4],
        art: ({ pa, INK, eye }) => `<path d="M40 86V96M54 86V96M34 97H47M49 97H62" stroke="#2f3336" stroke-width="3.6" stroke-linecap="round" fill="none"/>${pa('M16 66L-4 62L6 76L22 78Z', '#2b2c2f')}
      ${pa('M10 68C8 52 34 42 54 50C76 54 82 74 70 84C52 94 14 92 10 68Z', '#c9b79f')}${pa('M12 76C24 90 44 92 60 88C40 94 18 92 12 76Z', '#fff')}<path d="M62 52C74 58 78 70 72 82M52 54C64 62 66 74 62 86" stroke="#a8937a" stroke-width="2.4" fill="none"/>
      <path d="M62 62C82 52 64 38 72 20" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="75" cy="16" rx="10" ry="8.600" fill="${INK}"/>${pa('M70 10C64 14 64 24 71 26C76 24 76 14 70 10Z', '#fff')}${pa('M82 10L100 18C97 22 88 23 81 21Z', '#1b1f20')}
      ${pa('M14 64C26 52 48 54 58 64C48 80 26 82 14 64Z', '#7d6a58')}<path d="M24 62q8 5 16 1M28 70q9 4 18 -1M40 58q7 5 14 3" stroke="#c4b199" stroke-width="2.4" fill="none" stroke-linecap="round"/>${eye(78, 14, 2.3)}`,
        model({ hex, bird, K, WHITE, paint, ss, near }) {
          const brown = hex('#8a7460'), pale = hex('#cdbda6'), neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.17 - 0.06 * Math.min(1, t * 1.6); return [0.4 + 0.1 * Math.sin(t * 4), 0.08 + 0.66 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[-0.05, -0.14, 0, 0.68, 0.4, 0.42], [0.45, 0.82, 0, 0.19, 0.145, 0.14], [-0.58, -0.06, 0, 0.34, 0.21, 0.23], ...neckBalls], neck: [0.4, 0.2, 0], k: 0.13, fur: [0.06, 0.028], zoom: 0.88, view: [0.02, 0.1], yaw: -0.66,
            beak: { len: 0.24, r: 0.068, wide: 1, sharp: 0.45, up: -0.2, c: K, e: -12 }, eye: { a: 56, e: 10, r: 0.027, iris: hex('#4a3220') }, lid: hex('#3a3b3e'), stand: { on: 'rock', y: -0.86, z: 0.17, hip: [-0.05, -0.45], r: 0.034, toe: 1.5, c: hex('#26282b'), rock: hex('#a88a4e') },
            wing: { root: [0.16, 0.0], tip: [-0.98, 0.04], spread: 0.4, flight: [hex('#4a3e35'), hex('#574a3f')], edge: hex('#a8957f'), covert: [brown, hex('#786452')], covertEdge: hex('#d3c3ab') }, tail: { root: [-0.76, -0.02], dir: [-1, 0.06], len: 0.34, width: 0.08, n: 5, c: () => [hex('#222326')] },
            color: (c) => { const s = ss(0.3, 0.8, Math.sin(c.x * 20 + c.y * 9)); return paint(pale, [hex('#a8947c'), s * 0.55], [brown, c.B * 0.9], [WHITE, ss(-0.25, -0.5, c.x) * ss(-0.1, -0.35, c.y)], [hex('#efe7d8'), ss(0.25, 0.45, c.x) * (1 - ss(0, 0.1, c.t)) * 0.6], [K, ss(0.02, 0.1, c.t)], [WHITE, ss(0.7, 0.8, c.t) * near((c.a - 92) / 30, (c.e + 14) / 38, 1)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ホンク', [[0.16, 0.02, [0.5, 0.56], reed()], [0.14, 0, [0.9, 0.82], reed()]]], ['グワッ', [[0.14, 0, [0.6, 0.5], reed({ am: 40 })]]]],
          song: [['ホンク ホンク ホンク', rep(3, [0.15, 0.01, [0.5, 0.56], reed()], [0.18, 0.14, [0.94, 0.84], reed()])]] }),
      },
      koukan: {
        name: 'ショウジョウコウカンチョウ', r: 1,
        note: '全身まっ赤なオスと、黒い顔、太いくちばしが目じるし。一年じゅう同じ森でくらす。',
        zones: ['kaedeLow', 'kaedeUp', 'ochibaB'], at: [660, 338, 13.5],
        chick: ['#a5806a', '#e2c6ae'], flap: ['#b3281f'],
        art: ({ song, pa, INK }) => song({ back: '#cf2f26', belly: '#e8433a', wing: '#a82a24', bar: '#e66a5c', tail: 'long', tailC: '#b92a23', leg: '#8a4a3c',
          under: pa('M46 26C44 12 42 4 36 -2C52 0 66 8 72 20Z', '#d9352b'), inside: pa('M66 30C74 28 82 28 88 30V52C78 54 70 50 66 42Z', INK), beakD: 'M77 32C88 32 95 38 94 44C90 48 84 49 78 48Z', beak: '#f0653c', over: '<path d="M79 41L93 42.500" stroke="#b8401f" stroke-width="1.600"/><circle cx="69" cy="37" r="5" fill="#8a201a"/>' }),
        model({ hex, song, V, onSurface, paint, ss, near, K }) {
          const red = hex('#cf2319'), deep = hex('#9c1f1a'), light = hex('#ec4a38');
          return song({
            zoom: 0.98, view: [0.22, 0.06], beak: { len: 0.17, r: 0.105, curve: 0.04, sharp: 0.55, c: hex('#ea5a30') }, eye: { iris: hex('#3a1c14') }, stand: { c: hex('#7d4034'), r: 0.024 }, lid: hex('#2a1a1a'),
            wing: { flight: [deep, hex('#a8281f')], edge: hex('#d9584a'), covert: [hex('#b02a22'), deep], covertEdge: hex('#b8665a') }, tail: { len: 0.96, width: 0.07, c: () => [hex('#ab231c'), red] },
            extra(m, { f, hc }) { // とがった赤い冠羽
              for (let i = 0; i < 21; i++) { const k = i % 3 - 1, r = Math.floor(i / 3) / 6, o = onSurface(f, V.add(hc, V.norm([0.66 + (-1.26) * r, 0.75 + (0.05) * r, k * 0.3]), 0.33), -0.02), T = V.add(hc, [-0.3, 0.66 - 0.04 * r, k * 0.03]); m.feather((t) => ({ p: V.add(V.mix(o, T, t), [0, 0.02 * Math.sin(t * Math.PI), 0]), n: V.norm([0.3, 1, k * 1.4]) }), 0.07, red, { c: light, from: 0.6, both: true }, 1); }
            },
            color: (c) => paint(red, [light, ss(0.1, 0.8, Math.sin(c.y * 28 + 2 * Math.sin(c.z * 14))) * 0.35], [hex('#a83028'), c.B * 0.7], [K, c.H * near(c.a / 50, (c.e + 8) / 27, 1)]),
          });
        },
        voice: ({ rep, soft }) => ({ call: [['チンッ', [[0.05, 0, [6.4, 5.4]]]], ['ピュー', [[0.26, 0, [3.8, 2.2], soft()]]]],
          song: [['ピューピュー チュイチュイチュイ', [...rep(2, [0.34, 0.08, [4, 3, 1.9], soft()]), ...rep(5, [0.12, 0.05, [2, 3.6], soft()])]]] }),
      },
      ruritsugumi: {
        name: 'ルリツグミ', r: 1,
        note: '青空のような背中と、だいだい色の胸。英語ではブルーバードとよばれ、しあわせの歌にもうたわれる。',
        zones: ['kaedeUp', 'kaedeLow', 'kareki', 'ochibaB'], at: [160, 248, 12.5],
        chick: ['#8f97a8', '#d9cfc4'], flap: ['#2f68bc'],
        art: ({ song, pa, el }) => song({ back: '#3f7ccc', belly: '#d9803f', wing: '#2f66b8', bar: '#8ab4ea', tail: 'mid', tailC: '#2a5cab', leg: '#3a3a3c',
          inside: pa('M40 82C50 74 68 72 84 78V104H36Z', '#fdfbf5') + pa('M62 50C70 46 80 46 88 48V60H62Z', '#d9803f'), beakD: 'M79 37L91 41.500L79 45Z', beak: '#2b2d30' }),
        model({ hex, song, paint, ss, WHITE, K }) {
          const blue = hex('#2f6cc4'), rust = hex('#c96f32');
          return song({
            beak: { len: 0.15, r: 0.044, c: K }, eye: { r: 0.056 }, stand: { c: hex('#333336') }, lid: hex('#5a86c4'),
            wing: { flight: [hex('#27539c'), hex('#2f60ae')], edge: hex('#6f9fe0'), covert: [blue, hex('#2a5fb0')], covertEdge: hex('#5f95de') }, tail: { len: 0.7, c: () => [hex('#2a5aa8'), blue] },
            color: (c) => paint(rust, [WHITE, ss(-0.42, -0.62, c.by) * (1 - c.B)], [hex('#e0955a'), ss(0.2, 0.9, Math.sin(c.y * 30 + Math.sin(c.z * 15))) * 0.3 * ss(-0.5, -0.2, c.by)], [blue, Math.max(c.B * ss(60, 100, c.a), ss(-0.05, 0.1, c.t) * ss(-22, -14, c.e + 16 * ss(50, 100, c.a)))], [hex('#5b93e2'), c.H * ss(25, 50, c.e) * 0.5]),
          });
        },
        voice: ({ soft, rep }) => ({ call: [['チュリー', [[0.1, 0.03, [2.6, 2.2], soft()], [0.16, 0, [2.8, 2.1], soft()]]], ['チチッ', rep(2, [0.05, 0.05, [3.4, 2.8]])]],
          song: [['チュル チュリ チュルリー', [[0.14, 0.05, [2.2, 2.7, 2.1], soft()], [0.12, 0.05, [2.9, 2.3], soft()], [0.12, 0.05, [2.1, 2.6], soft()], [0.3, 0, [2.8, 2.2, 1.9], soft({ fm: [12, 0.05] })]]]] }),
      },
      amerikaoshi: {
        name: 'アメリカオシ', r: 2,
        note: 'オシドリのなかま。緑と紫にかがやく頭に白い線、赤い目。木のうろに巣をつくる。',
        zones: ['mizuumi', 'mizuumi', 'ochibaB'], at: [330, 430, 16],
        chick: ['#6b6146', '#ecd98e'], flap: ['#2f3f5c', -4, 10],
        art: ({ duck, pa }) => duck({ tail: '#27313f', body: '#d6b27c', chest: '#7d3328', wing: '#2a3a52', head: '#1f5f4c', bill: '#d8432e', billD: 'M83 38C90 38 96 42 98 46C94 49 88 50 83 49Z',
          over: pa('M56 34C46 36 38 44 34 56C44 58 54 54 58 48Z', '#1b4f4a') + pa('M60 52C68 48 78 50 82 56L80 68C70 72 60 66 60 52Z', '#fff') + '<path d="M84 34C76 26 62 28 52 36C46 41 40 48 37 55M72 46C64 48 54 50 42 57" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M60 64C55 74 55 86 61 95" stroke="#fff" stroke-width="3.400" fill="none"/><path d="M56 66C52 76 52 86 57 95" stroke="#20242a" stroke-width="2.600" fill="none"/><path d="M68 76h.1M74 74h.1M66 84h.1M73 83h.1M78 80h.1" stroke="#f0ddc0" stroke-width="2.600" stroke-linecap="round"/><circle cx="76" cy="40" r="5" fill="#d8322a"/>' }),
        model({ hex, duck, V, onSurface, ss, near, box, paint, WHITE, K }) {
          const green = hex('#16503f'), violet = hex('#4a3470'), wine = hex('#6d2a22'), tan = hex('#cfa468');
          return duck({
            beak: { len: 0.26, r: 0.075, sharp: 0.42, c: (t) => (t > 0.85 ? K : t < 0.14 ? hex('#edb92e') : t > 0.45 ? hex('#d8d2c8') : hex('#c8301f')) }, eye: { r: 0.042, iris: hex('#b8241c') }, lid: green, stand: { c: hex('#c99a3c'), rock: hex('#a88a4e') },
            wing: { flight: [hex('#1e2838'), hex('#26344a')], edge: hex('#5f86b8'), covert: [hex('#20344e'), hex('#1f4a5a')], covertEdge: hex('#3f6f98') }, tail: { len: 0.44, c: () => [hex('#1b2026'), hex('#2a3440')] },
            extra(m, { f, hc }) { // 後ろへ流れる、つやのある冠羽
              for (let i = 0; i < 24; i++) { const k = i % 3 - 1, r = Math.floor(i / 3) / 7, o = onSurface(f, V.add(hc, V.norm([0.1 + (-1.05) * r, 0.98 + (-1.18) * r, k * 0.5]), 0.33), -0.02), T = V.add(hc, [-0.56, -0.2 - 0.04 * r, k * 0.03]); m.feather((t) => ({ p: V.add(V.mix(o, T, t), [0, 0.13 * Math.sin(t * Math.PI), 0]), n: V.norm([0.3, 1, k * 1.4]) }), 0.08, [green, hex('#1d5f58'), violet][i % 3], { c: hex('#3f8f6c'), from: 0.6, both: true }, 1); }
            },
            color: (c) => {
              const chest = ss(0.14, 0.24, c.x), dots = ss(0.72, 0.9, Math.sin(c.y * 46) * Math.sin(c.z * 40 + c.x * 14));
              const b = paint(tan, [hex('#b8894e'), ss(0.4, 0.9, Math.sin(c.x * 60 + c.y * 12)) * 0.4], [WHITE, ss(-0.3, -0.5, c.y)], [hex('#232c36'), c.B], [wine, chest], [WHITE, chest * dots * ss(0.25, -0.1, c.y) * 0.9], [WHITE, box(c.x, 0.11, 0.18, 0.015) * (1 - c.B)], [K, box(c.x, 0.05, 0.1, 0.015) * (1 - c.B)]);
              return paint(b, [green, ss(0.08, 0.3, c.t)], [violet, c.H * near((c.a - 92) / 34, (c.e - 0) / 24, 1) * 0.75], [WHITE, ss(0.0, 0.2, c.t) * ss(-20, -27, c.e) * ss(74, 62, c.a)], [WHITE, ss(0.3, 0.5, c.t) * box(c.a, 70, 86, 4) * box(c.e, -46, 2, 5)], [WHITE, box(c.t, 0.02, 0.2, 0.05) * ss(126, 112, c.a)], [WHITE, c.H * box(c.e - 0.06 * (c.a - 60), 24, 28.5, 1.5) * ss(20, 34, c.a)]);
            },
          });
        },
        voice: ({ soft, reed, rep }) => ({ call: [['ジィー', [[0.3, 0, [2.2, 3.2], soft()]]], ['ウィーッ', [[0.34, 0, [1.3, 2.1, 1.8], reed({ v: 0.5 })]]]],
          song: [['ジィー ウィー ウィー', [[0.3, 0.1, [2.2, 3.3], soft()], ...rep(2, [0.36, 0.08, [1.3, 2.2, 1.8], reed({ v: 0.5 })])]]] }),
      },
      shichimen: {
        name: 'シチメンチョウ', r: 2,
        note: '大きな尾をせんすのように広げる、森の大きな鳥。気分によって、頭の色が赤、青、白とかわるので「七面鳥」。',
        zones: ['ochibaB', 'ochibaF'], at: [240, 582, 20], runs: true, // 飛べるが、ふだんは歩いてくらす
        chick: ['#a88460', '#ecd6ac'], flap: ['#5d463a', -4, 8],
        art: ({ song, pa, el }) => song({ back: '#4a3a34', belly: '#5d4a3e', wing: '#6b5546', bar: '#d8cdbb', tail: 'none', leg: '#c2685c',
          under: ((n, c) => Array.from({ length: n }, (_, i) => { const a = (-112 + i * 190 / (n - 1)) / 57.3, q = (r) => `${(40 + r * Math.sin(a)).toFixed(1)} ${(62 - r * Math.cos(a)).toFixed(1)}`; return `<path d="M${q(8)}L${q(50)}" stroke="${c[0]}" stroke-width="15" stroke-linecap="round"/><path d="M${q(8)}L${q(44)}" stroke="${c[1]}" stroke-width="14" stroke-linecap="round"/><path d="M${q(8)}L${q(37)}" stroke="${i % 2 ? c[2] : c[3]}" stroke-width="13"/>`; }).join(''))(13, ['#e2b47c', '#2f2622', '#9a5c38', '#88502f']),
          inside: pa('M44 8H90V46C76 52 60 50 52 40Z', '#8fb0cc') + pa('M58 46C68 52 80 52 90 46V60C78 64 64 62 58 46Z', '#d8503f') + '<path d="M44 62q6 5 12 0t12 0t12 0M42 72q6 5 12 0t12 0t12 0M44 82q6 5 12 0t12 0t10 0" stroke="#b07a48" stroke-width="2.800" fill="none"/>',
          beakD: 'M79 36C88 35 93 40 92 46C88 44 84 45 79 45Z', beak: '#e0cfa0', over: pa('M79 35C86 34 88 42 86 54C83 57 80 55 80 50Z', '#d8402f') + el(72, 53, 5, 7, '#d8402f') }),
        model({ hex, bird, V, KIND, ss, paint, near, K }) {
          const bronze = hex('#4b3a30'), dark = hex('#2a2220'), copper = hex('#a5693a'), red = hex('#c93a30'), sky = hex('#8fb2d2'), tan = hex('#dcae76');
          return bird({
            balls: [[0, -0.02, 0, 0.6, 0.52, 0.49], [0.5, 0.72, 0, 0.19, 0.17, 0.155], [0.44, 0.46, 0, 0.15, 0.3, 0.14], [0.3, 0.16, 0, 0.32, 0.36, 0.34], [-0.46, 0.0, 0, 0.34, 0.32, 0.32]], neck: [0.42, 0.34, 0], k: 0.17, fur: [0.07, 0.016], zoom: 0.66, view: [-0.1, 0.2], yaw: -0.86, lid: sky,
            beak: { len: 0.16, r: 0.045, hook: 0.04, c: hex('#dccb98') }, eye: { a: 60, e: 8, r: 0.035, iris: hex('#4a2c1a') }, stand: { on: 'rock', y: -1.0, hip: [0, -0.44], z: 0.18, r: 0.042, toe: 1.5, thigh: 0.05, c: hex('#b8665a'), rock: hex('#a88a4e') },
            wing: { root: [0.12, 0.04], tip: [-0.68, -0.34], spread: 0.48, flight: [hex('#6b5d52'), hex('#d5cbbb')], edge: hex('#efe6d6'), covert: [bronze, copper], covertEdge: dark }, tail: { root: [-0.66, 0.06], dir: [-1, 0.3], len: 0.36, width: 0.09, n: 7, c: () => [bronze, dark] },
            extra(m, { hc }) { // せんすのような尾と、くちばしの上からたれる赤い肉
              for (const [L, x, c, tip] of [[1.34, -0.02, tan, null], [1.24, 0, hex('#8a5634'), { c: dark, from: 0.8 }], [0.82, 0.03, bronze, { c: copper, from: 0.84 }]])
                for (let i = 0; i < 17; i++) { const a = (i / 8 - 1) * 1.85; m.feather((t) => ({ p: [-0.52 + x - 0.14 * t - 0.002 * i, 0.02 + L * t * Math.cos(a), L * t * Math.sin(a)], n: V.norm([1, 0.12, 0]) }), 0.155 * (L > 1 ? 1 : 0.8), c, { c: V.mix(c, dark, 0.35), from: 0.75, both: true }, -1, tip || undefined); }
              m.tube(Array.from({ length: 9 }, (_, i) => { const t = i / 8; return V.add(hc, [0.17 + 0.07 * Math.sin(t * 2.6), 0.06 - 0.3 * t, 0.03 + 0.02 * t]); }), (t) => 0.032 * (1 - 0.35 * t), red, KIND.ring, 1, 10);
              for (const s of [-1, 1]) m.tube(Array.from({ length: 7 }, (_, i) => { const t = i / 6; return V.add(hc, [0.07 - 0.04 * t, -0.12 - 0.2 * t, s * 0.05]); }), (t) => 0.055 * Math.sin(Math.PI * (0.15 + 0.8 * t)), red, KIND.ring, 1, 10);
            },
            color: (c) => { const s = Math.sin(c.y * 22 + 1.4 * Math.sin(c.z * 13) + c.x * 6); return paint(bronze, [copper, ss(0.35, 0.8, s) * 0.75], [dark, ss(-0.55, -0.85, s) * 0.9], [red, ss(0.25, 0.42, c.t)], [sky, ss(0.55, 0.75, c.t)], [hex('#f0ece4'), c.H * ss(28, 42, c.e)], [hex('#c86a62'), c.H * ss(40, 20, c.a) * 0.6]); },
          });
        },
        voice: ({ reed, soft, rep }) => ({ call: [['コッ', [[0.08, 0, [0.9, 0.7], reed()]]], ['ヤァ', [[0.2, 0, [1.5, 0.9], soft()]]]],
          song: [['ゴロゴロゴロゴロ', Array.from({ length: 11 }, (_, i) => [0.055, 0.03, [1.5 - 0.05 * i, 0.8 - 0.02 * i], reed()])], ['ヤァ ヤァ ヤァ', rep(3, [0.18, 0.12, [1.6, 1.4, 0.8], soft()])]] }),
      },
      hakutou: {
        name: 'ハクトウワシ', r: 3,
        note: '白い頭と白い尾、黄色いくちばしの大きなワシ。湖や川で魚をとる。アメリカの国の鳥。',
        zones: ['kareki', 'kaedeUp'], at: [150, 248, 20],
        chick: ['#9a938a', '#d3cdc4'], flap: ['#3b2c24'],
        art: ({ song, pa }) => song({ back: '#4d3a2f', belly: '#5a4537', wing: '#3b2c24', bar: '#6f5848', tail: 'mid', tailC: '#fff', leg: '#f0b92e',
          inside: pa('M36 8H90V50L84 56L79 50L73 57L67 50L60 56L55 47L47 50C40 40 36 24 36 8Z', '#fdfcf7') + '<path d="M58 66q5 4 10 0t10 0M54 76q5 4 10 0t12 0" stroke="#7a6252" stroke-width="2.600" fill="none"/>', over: '<path d="M59 30L76 33.500" stroke="#cfc8ba" stroke-width="3.400" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#f3d053"/>', beakD: 'M77 30C91 27 100 37 96 52C91 45 86 47 77 47Z', beak: '#f5b82c' }),
        model: ({ build, hex, WHITE, ss, paint }) => build.inuwashi({ brown: hex('#46342a'), dark: hex('#2b201a'), gold: WHITE, mid: hex('#6a5142'), nape: WHITE, covertEdge: hex('#7d6553'),
          more: { zoom: 0.88, eye: { a: 48, e: 9, r: 0.047, iris: hex('#ecd05c') }, lid: hex('#dcd6c8'), beak: { len: 0.27, r: 0.125, hook: 0.15, curve: 0.05, sharp: 0.43, wide: 0.62, c: hex('#f0b428'), e: -8 }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.58, width: 0.1, n: 7, c: () => [WHITE, hex('#e8e8e2')] },
            color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.y * 34 + Math.sin(c.z * 26) * 2) * Math.sin(c.z * 30 + c.x * 12)); return paint(hex('#46342a'), [hex('#6a5142'), 0.5 * s], [WHITE, ss(-0.24, -0.1, c.t + 0.06 * Math.sin(c.z * 34 + c.x * 22))], [hex('#8a7a5c'), c.H * ss(0.11, 0.06, c.eye) * 0.45]); } } }),
        voice: ({ soft, rep }) => ({ call: [['ピィッ', [[0.14, 0, [3, 2.4], soft()]]], ['キリリ', rep(3, [0.07, 0.04, [3.4, 2.6], soft()])]],
          song: [['ピィー キリリリリ', [[0.34, 0.08, [2.8, 3.3, 2.7], soft()], ...Array.from({ length: 6 }, (_, i) => [0.075, 0.045, [3.5 - i * 0.14, 2.6 - i * 0.1], soft()])]]] }),
      },
      karafuto: {
        name: 'カラフトフクロウ', r: 3,
        note: '大きなまるい顔に、木の年輪のような輪。北の森にすむ、世界でもっとも体の長いフクロウのひとつ。',
        zones: ['kaedeUp', 'kaedeLow', 'kareki'], at: [540, 214, 19],
        chick: ['#a8a5a0', '#dedbd5'], flap: ['#77726c', 0, -4], spread: ['#77726c', '#a39e96', '#5d5852'],
        art: ({ owl, el, pa }) => owl({ body: '#8d8982', face: '#cfcbc3', belly: '#b9b4ab', streak: '#5f5a54', wing: '#75706a', eye: '#f2cc3a', foot: '#8d8982', beak: '#e6b73a',
          rim: [[37, 1], [63, -1]].map(([x]) => `<circle cx="${x}" cy="35" r="17" fill="none" stroke="#56514b" stroke-width="2"/><circle cx="${x}" cy="35" r="13.400" fill="none" stroke="#8b867e" stroke-width="1.700"/><circle cx="${x}" cy="35" r="10.400" fill="none" stroke="#8b867e" stroke-width="1.500"/>`).join('') + pa('M46 26C49 30 49 38 47 44C43 40 43 31 46 26ZM54 26C51 30 51 38 53 44C57 40 57 31 54 26Z', '#f7f5ef') + pa('M50 53C43 49 35 51 32 56C40 59 46 58 50 54C54 58 60 59 68 56C65 51 57 49 50 53Z', '#fdfcf8') }).replace(/r="8\.4"/g, 'r="6.6"').replace(/r="5" fill/g, 'r="3.6" fill'),
        model({ hex, owl, paint, ss, box, near, WHITE }) {
          const grey = hex('#87827b'), dark = hex('#4a4540'), pale = hex('#c9c4bb'), face = hex('#c6c2ba');
          return owl({
            body: grey, dark, pale, face, rim: dark, iris: hex('#eec22c'), zoom: 0.86, view: [0.02, 0.1], lid: hex('#a8a49c'), eye: { a: 21, e: 3, r: 0.056, front: 0.3 }, beak: { c: hex('#e2b233'), len: 0.1, r: 0.045 }, stand: { c: hex('#a39e96'), thigh: 0.06, r: 0.045 },
            balls: [[0, -0.1, 0, 0.47, 0.57, 0.47], [0.08, 0.54, 0, 0.45, 0.42, 0.49], [-0.24, -0.42, 0, 0.3, 0.32, 0.3]], tail: { len: 0.72 }, fur: [0.12, 0.065],
            color: (c) => {
              const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.35, 0.85, Math.sin(w * 13 + Math.sin(c.y * 8) * 0.7)) * ss(-0.5, 0.3, Math.sin(c.y * 19 + w * 3));
              const disc = ss(0.47, 0.42, c.eye) * ss(80, 68, c.a), ring = ss(-0.1, 0.5, Math.sin(c.eye * 66 - 1.2));
              const b = paint(pale, [dark, s * 0.8], [grey, ss(0.06, -0.12, c.x) * 0.9], [dark, ss(0.06, -0.12, c.x) * s * 0.6], [grey, ss(0, 0.3, c.t)], [pale, c.H * ss(0.4, 0.8, Math.sin(c.a * 0.3) * Math.sin(c.e * 0.36)) * 0.6]);
              return paint(b, [dark, c.H * ss(0.53, 0.47, c.eye) * ss(92, 78, c.a)], [face, c.H * disc], [dark, c.H * disc * ring * ss(0.07, 0.1, c.eye) * 0.6], [WHITE, c.H * ss(11, 6, c.a) * box(c.e, -8, 12, 5)], [WHITE, ss(-0.1, 0.1, c.t) * box(c.e, -50, -40, 4) * ss(52, 40, c.a) * ss(2, 8, c.a)]);
            },
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['ホゥ', [[0.26, 0, [0.4, 0.37], soft()]]], ['カチカチッ', rep(2, [0.04, 0.07, [1.8, 0.9], raw({ am: 100 })])]],
          song: [['ホゥ ホゥ ホゥ ホゥ', rep(4, [0.3, 0.2, [0.41, 0.37], soft()])]] }),
      },
      sandabado: {
        name: 'サンダーバード', r: 4,
        note: '北アメリカの先住民に語りつがれてきた、大きな霊鳥。羽ばたきはかみなりの音に、目の光はいなずまになるという。',
        zones: ['kareki', 'kaedeUp', 'ochibaF'], at: [150, 248, 24],
        chick: ['#6a78b0', '#ffe9a0'], flap: ['#26305c'],
        art: ({ song, pa }) => '<circle cx="50" cy="52" r="50" fill="#8fb4ff" fill-opacity=".22"/>' + song({ back: '#2c3768', belly: '#41508c', wing: '#222b54', bar: '#ffd94a', tail: 'none', leg: '#f0b92e',
          under: pa('M34 56L-18 64L-10 72L-20 78L-8 84L-14 94L36 80Z', '#3f4f9a') + pa('M34 64L2 74L8 79L-14 90L20 80L14 75L36 70Z', '#ffd94a'),
          inside: pa('M38 8H90V46C76 52 58 50 48 40Z', '#dfe8fb') + '<path d="M50 38L58 47L64 42L71 51L77 45L86 52" stroke="#ffd94a" stroke-width="3.600" fill="none" stroke-linejoin="round"/>' + pa('M66 58L54 74H63L56 90L76 70H66L74 58Z', '#ffd94a'), beakD: 'M76 30C92 27 102 38 98 55C93 47 86 48 77 47Z', beak: '#f0b92e', over: '<path d="M58 29L77 33" stroke="#2c3768" stroke-width="4" stroke-linecap="round"/><circle cx="69" cy="37" r="5.200" fill="#ffe45c"/>' }),
        model({ hex, build, V, paint, ss, box }) {
          const night = hex('#232c5a'), deep = hex('#161c3e'), bolt = hex('#ffd23c'), storm = hex('#5f7fe0'), cloud = hex('#dbe5fa');
          return build.inuwashi({ brown: night, dark: deep, gold: cloud, mid: hex('#3a4786'), nape: cloud, covertEdge: storm,
            more: { zoom: 0.78, view: [0.1, 0.02], eye: { a: 48, e: 9, r: 0.052, iris: hex('#ffdc3a') }, lid: hex('#b4c4ea'), beak: { len: 0.25, r: 0.12, hook: 0.16, curve: 0.05, sharp: 0.45, wide: 0.66, e: -8, c: hex('#eeb028') }, stand: { y: -0.96, br: 0.1, hip: [0.02, -0.5], z: 0.19, r: 0.05, toe: 1.8, c: hex('#e6ab2c'), thigh: 0.08 },
              wing: { root: [0.02, 0.22], tip: [-0.58, -1.12], spread: 0.58, zt: 0.2, flight: [deep, night], edge: storm, covert: [night, hex('#2f3b74')], covertEdge: storm, bar: 2, barColor: bolt, flightTip: { c: bolt, from: 0.9 } }, tail: { root: [-0.4, -0.62], dir: [-0.5, -0.88], len: 0.78, width: 0.105, c: (a) => [deep, a > 0.5 ? storm : night], tip: { c: bolt, from: 0.86 } },
              color: (c) => { // むねに、いなずまのもよう
                const z = c.p[2], zig = 0.09 * (Math.abs((((c.y + 1) * 5) % 2 + 2) % 2 - 1) * 2 - 1), s = ss(0.2, 0.8, Math.sin(c.y * 30 + 1.6 * Math.sin(c.z * 16)));
                return paint(night, [hex('#3d4c92'), s * 0.55], [bolt, ss(0.06, 0.14, c.x) * ss(0.055, 0.035, Math.abs(z - zig)) * box(c.y, -0.5, 0.18, 0.04)], [cloud, ss(-0.22, 0.05, c.t + 0.08 * Math.sin(c.z * 30 + c.x * 20))], [hex('#a9bdf0'), c.H * s * 0.35], [hex('#3d4c92'), c.H * ss(0.13, 0.07, c.eye) * 0.8]); } } });
        },
        voice: ({ raw, soft, reed }) => ({ call: [['ゴロッ', [[0.3, 0, [0.5, 0.42, 0.38], raw({ am: 26 })]]], ['キィーッ', [[0.34, 0, [2.2, 3, 2], soft()]]]],
          song: [['キィーン ゴロゴロゴロ', [[0.6, 0.06, [2, 3.1, 2.6, 1.6], soft({ fm: [8, 0.04] })], [0.9, 0, [0.62, 0.48, 0.55, 0.38], reed({ am: 17 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
