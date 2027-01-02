/* はすのいけ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'はすのいけ', base: 10000,
    eggs: [
      { id: 'hasu', name: 'はすのいけのたまご', cost: 5e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#f9d3de', spot: '#6fa56a' },
      { id: 'kondori', name: '金のつばさのたまご', legend: true, cost: 2.5e10, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f2c04a', spot: '#b83a2c' },
    ],
    feeder: { at: [56, 94], roof: ['#b3602f', '#e0973f'], food: ({ berry }) => berry('#e8912c') },
    ground: ['kishiB', 'kishiF'], water: ['ike'],
    zones: ({ between }) => ({
      bodaiUp: (r) => [between(r, 490, 690), 210],
      bodaiLow: (r) => [between(r, 510, 690), 334],
      hasuha: (r) => [between(r, 120, 400), between(r, 444, 456)],
      ike: (r) => [between(r, 110, 390), between(r, 402, 416)],
      kishiB: (r) => [between(r, 130, 520), between(r, 510, 524)],
      kishiF: (r) => [between(r, 80, 490), between(r, 574, 590)],
    }),
    /* 雪の山を映す、ハスの池。花の色は style.css の .hs1 と .hs2 が時間帯でかわる */
    scene: ({ wrap, cloud, leaf, tuft }) => {
      const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="stem" d="M0 0Q3 18 0 44" stroke-width="4" fill="none"/><path class="hs1" d="M0 4C-22 2 -28 -12 -28 -20C-16 -20 -4 -10 0 4ZM0 4C22 2 28 -12 28 -20C16 -20 4 -10 0 4ZM0 4C-16 -8 -18 -24 -14 -34C-4 -26 2 -12 0 4ZM0 4C16 -8 18 -24 14 -34C4 -26 -2 -12 0 4Z"/><path class="hs2" d="M0 4C-10 -8 -10 -28 0 -40C10 -28 10 -8 0 4Z"/></g>`;
      const pad = (x, y, r, c = 'l1') => `<ellipse class="${c}" cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.24}"/><path class="crack" style="stroke-width:1.600;opacity:.28" d="M${x} ${y}l${r * 0.8} ${-r * 0.07}M${x} ${y}l${-r * 0.8} ${-r * 0.06}M${x} ${y}l${r * 0.3} ${r * 0.19}M${x} ${y}l${-r * 0.3} ${r * 0.19}"/>`;
      return wrap(`<circle class="sun" cx="140" cy="110" r="32"/>
    <path class="rock2" d="M0 262L70 176L130 226L236 92L318 190L372 148L470 246L560 168L640 236L720 180L800 248V372H0Z"/>
    <path class="snow1" d="M236 92L318 190L300 198L280 180L262 204L240 172L214 198L196 172L172 198L164 184ZM70 176L112 212L92 222L74 204L54 216L40 212ZM372 148L424 200L404 208L384 190L362 208L344 190L336 178ZM560 168L604 205L584 214L562 196L540 210L522 200ZM720 180L766 216L746 222L722 206L700 216L684 206Z"/>
    ${cloud(40, 214, 0.9)}${cloud(330, 232, 0.8)}${cloud(470, 120, 0.7)}
    <path class="hill1" d="M0 300C110 266 210 268 320 294C430 262 560 262 660 288C710 278 760 276 800 282V400H0Z"/>
    ${[[14, 344, 34], [66, 336, 36], [124, 346, 32], [180, 338, 36], [240, 346, 32], [298, 340, 36], [356, 346, 32], [414, 340, 36], [474, 346, 34], [534, 340, 34]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l1' : 'l2')).join('')}
    <path class="hill2" d="M0 360C160 350 400 352 800 356V470H0Z"/><path class="pond" d="M0 378C160 368 400 370 490 392C566 414 540 452 460 470C330 496 130 498 0 490Z"/>
    <path class="snow1" opacity=".16" d="M150 384L236 440L330 384ZM350 384L392 414L440 388Z"/><path class="ripple" d="M50 398h60M190 390h50M330 398h52M420 424h44M40 430h40"/>
    ${pad(70, 408, 26)}${pad(290, 426, 30, 'l2')}${pad(440, 446, 34)}${lotus(330, 412, 0.62)}${lotus(60, 400, 0.6)}${lotus(456, 430, 0.7)}
    ${pad(130, 450, 62)}${pad(262, 456, 60, 'l2')}${pad(386, 458, 58)}${pad(196, 474, 40)}${pad(40, 466, 38, 'l2')}${lotus(196, 456, 0.8)}${lotus(26, 452, 0.9)}${lotus(330, 470, 0.66)}
    <path class="ground" d="M0 488C140 500 330 496 470 468C580 448 690 440 800 436V600H0Z"/><path class="sandy" opacity=".55" d="M0 496C140 508 330 504 470 476C500 470 520 468 540 464C520 490 380 520 220 522C120 522 50 516 0 512Z"/>
    <g class="bark"><path d="M800 0H752C742 120 752 210 730 300C742 400 722 470 668 512C692 510 708 506 724 498C720 512 716 522 706 534C730 528 744 514 756 498C762 512 766 524 782 536L800 530Z"/><path d="M768 222C680 208 570 206 462 206C455 206 455 215 462 216C570 218 680 228 764 256Z"/><path d="M752 344C680 334 590 332 488 332C481 332 481 341 488 342C590 344 670 354 748 376Z"/><path d="M660 214h7V300C666 306 661 306 660 300ZM610 212h5V270C614 275 611 275 610 270ZM700 340h7V430C706 436 701 436 700 430ZM560 210h4V250h-4ZM640 336h5V392C644 396 641 396 640 392Z"/></g><path class="crack" d="M776 40C770 160 782 300 762 470M790 120C784 240 796 360 780 500"/>
    ${leaf(790, 6, 92, 'l1')}${leaf(700, -4, 62, 'l2')}${leaf(742, 66, 42, 'l1')}${leaf(612, 0, 44, 'l1')}${leaf(454, 206, 20, 'l2')}${leaf(470, 192, 14, 'l1')}${leaf(482, 332, 19, 'l1')}${leaf(560, 204, 13, 'l2')}${leaf(590, 330, 13, 'l2')}
    ${[[100, 540], [300, 540], [450, 530], [610, 510], [740, 560], [560, 580]].map(([x, y]) => tuft(x, y)).join('')}${[[60, 560], [180, 556], [380, 556], [520, 548], [660, 556], [760, 520]].map(([x, y]) => `<g class="hs1"><circle cx="${x}" cy="${y - 5}" r="4"/><circle cx="${x - 5}" cy="${y}" r="4"/><circle cx="${x + 5}" cy="${y}" r="4"/></g><circle class="hs2" cx="${x}" cy="${y - 1}" r="2.600"/>`).join('')}`);
    },
    track: { bpm: 84, grid: 8, key: 60, lead: 'flute',
      A: ['11541154', '5---6-5- 4-3-1--- 2---5--- 4---6-5- 5-6-8--- 6-5-3--- 2-3-5-4- 4-------'],
      A2: ['11541151', '5---6-5- 4-3-1--- 2---5--- 4---6-5- 5-6-8--- 9-8-6--- 7-9-7-5- 8-------'],
      B: ['64156455', '8---a--- b-a-8--- a---8-6- 5---7--- 6-8-a--- b---a-8- 9-7-5-7- 9-------'] },
    yard: {
      water: ['ike', 40, 384, 440, 460],
      items: {
        hsHasu: { name: '白いハス', note: '朝にひらいて、昼にとじる', at: [215, 428, 19], art: ({ P }) => P.lily('#5b9a5c', '#74b06a', '#fdf3ee') },
        hsFune: { name: '木の小舟', note: 'のり手は、鳥だけ', at: [330, 446, 19], art: ({ P }) => ['0 0 190 62', P.pa('M4 12C30 26 160 26 186 12C178 42 150 56 96 56S16 42 4 12Z', '#8a5f3e') + P.pa('M4 12C30 26 160 26 186 12C170 32 130 36 96 36S22 32 4 12Z', '#a97a50') + P.line('M52 30V20H76V32M118 32V20H142V29', '#6f4a2e', 5) + P.line('M14 54q20 6 40 0t42 0t42 0t40 0', '#ffffffb0', 4)] },
        hsMango: { name: 'マンゴーの若木', note: 'あまいにおいに、みんな集まる', at: [140, 548, 19], art: ({ P }) => P.tree('#3f7d48', '#5b9a55', (x, y) => P.el(x, y + 3, 7.4, 9.6, '#f0a22e', 14) + P.el(x + 2.4, y, 3, 4.4, '#e8643a', 14)) },
        hsKame: { name: 'すやきの水がめ', note: '中の水は、いつもつめたい', at: [392, 600, 11], art: ({ P }) => ['0 0 110 112', P.pa('M34 14H76L72 28C98 36 106 58 98 80C90 102 76 110 55 110S20 102 12 80C4 58 12 36 38 28Z', '#c9703f') + P.pa('M38 28C12 36 4 58 12 80C20 102 34 110 50 110C30 92 24 52 46 28Z', '#ad5a30') + P.el(55, 14, 25, 7, '#e08a55') + P.el(55, 14, 18, 4.4, '#8ed0ea') + P.line('M14 58q10 8 20 0t20 0t20 0t22 0', '#f3d9b0', 3.6) + P.line('M12 72H98', '#f3d9b0', 3)] },
        hsMari: { name: 'マリーゴールド', note: 'お日さま色の、花かざりの花', at: [262, 602, 15], art: ({ P }) => P.flowers('#4f8a48', (x, y) => [12, 9, 5.4].map((r, i) => Array.from({ length: 8 }, (_, k) => P.el(x + r * 0.62 * Math.cos(k * 0.785 + i * 0.4), y + r * 0.62 * Math.sin(k * 0.785 + i * 0.4), r * 0.5, r * 0.5, ['#ee8a1e', '#f7a92e', '#ffc94a'][i])).join('')).join('')) },
        hsIwa: { name: '池のほとりの平岩', note: '日なたぼっこの、特等席', at: [468, 544, 15], art: ({ P }) => P.rock('#a39a8e', '#857c72', '#bdb4a6', P.el(30, 60, 12, 5, '#6f9a5c') + P.el(132, 64, 14, 5, '#6f9a5c')) },
      },
      scenes: {
        hsOshaberi: { name: '水がめと話す', items: ['hsKame'], time: ['hiru'], hint: '昼、すやきのかめに向かって、だれかがいろんな声を出している。', text: 'インドハッカは、ものまねがとくい。町でも畑でも、人のそばをへいきで歩く。', cast: { hakka: [[330, 586, 'sing'], [450, 586, 'peck', 1], [330, 586, 'peer']] }, fx: [['note', 340, 520]] },
        hsKanjuku: { name: '赤いしるしの食いしんぼう', items: ['hsMango'], time: ['asa'], hint: '朝、あまい実の木の下。尾のつけ根の赤が、ちらちら。', text: 'シリアカヒヨドリは、じゅくした実が大すき。食べたあと、種をあちこちに落として、森をふやす。', cast: { shiriaka: [[210, 518, 'peck', 1], [70, 518, 'peck'], [210, 518, 'sing', 1]] }, fx: [] },
        hsMushi: { name: '土の中のごちそう', items: ['hsMari'], time: ['asa'], hint: '朝、お日さま色の花のそばで、細長いくちばしが土をつんつん。', text: 'ヤツガシラは、くちばしを土にさしこんで虫をさがす。おどろくと、頭の羽がせんすのようにひらく。', cast: { yatsugashira: [[180, 584, 'peck'], [350, 584, 'peck', 1], [180, 584, 'peer']] }, fx: [] },
        hsKoeru: { name: '雪の山をこえて', items: ['hsFune'], time: ['yu'], hint: '夕方、小舟のわきに、頭にしま2本の旅の鳥がおりてきた。', text: 'インドガンは、ヒマラヤの山やまをこえてわたる。空気のうすい高い空でも、羽ばたきつづけられる。', cast: { indogan: [[140, 410, 'splash'], [210, 410, 'peer'], [140, 410, 'sleep']] }, fx: [['drop', 160, 380]] },
        hsAruku: { name: '葉っぱの上のさんぽ', items: ['hsHasu'], time: ['asa'], hint: '朝、白いハスがひらくころ。しずまずに、池をわたる足あと。', text: 'レンカクは、とても長い足の指で体重をちらして、うかぶ葉の上を歩く。たまごをだくのも、ひなを育てるのもお父さん。', cast: { renkaku: [[120, 448, 'peck'], [270, 452, 'peer'], [390, 454, 'peck', 1]] }, fx: [['petal', 220, 380]] },
        hsHiraku: { name: '百の目がひらく', items: ['hsMari', 'hsKame'], time: ['hiru'], hint: '昼、花とかめのあいだで、さらさらと羽のこすれる音。', text: 'インドクジャクのおすが、かざり羽をひらいた。この長い羽は、毎年ぬけて、また新しくはえてくる。', cast: { kujaku: [[200, 584, 'wing'], [330, 584, 'glow', 1], [200, 584, 'peer']] }, fx: [['star', 260, 460]] },
        hsNiji: { name: '山からおりてきた虹', items: ['hsIwa'], time: ['asa'], hint: '朝、平たい岩のそばに、虹のかけらがころがっている？', text: 'ニジキジは、ヒマラヤの高い山の鳥。つよいくちばしで土をほり、根や虫をさがす。', cast: { nijikiji: [[370, 520, 'peck'], [290, 520, 'peck', 1], [370, 520, 'glow']] }, fx: [] },
        hsOdoru: { name: 'いちばん高いおどり', items: ['hsIwa', 'hsHasu'], time: ['yu'], hint: '夕方、岩とハスのあいだで、長い足がふわりとはねた。', text: 'オオヅルは、つがいで声をあわせ、羽をひろげておどる。頭の高さは、おとなの人と同じくらい。', cast: { oozuru: [[300, 518, 'wing'], [200, 518, 'wing', 1], [300, 518, 'sing']] }, fx: [['note', 260, 330]] },
        hsToware: { name: '実をはこぶくちばし', items: ['hsMango'], time: ['yu'], hint: '夕方、若木の実をくわえて、大きなくちばしが枝へもどる。', text: 'オオサイチョウのめすは、木のうろに入り、入り口を細いすきまだけのこしてふさぐ。おすは、外から実をはこびつづける。', cast: { oosaichou: [[200, 582, 'peck', 1], [560, 334, 'peer', 1], [560, 334, 'still', 1]] }, fx: [] },
        hsYoru: { name: '月のハスいけ', items: ['hsFune'], time: ['yoru'], hint: '夜、小舟がゆれている。池の上で、ねむる影がふたつ。', text: 'インドガンは水の上で、オオヅルは浅い岸で片足立ち。花もとじて、池はしずか。', cast: { indogan: [[150, 410, 'sleep'], [150, 410, 'sleep']], oozuru: [[440, 518, 'sleep', 1], [440, 518, 'sleep', 1]] }, fx: [['zzz', 190, 320]] },
        hsOu: { name: '鳥の王がきた', items: ['hsHasu', 'hsMari', 'hsIwa'], time: ['asa'], hint: '朝、白いハスと、お日さま色の花と、平たい岩。東の空が、金色にかがやく。', text: 'ガルーダは、うまれたとき、あまりのかがやきに火の神とまちがえられたという。クジャクが羽をひらいてむかえている。', cast: { garuda: [[540, 334, 'glow', 1], [540, 334, 'wing', 1], [540, 334, 'glow', 1]], kujaku: [[180, 584, 'wing'], [180, 584, 'glow']] }, fx: [['star', 540, 300], ['petal', 300, 320]] },
      },
    },
    birds: {
      hakka: {
        name: 'インドハッカ', r: 0,
        note: 'カバイロハッカともよばれる。目のまわりとくちばしが黄色。おしゃべりで、ものまねもとくい。',
        zones: ['bodaiLow', 'kishiB', 'kishiF'], at: [560, 334, 13],
        chick: ['#9a8478', '#d9cabd'], flap: ['#5f4335'],
        art: ({ song, pa, el, INK }) => song({ back: '#7c5a48', belly: '#a07a62', wing: '#5f4335', bar: '#fff', tail: 'none', leg: '#efb62c',
          under: pa('M28 62L4 72L8 80L34 76Z', '#3a2b25') + pa('M4 72L8 80L13 79L9 70Z', '#fff'), inside: el(70, 90, 18, 9, '#f6efe6') + pa('M34 34C44 52 64 56 88 54V8H30Z', INK),
          over: pa('M62 37C63 29 74 29 76 36C74 43 66 45 58 42C60 41 61 39 62 37Z', '#f5c02c'), beak: '#f5b82a', beakD: 'M78 35L93 41L78 45Z' }),
        model({ hex, bird, paint, ss, near, K, WHITE }) {
          const brown = hex('#6f4c3a'), light = hex('#936b53'), yel = hex('#efb420');
          return bird({
            balls: [[0, -0.07, 0, 0.55, 0.43, 0.42], [0.37, 0.42, 0, 0.31, 0.28, 0.29], [-0.46, -0.16, 0, 0.36, 0.21, 0.21]], fur: [0.065, 0.035], zoom: 1.03, view: [0.14, 0.05],
            beak: { len: 0.2, r: 0.06, sharp: 0.65, c: yel }, eye: { a: 54, e: 9, r: 0.045, iris: hex('#5a3a22') }, lid: hex('#d9a22a'), stand: { c: hex('#e8b02a'), r: 0.03, toe: 1.25 },
            wing: { root: [0.12, 0], tip: [-0.9, -0.2], spread: 0.38, flight: [hex('#35261f'), hex('#402e25')], edge: hex('#6b4f40'), covert: [brown, hex('#5f4132')], covertEdge: light, flightTip: { c: WHITE, from: 0.42, to: 0.56 } }, tail: { root: [-0.6, -0.15], dir: [-1, -0.24], len: 0.62, n: 7, width: 0.07, c: () => [hex('#2b211d')], tip: { c: WHITE, from: 0.84 } },
            color: (c) => paint(light, [brown, c.B], [hex('#f2ebe2'), ss(-0.05, -0.3, c.x) * ss(-0.22, -0.38, c.y)], [K, ss(-0.16, 0.1, c.t)], [yel, c.H * near((c.a - 64 - 0.3 * (4 - c.e)) / 21, (c.e - 4) / 13, 1)]),
          });
        },
        voice: ({ raw, soft, reed }) => ({ call: [['キュルッ', [[0.12, 0.02, [2.2, 3, 2.4]]]], ['ギャッギャッ', [[0.09, 0.05, [2, 1.6], raw({ am: 60 })], [0.1, 0, [2.1, 1.6], raw({ am: 60 })]]]],
          song: [['キュル ギャ ピューイ コッコッ', [[0.12, 0.05, [2.2, 3, 2.4]], [0.1, 0.06, [2, 1.6], raw({ am: 60 })], [0.34, 0.08, [1.6, 2.8, 2.1], soft()], [0.07, 0.06, [0.9, 0.7], reed()], [0.07, 0.05, [0.9, 0.7], reed()], [0.16, 0, [2.4, 3.2]]]]] }),
      },
      shiriaka: {
        name: 'シリアカヒヨドリ', r: 0,
        note: 'とさかのような黒い頭の羽と、尾のつけ根の赤い羽が目じるし。にぎやかにさえずる。',
        zones: ['bodaiUp', 'bodaiLow', 'kishiB'], at: [620, 210, 12.5],
        chick: ['#8a7c72', '#d6ccc1'], flap: ['#5d4d44'],
        art: ({ song, pa, el, INK }) => song({ back: '#75655a', belly: '#b7a798', wing: '#5d4d44', bar: '#a39384', tail: 'none', leg: '#2f2b2a',
          under: pa('M28 60L-4 78L1 87L34 77Z', '#2f2724') + pa('M-4 78L1 87L6 84.500L1 75Z', '#fff') + pa('M46 22C44 14 43 9 39 3C51 5 60 9 64 18Z', INK), inside: el(36, 84, 15, 10, '#d8342a') + pa('M36 34C46 48 62 54 88 52V8H30Z', INK) + '<path d="M56 64q4 4 8 0t8 0M50 73q4 4 8 0t8 0t8 0M30 52q4 4 8 0" stroke="#8d7c6e" stroke-width="2.200" fill="none"/>', over: '<circle cx="69" cy="37" r="4.800" fill="#5c4a40"/>', beak: INK, beakD: 'M79 36L91 41.500L79 45Z' }),
        model({ hex, song, V, onSurface, paint, ss, WHITE, K }) {
          const brown = hex('#62534a'), pale = hex('#b5a697'), scale = hex('#8f8072');
          return song({
            zoom: 1, view: [0.2, 0.05], beak: { len: 0.17, r: 0.046, c: K }, eye: { iris: hex('#4a2f20') }, lid: hex('#3b3330'), stand: { c: hex('#2c2928'), r: 0.024 },
            wing: { flight: [hex('#4a3d36'), hex('#54463d')], edge: hex('#8d7d70'), covert: brown, covertEdge: hex('#a09081') }, tail: { len: 0.82, c: () => [hex('#2a2320'), hex('#332a26')], tip: { c: WHITE, from: 0.88 } },
            extra(m, { f, hc }) { // 短くとがった、黒い冠羽
              for (let i = 0; i < 18; i++) { const k = i % 3 - 1, r = Math.floor(i / 3) / 5, o = onSurface(f, V.add(hc, V.norm([0.3 - 0.95 * r, 0.94 - 0.14 * r, k * 0.34]), 0.33), -0.02), T = V.add(hc, [-0.34, 0.47 - 0.04 * r, k * 0.03]); m.feather((t) => ({ p: V.mix(o, T, t), n: V.norm([0.3, 1, k * 1.4]) }), 0.065, K, { c: hex('#34343c'), from: 0.6, both: true }, 1); }
            },
            color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.y * 38 + Math.sin(c.z * 30 + c.x * 24) * 1.5)); return paint(pale, [scale, s * 0.8], [brown, c.B * 0.9], [scale, c.B * s * 0.6], [hex('#d2281f'), ss(-0.3, -0.46, c.x) * ss(-0.16, -0.26, c.y)], [K, ss(-0.16, 0.06, c.t)]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['ピーチュ', [[0.1, 0.03, [2.4, 2.9]], [0.1, 0, [2.6, 1.9]]]], ['チッ', [[0.05, 0, [3.2, 2.4]]]]],
          song: [['ビー ケア フル', [[0.13, 0.05, [2, 2.5, 2.2], soft()], [0.12, 0.04, [2.8, 2.3], soft()], [0.18, 0.14, [2.5, 1.8], soft()], [0.13, 0.05, [2, 2.5, 2.2], soft()], [0.12, 0.04, [2.8, 2.3], soft()], [0.2, 0, [2.6, 1.8], soft()]]]] }),
      },
      yatsugashira: {
        name: 'ヤツガシラ', r: 0,
        note: 'せんすのようにひらく頭の羽と、細長いくちばしが目じるし。日本にも、春の旅のとちゅうで、たまに立ちよる。',
        zones: ['kishiB', 'kishiF', 'bodaiLow'], at: [440, 518, 14],
        chick: ['#c99b78', '#f0dcc4'], flap: ['#26272b'],
        art: ({ song, pa, el, INK }) => song({ back: '#e0a075', belly: '#f0c19c', wing: INK, tail: 'none', leg: '#6f6a66',
          under: pa('M28 62L-4 77L1 86L34 77Z', INK) + pa('M10 71L14 81L21 79L17 68Z', '#fff') + Array.from({ length: 8 }, (_, i) => { const a = (-76 + i * 15) / 57.3, p = (r) => `${(60 + r * Math.sin(a)).toFixed(1)} ${(32 - r * Math.cos(a)).toFixed(1)}`, L = 34 + 7 * Math.sin(i * 0.45); return `<path d="M${p(8)}L${p(L)}" stroke="${INK}" stroke-width="7.400" stroke-linecap="round"/><path d="M${p(8)}L${p(L - 7)}" stroke="#eda672" stroke-width="7"/>`; }).join(''),
          inside: el(66, 92, 20, 10, '#fbf3ea'), beak: '#3b3a3c', beakD: 'M78 37C92 37 106 43 114 53C102 47 90 45 78 44Z', over: '<path d="M52 57C46 62 38 66 30 69M56 62C49 68 40 72 31 73.500M44 55.500C38 58 33 62 28 66" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round"/>' }),
        model({ hex, bird, V, onSurface, paint, ss, K, WHITE }) {
          const peach = hex('#dc9a6c'), light = hex('#ecb68e');
          return bird({
            balls: [[0, -0.05, 0, 0.53, 0.39, 0.38], [0.38, 0.42, 0, 0.265, 0.235, 0.235], [0.26, 0.2, 0, 0.27, 0.3, 0.26], [-0.44, -0.12, 0, 0.34, 0.2, 0.2]], neck: [0.24, 0.16, 0], fur: [0.06, 0.032], zoom: 0.94, view: [0.16, 0.2],
            beak: { len: 0.56, r: 0.04, curve: 0.16, sharp: 0.7, e: -6, c: hex('#3a3739') }, eye: { a: 56, e: 8, r: 0.041 }, lid: hex('#d19a72'), stand: { on: 'rock', y: -0.72, c: hex('#77706c'), r: 0.026, rock: hex('#7f9a55') },
            wing: { root: [0.12, 0.02], tip: [-0.84, -0.14], spread: 0.42, flight: [K, hex('#242426')], edge: WHITE, covert: [K, K], covertEdge: WHITE, bar: 3, barColor: WHITE }, tail: { root: [-0.58, -0.11], dir: [-1, -0.22], len: 0.66, n: 7, width: 0.075, c: () => [K], tip: { c: WHITE, from: 0.42, to: 0.58 } },
            extra(m, { f, hc }) { // せんすのような冠羽。先が黒い
              for (let i = 0; i < 20; i++) { const k = i % 2 ? 1 : -1, r = Math.floor(i / 2) / 9, a = 0.78 - 1.75 * r, d = [Math.sin(a), Math.cos(a), 0], o = onSurface(f, V.add(hc, V.norm([d[0], d[1], k * 0.12]), 0.26), -0.03), L = 0.4 + 0.1 * Math.sin(r * 2.6); m.feather((t) => ({ p: V.add(o, [d[0] * L * t - 0.05 * t * t, d[1] * L * t, k * 0.012 * (1 - t)]), n: [0.05, 0, k] }), 0.06, peach, { c: light, from: 0.6, both: true }, 1, { c: K, from: 0.8 }); }
            },
            color: (c) => paint(light, [WHITE, ss(0.0, -0.3, c.x) * ss(-0.15, -0.32, c.y)], [peach, Math.max(c.B, ss(0, 0.3, c.t) * 0.6)], [K, c.B * ss(0.06, -0.06, c.x) * ss(-0.1, 0.25, Math.sin(c.x * 30))], [WHITE, c.B * ss(0.06, -0.06, c.x) * ss(0.25, -0.1, Math.sin(c.x * 30))]),
          });
        },
        voice: ({ soft, raw, rep }) => ({ call: [['ポッ', [[0.11, 0, [0.52, 0.5], soft()]]], ['シャー', [[0.2, 0, [2.6, 2], raw({ am: 80, v: 0.4 })]]]],
          song: [['ポポポ ポポポ', [...rep(2, [0.11, 0.07, [0.53, 0.5], soft()]), [0.11, 0.45, [0.53, 0.5], soft()], ...rep(3, [0.11, 0.07, [0.53, 0.5], soft()])]]] }),
      },
      indogan: {
        name: 'インドガン', r: 1,
        note: '白い頭に、黒い線が2本。ヒマラヤ山脈をこえてわたる、高い空の旅人。',
        zones: ['ike', 'ike', 'kishiF'], at: [180, 410, 18],
        chick: ['#c9bd8c', '#f2e8b8'], flap: ['#8a8f94', -6, 4],
        art: ({ pa, INK, eye }) => `<path d="M40 86V96M54 86V96M34 97H47M49 97H62" stroke="#ee8a2c" stroke-width="3.600" stroke-linecap="round" fill="none"/>${pa('M16 66L-4 62L6 76L22 78Z', '#d5d8da')}
      ${pa('M10 68C8 52 34 42 54 50C76 54 82 74 70 84C52 94 14 92 10 68Z', '#b7bcc0')}${pa('M12 76C24 90 44 92 60 88C40 94 18 92 12 76Z', '#fff')}<path d="M62 58C72 62 75 72 69 82M52 62C62 68 64 78 59 87" stroke="#8a8f94" stroke-width="2.600" fill="none"/>
      <path d="M62 62C82 52 64 38 72 20" stroke="#5d6063" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M64 62C81 52 65 38 72 18" stroke="#fff" stroke-width="4.600" fill="none" stroke-linecap="round"/><ellipse cx="75" cy="16" rx="10" ry="8.600" fill="#fff"/><path d="M78 7.800C72 7.500 68 9.500 66.500 14M73 21C69.500 21.500 66.500 19.500 65.800 17" stroke="${INK}" stroke-width="3.200" fill="none" stroke-linecap="round"/>${pa('M82 10L100 18C97 22 88 23 81 21Z', '#f0982c')}${pa('M96 16.200L100 18C98.500 20 97 21 95 21.500Z', INK)}
      ${pa('M14 64C26 52 48 54 58 64C48 80 26 82 14 64Z', '#8a8f94')}<path d="M24 62q8 5 16 1M28 70q9 4 18 -1M40 58q7 5 14 3" stroke="#dfe2e4" stroke-width="2.400" fill="none" stroke-linecap="round"/>${eye(79, 14, 2.3)}`,
        model({ hex, bird, K, WHITE, paint, ss, box }) {
          const grey = hex('#8f959a'), pale = hex('#c3c8cb'), dark = hex('#54575a'), neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.17 - 0.06 * Math.min(1, t * 1.6); return [0.4 + 0.1 * Math.sin(t * 4), 0.08 + 0.66 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[-0.05, -0.14, 0, 0.66, 0.39, 0.41], [0.45, 0.82, 0, 0.195, 0.15, 0.145], [-0.58, -0.06, 0, 0.34, 0.21, 0.23], ...neckBalls], neck: [0.4, 0.2, 0], k: 0.13, fur: [0.06, 0.026], zoom: 0.88, view: [0.02, 0.1], yaw: -0.66,
            beak: { len: 0.22, r: 0.068, wide: 1, sharp: 0.45, up: -0.2, c: (t) => (t > 0.86 ? K : hex('#ec922a')), e: -12 }, eye: { a: 56, e: 8, r: 0.028, iris: hex('#3a2a20') }, lid: hex('#e4e2dc'), stand: { on: 'rock', y: -0.86, z: 0.17, hip: [-0.05, -0.45], r: 0.034, toe: 1.5, c: hex('#e88526'), rock: hex('#7f9a55') },
            wing: { root: [0.16, 0.0], tip: [-0.98, 0.04], spread: 0.4, flight: [hex('#4b4f53'), hex('#5b6064')], edge: hex('#a8aeb2'), covert: [grey, hex('#9ba1a6')], covertEdge: hex('#e4e7e9') }, tail: { root: [-0.76, -0.02], dir: [-1, 0.06], len: 0.34, width: 0.08, n: 5, c: () => [pale], tip: { c: WHITE, from: 0.75 } },
            color: (c) => { const s = ss(0.3, 0.8, Math.sin(c.x * 20 + c.y * 9)), n = ss(0.02, 0.14, c.t); return paint(pale, [grey, s * 0.55], [grey, c.B * 0.9], [WHITE, ss(-0.25, -0.5, c.x) * ss(-0.1, -0.35, c.y)], [dark, n], [WHITE, n * box(c.a, 78, 116, 8)], [WHITE, ss(0.72, 0.8, c.t)], [K, c.H * ss(62, 78, c.a) * box(c.e, 26, 42, 4)], [K, c.H * ss(112, 124, c.a) * box(c.e, -14, 2, 4)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ガァン', [[0.24, 0, [0.52, 0.6, 0.5], reed()]]], ['グッ', [[0.1, 0, [0.5, 0.42], reed()]]]],
          song: [['ガァン ガァン ガァン', rep(3, [0.27, 0.15, [0.54, 0.64, 0.5], reed({ am: 20 })])]] }),
      },
      renkaku: {
        name: 'レンカク', r: 1,
        note: '長い足の指で、ハスの葉の上をすいすい歩く。夏は、首のうしろが金色になり、尾が長くのびる。',
        zones: ['hasuha', 'hasuha', 'kishiB'], at: [270, 452, 15],
        chick: ['#c9a878', '#f5ead2'], flap: ['#fbfaf6', -4, 2],
        art: ({ pa, INK, el, eye }) => `<path d="M42 72L38 97M54 72L58 97M24 97.500H54M44 97.500H76" stroke="#7f9183" stroke-width="2.600" stroke-linecap="round" fill="none"/><path d="M22 60C2 50 -18 56 -36 80" stroke="#2d221c" stroke-width="5.600" fill="none" stroke-linecap="round"/><path d="M22 62C4 56 -10 62 -24 82" stroke="#46352a" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${pa('M14 62C18 44 42 42 60 48C76 52 74 70 60 75C42 80 16 78 14 62Z', '#3e2c22')}<path d="M62 58C74 50 66 42 72 32" stroke="#26231f" stroke-width="13.500" stroke-linecap="round" fill="none"/><path d="M62.500 58C74 50 66 42 72 32" stroke="#f2bf45" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M68 60C78 51 70 43 75 33" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>${el(75, 28, 9, 8.4, '#fff')}${pa('M66 24C68 19 74 18 78 20C74 23 70 26 67 30Z', INK)}${pa('M82 25L99 31L82 32Z', '#6f8796')}
      ${pa('M56 54C40 46 24 54 12 66C28 76 50 74 58 64C60 60 59 56 56 54Z', '#fdfcf8')}<path d="M48 62C40 67 30 68 22 66" stroke="#d8d2c6" stroke-width="2.400" fill="none" stroke-linecap="round"/>${pa('M12 66C20 64 26 66 32 72C24 73 17 70 12 66Z', INK)}${eye(78, 27, 2.5)}`,
        model({ hex, bird, V, K, WHITE, paint, ss, box }) {
          const brown = hex('#3a281f'), gold = hex('#eab236'), neckBalls = Array.from({ length: 5 }, (_, i) => { const t = i / 4; return [0.36 + 0.1 * t, 0.16 + 0.34 * t, 0, 0.17 - 0.045 * t, 0.14, 0.16 - 0.045 * t]; });
          return bird({
            balls: [[0, -0.02, 0, 0.5, 0.31, 0.31], [0.47, 0.57, 0, 0.18, 0.155, 0.15], [-0.4, 0.0, 0, 0.28, 0.18, 0.18], ...neckBalls], neck: [0.34, 0.14, 0], k: 0.15, fur: [0.055, 0.028], zoom: 0.84, view: [-0.2, 0.0], yaw: -0.64,
            beak: { len: 0.22, r: 0.034, sharp: 0.6, c: hex('#71889a'), e: -8 }, eye: { a: 58, e: 8, r: 0.035 }, lid: hex('#e8e4da'), stand: { on: 'rock', y: -0.78, hip: [0, -0.22], z: 0.11, r: 0.02, toe: 2.5, thigh: 0.03, c: hex('#7c9488'), rock: hex('#5c9a5c') },
            wing: { root: [0.16, 0.02], tip: [-0.66, 0.0], spread: 0.36, flight: [WHITE, hex('#eeece6')], edge: hex('#dcd8ce'), covert: WHITE, covertEdge: hex('#e2ddd2'), flightTip: { c: K, from: 0.84 } }, tail: { root: [-0.56, 0.04], dir: [-1, 0.1], len: 0.5, width: 0.05, n: 5, c: () => [brown, K] },
            extra(m) { for (let i = 0; i < 4; i++) { const k = (i - 1.5) / 1.5, L = 1.25 - 0.16 * Math.abs(i - 1.2); m.feather((t) => ({ p: [-0.52 - L * t, 0.06 + 0.3 * Math.sin(t * 2.1) * (0.8 + 0.1 * i) - 0.62 * t * t, k * (0.04 + 0.1 * t)], n: V.norm([0.2 - 0.9 * t, 1, k * 0.5]) }), 0.05, i % 2 ? brown : hex('#2a1d17'), { c: hex('#5a4233'), from: 0.6, both: true }, -1); } }, // しなる長い尾
            color: (c) => { const w = c.a, n = ss(-0.02, 0.1, c.t); return paint(brown, [hex('#54392b'), c.B * 0.5], [WHITE, n], [gold, n * ss(112, 126, w) * (1 - c.H * ss(8, 18, c.e))], [K, n * box(w, 100, 113, 4) * ss(20, 8, c.e)], [K, c.H * ss(112, 122, w) * box(c.e, 10, 34, 6)]); },
          });
        },
        voice: ({ reed, soft }) => ({ call: [['ミャウ', [[0.2, 0, [1.1, 1.5, 0.9], reed()]]], ['チュー', [[0.18, 0, [1.9, 1.4], soft()]]]],
          song: [['ミーオウ ミーオウ', [[0.34, 0.12, [1.1, 1.6, 0.9], reed()], [0.36, 0, [1.1, 1.6, 0.85], reed()]]]] }),
      },
      kujaku: {
        name: 'インドクジャク', r: 2,
        note: 'かざり羽をひらくと、目玉もようがずらり。長い羽は尾ではなく、尾の上にはえた羽。インドの国の鳥。',
        zones: ['kishiB', 'kishiF'], at: [230, 584, 20], runs: true, // 飛べるが、ふだんは歩いてくらす
        chick: ['#b89468', '#efdcb4'], flap: ['#a8794e', -4, 8],
        art: ({ pa, el, eye, INK }) => { const fan = (n, r, w, a0, a1, s) => Array.from({ length: n }, (_, i) => { const a = (a0 + i * (a1 - a0) / (n - 1)) / 57.3, q = (d) => [40 + d * Math.sin(a), 66 - d * Math.cos(a)].map((v) => +v.toFixed(1)), [x, y] = q(r), [x1, y1] = q(10); return `<path d="M${x1} ${y1}L${x} ${y}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>${el(x, y, 6, 6, '#c9a63c')}${el(x, y, 4.4, 4.4, '#27a6a4')}${el(x, y, 2.5, 2.5, '#1f3f9a')}`; }).join('');
          return `${fan(17, 62, 14, -104, 92, '#2f8f5a')}${fan(13, 46, 13, -98, 84, '#37a066')}${fan(9, 31, 12, -92, 76, '#45b070')}<path d="M40 82V96M51 82V96M35 97H45M47 97H57" stroke="#8f8578" stroke-width="2.800" stroke-linecap="round" fill="none"/>
      ${pa('M18 64C22 50 44 48 58 54C70 60 66 78 54 84C38 90 18 82 18 64Z', '#2c5fb8')}${pa('M50 56C56 46 56 30 62 18L77 20C76 34 78 46 72 60C66 74 54 72 50 56Z', '#2b62cc')}${pa('M22 66C30 54 46 56 54 64C46 80 30 82 22 66Z', '#a8794e')}<path d="M28 66q6 5 12 0t12 0M32 74q5 4 10 0" stroke="#f0dfc0" stroke-width="2.600" fill="none"/>
      <path d="M66 11L60 0M68 10L66 -3M71 10L73 -3M73 11L80 -1" stroke="#cfe0ea" stroke-width="1.400"/>${[[60, 0], [66, -3.500], [73, -3.500], [80, -1]].map(([x, y]) => el(x, y, 2.800, 2.800, '#2f86c8')).join('')}${el(70, 17, 9, 8.2, '#2b62cc')}${pa('M64 13.500C70 10 76 11 79 14L76 15.500C72 14 68 14 64 15.500ZM66 21C70 23.500 75 23 77 20L72 18.500Z', '#fff')}${pa('M78 14L90 20L77 22Z', '#8d9196')}${eye(72, 17, 2.6)}`; },
        model({ hex, bird, V, KIND, ss, paint, near, box, K, WHITE }) {
          const blue = hex('#1f4fc4'), teal = hex('#1a8fa0'), green = hex('#2c8a54'), lime = hex('#7fb648'), bronze = hex('#b98a3a'), navy = hex('#17246e'), neckBalls = Array.from({ length: 7 }, (_, i) => { const t = i / 6; return [0.36 + 0.08 * Math.sin(t * 3), 0.2 + 0.62 * t, 0, 0.19 - 0.075 * Math.min(1, t * 1.5), 0.14, 0.18 - 0.07 * Math.min(1, t * 1.5)]; });
          return bird({
            balls: [[0, -0.02, 0, 0.5, 0.37, 0.35], [0.43, 0.92, 0, 0.165, 0.14, 0.13], [-0.4, 0.02, 0, 0.3, 0.25, 0.25], ...neckBalls], neck: [0.34, 0.24, 0], k: 0.16, fur: [0.05, 0.022], zoom: 0.55, view: [-0.12, 0.42], yaw: -0.86, lid: blue,
            beak: { len: 0.17, r: 0.042, hook: 0.03, c: hex('#8a8c88') }, eye: { a: 58, e: 8, r: 0.029 }, stand: { on: 'rock', y: -1.0, hip: [0, -0.3], z: 0.14, r: 0.032, toe: 1.4, thigh: 0.05, c: hex('#8f8678'), rock: hex('#7f9a55') },
            wing: { root: [0.1, 0.04], tip: [-0.62, -0.18], spread: 0.4, flight: [hex('#a8683a'), hex('#b8784a')], edge: hex('#d8a878'), covert: [hex('#e2d3b4'), hex('#4a3a30')], covertEdge: hex('#cbb690') }, tail: { root: [-0.56, 0.04], dir: [-1, 0.34], len: 0.34, width: 0.08, n: 7, c: () => [hex('#7a5a40')] },
            extra(m, { hc }) { // ひらいたかざり羽。先に目玉もよう
              for (const [n, L, x, w] of [[25, 1.72, -0.03, 0.1], [22, 1.4, 0, 0.095], [19, 1.08, 0.03, 0.09], [14, 0.76, 0.06, 0.085]]) for (let i = 0; i < n; i++) {
                const a = (i / (n - 1) * 2 - 1) * 1.72, at = (d) => [-0.46 + x - 0.16 * d / 1.7, 0.04 + d * Math.cos(a), d * Math.sin(a)], up = [0, Math.cos(a), Math.sin(a)], side = [0, -Math.sin(a), Math.cos(a)];
                m.feather((t) => ({ p: at(L * t), n: V.norm([1, 0.1, 0]) }), w, green, { c: lime, from: 0.55, both: true }, -1, { c: bronze, from: 0.86 });
                for (const s of [-1, 1]) m.grid(18, 6, (u, t) => { const b = u * 2 * Math.PI * s, c = at(L * 0.935); return { p: V.add(V.add(V.add(c, up, Math.cos(b) * 0.088 * t), side, Math.sin(b) * 0.07 * t), [s * 0.016, 0, 0]), n: [s, 0, 0], c: t < 0.45 ? navy : t < 0.75 ? hex('#22a8b4') : bronze, uv: [u, t], kind: KIND.feather, bone: -1 }; });
              }
              for (let i = 0; i < 9; i++) { const k = i / 4 - 1, o = V.add(hc, [-0.03 - 0.01 * Math.abs(k), 0.1, 0]), d = [-0.05 + 0.16 * k, 0.23 - 0.03 * k * k, 0.035 * k]; m.tube([0, 1, 2, 3].map((j) => V.add(o, d, j / 3)), () => 0.006, hex('#d8dfd8'), KIND.ring, 1, 6); m.feather((t) => ({ p: V.add(o, d, 0.86 + 0.36 * t), n: [0, 0, 1] }), 0.03, teal, { c: blue, from: 0.5, both: true }, 1); }
            },
            color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.a * 0.2 + c.y * 26) * Math.sin(c.z * 26)); return paint(blue, [hex('#3f7ae4'), s * 0.45], [hex('#1d3f5c'), ss(0.02, -0.25, c.x) * ss(0.05, -0.1, c.t)], [green, c.B * ss(0.2, 0, c.x)], [lime, c.B * ss(0.2, 0, c.x) * s * 0.7], [teal, box(c.t, 0.0, 0.25, 0.1) * 0.4], [WHITE, c.H * box(c.a, 32, 84, 6) * box(c.e, 18, 30, 3)], [WHITE, c.H * box(c.a, 40, 88, 6) * box(c.e, -20, -6, 3)], [K, c.H * box(c.a, 20, 56, 5) * box(c.e, -4, 15, 3)]); },
          });
        },
        voice: ({ reed, soft }) => ({ call: [['ミャーオ', [[0.5, 0, [0.8, 1.15, 0.75], reed()]]], ['カッ', [[0.09, 0, [1, 0.7], reed()]]]],
          song: [['ミャーオ ミャーオ', [[0.56, 0.16, [0.8, 1.2, 0.72], reed()], [0.6, 0, [0.82, 1.22, 0.7], reed()]]]] }),
      },
      nijikiji: {
        name: 'ニジキジ', r: 2,
        note: 'ヒマラヤの高い山にすむ、虹色にかがやくキジ。頭に、へらのような羽がゆれる。ネパールの国の鳥。',
        zones: ['kishiB', 'kishiF'], at: [420, 582, 17], runs: true, // 飛べるが、ふだんは歩いてくらす
        chick: ['#a08058', '#e6d2aa'], flap: ['#2f4fb0', -4, 8],
        art: ({ song, pa, el }) => song({ back: '#3157c4', belly: '#20232c', wing: '#2447a8', bar: '#3fc0c8', tail: 'none', leg: '#a8987c',
          under: pa('M28 58L-6 68C-12 73 -10 82 -2 85L36 78Z', '#d9793a') + '<path d="M26 66L-4 75" stroke="#f0a468" stroke-width="2.600"/>' + pa('M26 54L16 64L20 70L36 68Z', '#fff') + '<path d="M58 20C56 10 52 4 46 -2M61 19C61 8 60 2 57 -6M64 19C67 9 68 4 68 -4" stroke="#1f7a5c" stroke-width="1.800" fill="none"/>' + [[45, -3, -40], [56.500, -7, -15], [68, -6, 5]].map(([x, y, r]) => el(x, y, 3.2, 5, '#2aa678', r)).join(''),
          inside: pa('M34 8H90V42C78 48 58 46 48 36Z', '#1f8f66') + pa('M50 36C58 46 74 48 88 42V52C74 58 58 56 46 44Z', '#c9582c') + pa('M40 36C44 34 48 36 50 42C54 52 58 58 54 62C46 58 38 48 40 36Z', '#a8b83a') + '<path d="M40 52q5 4 10 0M34 60q5 4 10 0" stroke="#3fc0c8" stroke-width="2.600" fill="none"/>', over: '<circle cx="69" cy="37" r="6.400" fill="#3f9ad8"/>', beak: '#5a5650', beakD: 'M78 34C87 34 94 40 95 47C90 45 84 46 78 46Z' }),
        model({ hex, bird, V, KIND, ss, paint, near, box, WHITE, K }) {
          const green = hex('#137a55'), copper = hex('#c0501f'), lime = hex('#8fa832'), blue = hex('#2448c0'), violet = hex('#4a2f9e'), teal = hex('#2fb0bc'), rust = hex('#cf6f30');
          return bird({
            balls: [[0, -0.07, 0, 0.56, 0.45, 0.43], [0.42, 0.56, 0, 0.225, 0.2, 0.19], [0.33, 0.28, 0, 0.25, 0.34, 0.24], [-0.44, -0.04, 0, 0.33, 0.27, 0.26]], neck: [0.3, 0.16, 0], fur: [0.07, 0.034], zoom: 0.9, view: [0.0, 0.1], yaw: -0.78, lid: hex('#3b8fcc'),
            beak: { len: 0.2, r: 0.055, hook: 0.055, curve: 0.03, c: hex('#4f4a44') }, eye: { a: 58, e: 8, r: 0.039 }, stand: { on: 'rock', y: -0.88, hip: [0, -0.44], r: 0.036, toe: 1.3, c: hex('#a39a80'), rock: hex('#8d8f86') },
            wing: { root: [0.14, 0.04], tip: [-0.72, -0.18], spread: 0.46, flight: [hex('#1c2040'), hex('#26305c')], edge: hex('#3c5ca8'), covert: [blue, violet], covertEdge: teal }, tail: { root: [-0.62, -0.02], dir: [-1, -0.12], len: 0.56, width: 0.12, n: 9, spread: 0.1, c: () => [rust, hex('#dd8444')] },
            extra(m, { hc }) { // へらの形の冠羽
              for (let i = 0; i < 7; i++) { const k = i / 3 - 1, o = V.add(hc, [-0.03 - 0.02 * Math.abs(k), 0.14, 0.03 * k]), d = [-0.16 + 0.03 * (i % 3), 0.3 - 0.05 * k * k, 0.11 * k]; m.tube([0, 1, 2, 3].map((j) => V.add(o, [d[0] * (j / 3) ** 1.5, d[1] * j / 3, d[2] * j / 3])), () => 0.009, green, KIND.ring, 1, 6); m.feather((t) => ({ p: V.add(o, d, 0.84 + 0.5 * t), n: V.norm([0.4, 0.2, k + 0.6]) }), 0.05, hex('#1c9a70'), { c: teal, from: 0.6, both: true }, 1); }
            },
            color: (c) => { const s = ss(0.1, 0.8, Math.sin(c.a * 0.3 + c.y * 24) * Math.sin(c.z * 24 + c.x * 10)), nape = ss(95, 125, c.a); return paint(hex('#15161c'), [blue, c.B], [teal, c.B * s * 0.8], [violet, c.B * ss(0, -0.3, c.x) * 0.6], [WHITE, ss(-0.4, -0.5, c.x) * ss(0.0, 0.1, c.y)], [copper, box(c.t, 0.05, 0.62, 0.1) * ss(40, 62, c.a)], [lime, box(c.t, -0.1, 0.5, 0.12) * nape], [green, ss(0.55, 0.72, c.t)], [hex('#2fa67c'), c.H * s * 0.5], [hex('#3b94d4'), c.H * near((c.a - 56) / 26, (c.e - 6) / 20, 1)]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['カーリュー', [[0.34, 0, [1.3, 2.1, 1.9], soft()]]], ['ピッ', [[0.1, 0, [2, 2.4], soft()]]]],
          song: [['ピューイ ピューイ ピューイ', rep(3, [0.36, 0.14, [1.3, 2.2, 1.9], soft()])]] }),
      },
      oozuru: {
        name: 'オオヅル', r: 3,
        note: '飛ぶ鳥の中で、いちばん背が高い。頭から首が赤い。つがいは長くいっしょにくらす。',
        zones: ['kishiB', 'kishiF'], at: [330, 518, 22],
        chick: ['#c49a6c', '#f0dcb8'], flap: ['#8f9aa4', -6, 2],
        art: ({ pa, el, eye }) => `<path d="M44 64L42 97M54 64L56 97M36 97.500H49M50 97.500H64" stroke="#dd8f8c" stroke-width="2.800" stroke-linecap="round" fill="none"/>${pa('M26 46C10 52 2 66 0 80C14 78 30 70 38 58Z', '#7f8a95')}
      ${pa('M14 54C18 38 42 34 58 40C70 45 68 62 54 66C38 70 16 68 14 54Z', '#a6b0b9')}<path d="M57 50C76 42 56 24 66 4" stroke="#a6b0b9" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M65 33C64 24 61 16 65 5" stroke="#eef1f3" stroke-width="8.400" fill="none" stroke-linecap="round"/><path d="M62.600 18C62 12 63 6 67 1" stroke="#d23a2c" stroke-width="8.800" fill="none" stroke-linecap="round"/>${el(69, -1, 7.6, 6.6, '#d23a2c')}${pa('M64 -6C68 -9 74 -7 76 -3C72 -4 68 -4 64 -3Z', '#c3cdbb')}${pa('M75 -4L97 3L75 3.500Z', '#a9b08c')}
      ${pa('M52 46C38 40 22 46 10 60C26 68 46 66 54 56Z', '#8f9aa4')}<path d="M44 50C36 50 28 54 20 60M47 56C40 58 32 61 26 64" stroke="#d3dae0" stroke-width="2.400" fill="none" stroke-linecap="round"/>${eye(71, -1.500, 2.3)}`,
        model({ hex, bird, WHITE, V, ss, paint }) {
          const grey = hex('#8d98a2'), pale = hex('#bcc5cc'), red = hex('#c42c20'), neckBalls = Array.from({ length: 8 }, (_, i) => { const t = i / 7, r = 0.15 - 0.08 * Math.min(1, t * 1.8); return [0.34 + 0.16 * Math.sin(t * 2.0), 0.26 + 0.86 * t, 0, r, 0.13, r]; });
          return bird({
            balls: [[0, 0.1, 0, 0.47, 0.27, 0.27], [0.53, 1.2, 0, 0.145, 0.105, 0.1], [-0.34, 0.08, 0, 0.27, 0.2, 0.2], ...neckBalls], neck: [0.34, 0.3, 0], k: 0.12, fur: [0.06, 0.026], cell: 0.03, zoom: 0.74, view: [0.02, 0.1], yaw: -0.6,
            beak: { len: 0.4, r: 0.037, sharp: 0.7, c: hex('#a3a888'), e: -6 }, eye: { a: 58, e: 8, r: 0.024, iris: hex('#e8862a') }, lid: red, stand: { on: 'rock', y: -1.44, hip: [-0.02, -0.08], z: 0.09, x: 0.02, r: 0.02, c: hex('#cf8a84'), thigh: 0.03, rock: hex('#7f9a55') },
            wing: { root: [0.16, 0.12], tip: [-0.68, 0.02], spread: 0.32, flight: [hex('#5d666f'), hex('#6d7780')], edge: pale, covert: grey, covertEdge: hex('#c9d1d7') }, tail: { root: [-0.45, 0.06], dir: [-1, -0.3], len: 0.3, width: 0.07, n: 5, c: () => [hex('#6a747d')] },
            extra(m) { for (let i = 0; i < 13; i++) { const k = i / 6 - 1; m.feather((t) => ({ p: [-0.26 - 0.48 * t - 0.05 * Math.abs(k) * t, 0.31 - 0.05 * Math.abs(k) + 0.07 * Math.sin(t * 2.6) - (0.4 + 0.1 * Math.abs(k)) * t * t, k * (0.17 + 0.05 * t)], n: V.norm([-0.5 * t, 1, k * 0.9]) }), 0.05, i % 2 ? grey : pale, { c: hex('#d9dfe4'), from: 0.6, both: true }, 0); } },
            trim: (c) => 1 - 0.75 * ss(0.68, 0.76, c.t),
            color: (c) => paint(hex('#9fa9b2'), [grey, c.B * 0.6], [WHITE, ss(0.34, 0.55, c.t)], [red, ss(0.68, 0.76, c.t)], [hex('#b9c4ae'), c.H * ss(34, 44, c.e)], [hex('#a8b0a4'), c.H * ss(0.045, 0.03, V.len([0, (c.a - 98) / 400, (c.e - 2) / 300]))]),
          });
        },
        voice: ({ reed, rep }) => ({ call: [['クワァ', [[0.3, 0, [0.7, 0.95, 0.8], reed({ am: 20 })]]], ['コロロ', [[0.3, 0, [0.5, 0.56], reed({ am: 26 })]]]],
          song: [['クワァー カッカッ クワァー', [[0.5, 0.06, [0.7, 1, 0.85], reed({ am: 18 })], ...rep(2, [0.1, 0.05, [1.15, 1], reed()]), [0.56, 0, [0.7, 1.05, 0.8], reed({ am: 18 })]]]] }),
      },
      oosaichou: {
        name: 'オオサイチョウ', r: 3,
        note: '大きな黄色いくちばしの上に、かぶとのようなかざり。羽ばたくと、汽車のような音がひびく。',
        zones: ['bodaiUp', 'bodaiLow'], at: [520, 210, 20],
        chick: ['#4b4645', '#c9bd9c'], flap: ['#26262b'],
        art: ({ song, pa, el, INK }) => song({ back: '#2b2b31', belly: '#303037', wing: '#212126', bar: '#f3e2ac', tail: 'none', leg: '#6f6f68',
          under: pa('M30 60L-16 82L-10 93L36 78Z', '#fbf8ee') + pa('M-2 75.500L4 87L14 83L9 70Z', INK), inside: pa('M30 8H90V58C74 66 52 60 42 46C36 38 34 24 30 8Z', '#f2d98a') + pa('M60 24H90V50C76 52 62 46 58 36C57 31 58 27 60 24Z', INK) + el(70, 100, 24, 14, '#f4efe2'),
          beakD: 'M76 30C98 26 116 38 120 60C108 49 94 47 77 48Z', beak: '#f3c444', over: pa('M58 26C56 14 66 10 80 11C92 12 103 18 106 28C98 30 88 29 76 31Z', '#f5b92e') + '<path d="M62 15C74 20 90 20 102 22" stroke="#d98f1f" stroke-width="2.400" fill="none"/><path d="M78 40C94 38 108 45 118 57" stroke="#c9892a" stroke-width="1.800" fill="none"/>' + pa('M112 47C117 51 119 55 120 60C117 57 113 54 109 52Z', '#e8643a') + '<circle cx="69" cy="37" r="5.400" fill="#d8382c"/>' }),
        model({ hex, bird, V, KIND, WHITE, paint, ss, near, K }) {
          const black = hex('#1a1a1f'), yel = hex('#edb52c'), cream = hex('#f0dc98'), soft = hex('#2c2c34');
          return bird({
            balls: [[0, -0.1, 0, 0.48, 0.46, 0.42], [0.28, 0.58, 0, 0.27, 0.24, 0.23], [0.2, 0.26, 0, 0.25, 0.34, 0.24], [-0.34, -0.34, 0, 0.32, 0.27, 0.25]], neck: [0.16, 0.18, 0], k: 0.2, fur: [0.08, 0.045], zoom: 0.78, view: [0.16, 0.02], yaw: -0.76, lid: hex('#3a3234'),
            beak: { len: 0.7, r: 0.14, curve: 0.3, hook: 0.03, sharp: 0.6, wide: 0.62, up: -0.1, e: -8, c: (t) => V.mix(V.mix(hex('#e9a828'), hex('#f5dd94'), ss(0.1, 0.6, t)), hex('#e0603a'), ss(0.84, 1, t) * 0.8) }, eye: { a: 58, e: 2, r: 0.042, iris: hex('#c62c20') },
            stand: { y: -0.88, hip: [0.0, -0.5], z: 0.15, r: 0.038, toe: 1.45, thigh: 0.05, c: hex('#6f716a') },
            wing: { root: [0.04, 0.08], tip: [-0.66, -0.6], spread: 0.46, flight: [black, hex('#212128')], edge: hex('#3a3a44'), covert: [black, soft], covertEdge: hex('#3f3f49'), bar: 1, barColor: hex('#f0dfa8'), flightTip: { c: WHITE, from: 0.88 } }, tail: { root: [-0.5, -0.42], dir: [-0.8, -0.62], len: 0.95, width: 0.1, n: 7, c: () => [WHITE, hex('#f4efe2')], tip: { c: K, from: 0.6, to: 0.78 } },
            extra(m, { hc }) { // くちばしの上の、平たいかぶと。上が少しくぼむ
              m.grid(36, 22, (u, t) => { const a = u * Math.PI * 2, b = t * Math.PI, d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], sq = (v, e) => Math.sign(v) * Math.abs(v) ** e, x = sq(d[0], 0.7) * 0.33, z = sq(d[2], 0.7) * 0.145, dip = d[1] > 0 ? 0.035 * (1 - (z / 0.145) ** 2) : 0;
                return { p: V.add(hc, [0.17 + x, 0.24 + sq(d[1], 0.6) * (d[1] > 0 ? 0.1 : 0.2) - dip - 0.34 * Math.max(0, x) ** 1.7 - 0.14 * Math.max(0, -x), z]), n: V.norm([d[0] / 0.33, d[1] / 0.1, d[2] / 0.145]), c: V.mix(V.mix(yel, hex('#f6cf5a'), ss(0.2, 0.9, d[1])), black, ss(-0.84, -0.97, d[0]) * 0.9), uv: [u, t], kind: KIND.beak, bone: 1 }; });
            },
            color: (c) => paint(black, [soft, ss(0.4, 0.9, Math.sin(c.z * 26 + c.x * 9)) * 0.7], [WHITE, ss(-0.36, -0.5, c.y) * ss(0.1, -0.1, c.x)], [cream, ss(-0.12, 0.06, c.t)], [yel, ss(0.1, 0.7, c.t) * ss(80, 130, c.a) * 0.7], [black, c.H * ss(98, 84, c.a) * ss(-38, -28, c.e)]),
          });
        },
        voice: ({ reed, raw, rep }) => ({ call: [['コッ', [[0.13, 0, [0.5, 0.42], reed()]]], ['グァッ', [[0.2, 0, [0.62, 0.5], raw({ am: 40 })]]]],
          song: [['コッ コッ グァーグァー', [...rep(3, [0.12, 0.1, [0.5, 0.42], reed()]), ...rep(2, [0.34, 0.1, [0.56, 0.72, 0.5], raw({ am: 36 })])]]] }),
      },
      garuda: {
        name: 'ガルーダ', r: 4,
        note: 'インドの神話にうたわれる、鳥の王。金色にかがやく体で、神ヴィシュヌをのせて空をかける。',
        zones: ['bodaiUp', 'kishiF'], at: [620, 210, 22],
        chick: ['#f2c04a', '#fff3c4'], flap: ['#c23a2a'],
        art: ({ song, pa }) => '<circle cx="50" cy="50" r="50" fill="#ffd75a" fill-opacity=".28"/>' + song({ back: '#f0b02e', belly: '#ffd467', wing: '#c23a2a', bar: '#ffe08a', tail: 'none', leg: '#e0902a',
          under: '<g fill="none" stroke-linecap="round" stroke-width="8"><path d="M32 66C14 62 0 66 -14 78" stroke="#c23a2a"/><path d="M34 70C18 70 4 78 -6 92" stroke="#f0b02e"/><path d="M34 74C24 78 14 86 10 97" stroke="#2f8f7a"/></g>' + pa('M72 20C62 6 42 2 24 8C32 10 36 13 38 16C30 16 22 20 16 27C26 25 32 26 36 29C30 31 25 36 23 42C32 38 38 38 44 40Z', '#f0b02e') + '<path d="M60 17C52 11 44 9 36 9M52 22C44 19 36 20 29 22.500M46 31C40 30 36 32 32 35" stroke="#c23a2a" stroke-width="3" fill="none" stroke-linecap="round"/>',
          inside: pa('M56 20C66 18 80 20 90 26V50C78 54 64 50 57 42C54 34 54 26 56 20Z', '#fff8ea') + '<path d="M44 48C52 58 66 62 82 56" stroke="#2f8f7a" stroke-width="4.400" fill="none"/><path d="M46 54C54 64 68 67 82 62" stroke="#c23a2a" stroke-width="3" fill="none"/><path d="M56 74q5 4 10 0t10 0M52 83q5 4 10 0t10 0" stroke="#e59a26" stroke-width="2.800" fill="none"/>', beakD: 'M76 30C92 27 102 38 98 55C93 47 86 48 77 47Z', beak: '#e8922a', over: '<path d="M59 29L77 33" stroke="#c77f1c" stroke-width="3.600" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#ffd24a"/>' }),
        model({ hex, build, V, onSurface, paint, ss, box, near, WHITE }) {
          const gold = hex('#e9a722'), light = hex('#ffdc78'), red = hex('#b82f20'), jade = hex('#1f8468'), face = hex('#fff4dc');
          return build.inuwashi({ brown: gold, dark: hex('#c47f16'), gold: light, mid: light, nape: gold, covertEdge: light,
            more: { zoom: 0.76, view: [0.1, 0.08], eye: { a: 48, e: 9, r: 0.05, iris: hex('#f0a81e') }, lid: hex('#f0d9a0'), beak: { len: 0.25, r: 0.12, hook: 0.15, curve: 0.05, sharp: 0.45, wide: 0.66, e: -8, c: hex('#e08a24') }, stand: { y: -0.96, br: 0.1, hip: [0.02, -0.5], z: 0.19, r: 0.05, toe: 1.8, c: hex('#dc8c24'), thigh: 0.08 },
              wing: { root: [0.02, 0.22], tip: [-0.58, -1.12], spread: 0.58, zt: 0.2, flight: [red, hex('#c9402c')], edge: light, covert: [red, hex('#a02718')], covertEdge: light, bar: 2, barColor: gold, flightTip: { c: gold, from: 0.88 } }, tail: { root: [-0.4, -0.62], dir: [-0.5, -0.88], len: 0.8, width: 0.105, c: (a) => [a > 0.5 ? jade : red, gold], tip: { c: light, from: 0.86 } },
              extra(m, { f, hc }) { // 炎のように立つ、金の冠羽
                for (let i = 0; i < 21; i++) { const k = i % 3 - 1, r = Math.floor(i / 3) / 6, a = 0.1 - 1.5 * r, o = onSurface(f, V.add(hc, V.norm([Math.sin(a), Math.cos(a), k * 0.4]), 0.33), -0.03), L = 0.27 + 0.08 * Math.sin(r * 3.1); m.feather((t) => ({ p: V.add(o, [(0.5 * Math.sin(a) - 0.75 - 0.5 * t) * L * t, (0.75 * Math.cos(a) - 0.25 * t) * L * t + 0.06 * t, k * 0.05 * t]), n: V.norm([0.3, 0.3, k + 0.15]) }), 0.06, k ? gold : red, { c: light, from: 0.6, both: true }, 1, { c: k ? light : gold, from: 0.82 }); }
              },
              color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.y * 30 + 1.6 * Math.sin(c.z * 16))); return paint(gold, [light, s * 0.65], [jade, box(c.t, -0.26, -0.12, 0.03) * ss(115, 90, c.a)], [red, box(c.t, -0.38, -0.29, 0.03) * ss(115, 90, c.a)], [face, c.H * ss(92, 76, c.a) * ss(40, 28, c.e)], [hex('#e0a64a'), c.H * ss(0.12, 0.07, c.eye) * 0.8]); } } });
        },
        voice: ({ soft, reed }) => ({ call: [['クァーン', [[0.44, 0, [0.9, 1.6, 1.2], soft({ fm: [6, 0.03] })]]], ['キィッ', [[0.18, 0, [2.2, 2.8, 2], soft()]]]],
          song: [['キィーン クァーーン', [[0.5, 0.08, [1.8, 2.8, 2.2], soft({ fm: [7, 0.04] })], [0.8, 0, [0.9, 1.4, 1.8, 1.2], reed({ am: 12, v: 0.5 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
