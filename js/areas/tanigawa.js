/* たにがわ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'たにがわ', base: 1900,
    eggs: [
      { id: 'seseragi', name: 'せせらぎのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#c6e4da', spot: '#4f8a80' },
      { id: 'tsukiyo', name: 'ほたるのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#3b3663', spot: '#e6d58e' },
    ],
    feeder: { at: [56, 97], roof: ['#3f6357', '#648f7e'], food: ({ berry }) => berry('#c8452f') },
    ground: ['moss'], water: [],
    zones: ({ between }) => ({
      buna: (r) => { const x = between(r, 80, 310); return [x, 222 + (330 - x) * 0.04]; },
      crest: (r) => [between(r, 580, 740), 334],
      log: (r) => [between(r, 90, 310), 404],
      stone: (r) => { const [x, y] = [[130, 484], [262, 510], [392, 484], [530, 508]][Math.floor(r() * 4)]; return [x + between(r, -10, 10), y]; },
      moss: (r) => [between(r, 80, 480), between(r, 572, 590)],
    }),
    /* 滝のある深い谷。夜はホタルが光る */
    scene: ({ wrap, cloud, leaf, el, tuft }) => {
      const boulder = (x, y, w) => `<path class="rock2" d="M${x - w} ${y + 24}C${x - w} ${y + 4} ${x - w * 0.7} ${y - 3} ${x} ${y - 3}C${x + w * 0.7} ${y - 3} ${x + w} ${y + 4} ${x + w} ${y + 24}Z"/><path class="hill2" d="M${x - w * 0.9} ${y + 6}C${x - w * 0.7} ${y - 6} ${x + w * 0.7} ${y - 6} ${x + w * 0.9} ${y + 6}C${x + w * 0.4} ${y + 12} ${x - w * 0.4} ${y + 2} ${x - w * 0.9} ${y + 6}Z"/><path class="foam" d="M${x - w - 8} ${y + 25}q${w / 2 + 4} 7 ${w + 8} 0t${w + 8} 0"/>`;
      return wrap(`${cloud(330, 60, 0.8)}<path class="hill1" d="M0 90C110 80 220 130 300 210L360 300V460H0ZM800 60C690 80 590 130 520 210L460 300V460H800Z"/>${[[60, 110, 50], [150, 130, 44], [230, 176, 40], [560, 180, 42], [640, 130, 48], [730, 96, 54]].map(([x, y, r]) => leaf(x, y, r, 'l2')).join('')}
    <path class="hill2" d="M0 190C120 190 230 220 330 320V460H0ZM800 170C680 180 580 230 480 320V460H800Z"/>${[[70, 300, 40], [170, 306, 36], [250, 330, 32], [560, 270, 36], [650, 236, 42], [750, 210, 46]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l1' : 'l2')).join('')}
    <path class="rock2" d="M306 460C312 380 322 300 346 246L376 222H438L470 250C492 310 500 390 506 460Z"/><path class="crack" d="M340 290C334 330 344 360 330 410M476 290C484 330 470 370 486 420"/><path class="pond" d="M376 222H438C446 300 452 380 456 456H362C364 380 370 300 376 222Z"/><path d="M388 230C384 300 380 370 378 446M404 226V436M420 230C426 300 430 370 434 446" stroke="#fff" stroke-opacity=".75" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="60 16"/>
    <path class="pond" d="M0 450C200 436 600 436 800 450V570H0Z"/><g fill="#fff" fill-opacity=".7">${[[362, 452, 20], [392, 458, 24], [426, 458, 24], [456, 452, 18]].map(([x, y, r]) => el(x, y, r, r * 0.45, '#fff')).join('')}</g><path class="ripple" d="M40 520h56M180 470h50M320 534h64M470 480h44M610 480h60M690 516h64"/>
    <path class="rock2" d="M540 466C546 410 540 370 556 332C640 326 720 326 800 322V470Z"/><path class="crack" d="M600 356C594 390 606 420 600 450M690 350C684 390 698 420 690 456"/><path class="hill2" d="M548 336C640 322 720 324 800 316V344C770 358 740 340 710 350C670 340 640 358 600 346C580 354 556 350 548 336Z"/>${tuft(570, 332)}${tuft(770, 326)}
    <path class="ground" d="M0 412C30 408 60 412 84 430L100 470H0Z"/><g class="bark"><path d="M20 402H326C342 402 342 432 326 432H20Z"/><path d="M0 0H44C40 160 44 300 56 440H0Z"/><path d="M34 244C130 232 230 226 324 222C330 222 330 232 324 233C230 244 130 262 40 290Z"/></g><ellipse cx="328" cy="417" rx="9" ry="15" class="wood1"/><path class="hill2" d="M90 402H270C262 412 240 406 220 410C190 414 150 406 90 402Z"/><path class="crack" d="M120 420h60M210 424h70"/>
    ${leaf(20, 10, 80, 'l1')}${leaf(110, 6, 50, 'l2')}${leaf(16, 100, 38, 'l2')}${leaf(328, 226, 16, 'l1')}${leaf(316, 214, 11, 'l2')}
    ${boulder(130, 484, 46)}${boulder(262, 510, 48)}${boulder(392, 484, 40)}${boulder(530, 508, 46)}${boulder(700, 490, 34)}
    <path class="ground" d="M0 556C160 540 300 558 430 552C560 540 680 550 800 538V600H0Z"/>${[[30, 562], [330, 566], [510, 560], [770, 556]].map(([x, y]) => tuft(x, y)).join('')}<path d="M190 566q-14 -30 -34 -26M190 566q-2 -34 4 -42M190 566q12 -28 32 -26" class="stem"/>
    <g style="--sun:#e9ff9a">${[[90, 340], [210, 380], [300, 470], [470, 400], [560, 300], [640, 440], [180, 540], [420, 540], [740, 400]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="15"/><circle class="glow" cx="${x}" cy="${y}" r="7"/><circle class="glow" cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`);
    },
    track: { bpm: 84, grid: 8, key: 60, lead: 'box',
      A: ['16251645', '5.8.a.8. a---8.6. 9.6.9.b. a---9--- 8.5.8.a. c---a.8. b.a.8.6. 7-9-----'],
      A2: ['16251451', '5.8.a.8. a---8.6. 9.6.9.b. a---9--- 8.5.8.a. b---8.6. 9.b.9.7. 8-------'],
      B: ['44116255', 'b---8.6. 8---b--- a---8.5. a------- a.8.6.8. 9---b--- 9.7.9.b. a---9---'] },
    yard: {
      items: {
        tgShishi: { name: 'ししおどし', note: '水がたまると、コーン', at: [225, 598, 14], art: ({ P }) => ['0 0 112 84', P.pa('M44 30H52V84H44Z', '#6b8a3f') + P.pa('M68 30H76V84H68Z', '#7d9d4b') + P.line('M14 24L104 56', '#8fb052', 15) + P.line('M30 26l-3 9M60 37l-3 9M86 46l-3 9', '#6b8a3f', 3) + P.el(12, 23, 5, 7, '#46602a', -20) + P.el(98, 78, 14, 6, '#8d8981') + P.el(18, 78, 17, 6, '#8d8981') + P.line('M4 6L20 14', '#7d9d4b', 8) + P.line('M20 15V22', '#a9def5', 3)] },
        tgWasabi: { name: 'ワサビの花', note: 'きれいな水にだけ育つ', at: [110, 600, 14], art: ({ P }) => P.flowers('#4c8f4c', (x, y) => P.petals(x - 6, y + 3, 3.4, '#fff', '#e8e08a') + P.petals(x + 6, y + 2, 3.4, '#fff', '#e8e08a') + P.petals(x, y - 6, 3.4, '#fff', '#e8e08a')) },
        tgIwa: { name: 'しぶきの岩', note: '流れのまんなかの足場', at: [620, 530, 15], art: ({ P }) => P.rock('#7d7a74', '#605d58', '#94918a', P.line('M2 72Q40 60 80 70T158 70', '#ffffffcc', 5)) },
        tgUro: { name: '大きなうろ', note: '大きな鳥もはいれる、古い木', at: [685, 340, 11], art: ({ P }) => P.stump('#7a5a40', '#5b412d', '#a07b56') },
        tgKoke: { name: 'コケの丸い巣', note: 'コケをあつめた、小さな家', at: [145, 410, 11], art: ({ P }) => P.mound('#6f9a4c', '#557d3a', '#6f9a4c', P.el(76, 44, 13, 12, '#33291c') + P.line('M40 60l12 4M96 66l14 -4M60 20l12 -2', '#93bb68', 4)) },
        tgMomiji: { name: 'モミジ', note: '水べにかぶさる、赤い葉', at: [330, 592, 18], art: ({ P }) => P.tree('#d9582f', '#ee8a3a', (x, y) => P.pa(`M${x} ${y - 9}l3 6 7 -2 -4 6 3 6 -9 -2 -9 2 3 -6 -4 -6 7 2Z`, '#f7b545')) },
      },
      scenes: {
        tgShippo: { name: 'しぶきとしっぽ', items: ['tgIwa'], time: ['asa'], hint: '朝、流れの中の岩で、黄色い鳥が長い尾を上下に。', text: 'キセキレイは、尾をふりながら水べの虫をさがす。飛びたった虫も、空中でつかまえる。', cast: { kisekirei: [[600, 482, 'peck'], [645, 482, 'peck', 1], [610, 482, 'peer']] }, fx: [['drop', 580, 500]] },
        tgSuichu: { name: '水の中のさんぽ', items: ['tgIwa'], time: ['hiru'], hint: '昼、岩からとぷん。こげ茶の鳥が、水の底を歩いている。', text: 'カワガラスは、流れにもぐって川底の虫をさがす。カラスとは、べつのなかま。', cast: { kawagarasu: [[620, 482, 'peer', 1], [560, 516, 'splash'], [620, 482, 'peck']] }, fx: [['drop', 565, 495]] },
        tgOokina: { name: '小さな体の大きな歌', items: ['tgKoke'], time: ['asa'], hint: '朝、コケの家の上。尾をぴんと立てて、滝にまけない声で歌うのは？', text: 'ミソサザイは、とても小さいのに、谷じゅうにひびく声で歌う。コケで丸い巣をつくるのも得意。', cast: { misosazai: [[145, 364, 'sing'], [145, 364, 'sing', 1]] }, fx: [['note', 150, 290]] },
        tgRuri: { name: '赤い葉と青い鳥', items: ['tgMomiji'], time: ['asa'], hint: '朝、赤い葉の上に、空のかけらのような青。', text: 'オオルリは、日本でとくに歌の美しい鳥のひとつ。赤い葉の中で、青がいっそうあざやか。', cast: { ooruri: [[300, 505, 'sing'], [365, 510, 'sing', 1]] }, fx: [['note', 330, 420], ['leaf', 330, 480]] },
        tgHin: { name: 'ヒンカラカラ', items: ['tgWasabi'], time: ['asa'], hint: '朝、白い花のそばから、小さな馬のいななき？', text: 'コマドリの「ヒンカラカラ」という声は、馬のいななきのよう。だから「駒鳥」と名がついた。', cast: { komadori: [[180, 592, 'sing'], [70, 592, 'sing']] }, fx: [['note', 140, 490]] },
        tgTobikomi: { name: '夕ぐれの急降下', items: ['tgIwa'], time: ['yu'], hint: '夕方、岩の上でかんむりをゆらしていた白黒の鳥が、ふいに水へ。', text: 'ヤマセミは、日本のカワセミのなかまでいちばん大きい。魚をくわえたら、岩にたたきつけてから食べる。', cast: { yamasemi: [[620, 482, 'peer', 1], [545, 512, 'splash'], [620, 482, 'peck', 1]] }, fx: [['drop', 550, 490]] },
        tgKumataka: { name: '森のかくれ見はり', items: ['tgUro'], time: ['hiru'], hint: '昼、古い木の上で、だれにも気づかれずに森を見おろす大きな鳥。', text: 'クマタカは、はばの広い翼で、木のあいだをすりぬけて飛ぶ。待つあいだは、木にとけこんでいる。', cast: { kumataka: [[680, 264, 'peer', 1], [680, 264, 'wing', 1], [680, 264, 'peer', 1]] }, fx: [] },
        tgMamori: { name: '村をまもる神さま', items: ['tgUro'], time: ['yoru'], hint: '夜、古い木のほらに、とても大きな影がすわっている。', text: 'シマフクロウは、アイヌの人びとに、村をまもる神とうやまわれてきた。大きな木のうろで子を育てる。', cast: { shimafukuro: [[680, 264, 'peer', 1], [680, 264, 'sing', 1], [680, 264, 'peer', 1]] }, fx: [['star', 650, 190]] },
        tgKon: { name: 'コーン、にびっくり', items: ['tgShishi'], time: ['hiru'], hint: '昼、竹がコーンと鳴るたびに、2羽がぴょんとはねる。', text: 'コマドリとキセキレイは、なんど聞いてもおどろいてしまう。それでも、また近よってくる。', cast: { komadori: [[130, 592, 'peer'], [115, 592, 'wing'], [130, 592, 'peer']], kisekirei: [[325, 592, 'peer', 1], [340, 592, 'wing', 1], [325, 592, 'peer', 1]] }, fx: [['drop', 180, 560]] },
        tgFune: { name: '赤い葉の舟', items: ['tgMomiji'], time: ['yu'], hint: '夕方、赤い葉がつぎつぎ川へ。それを追いかける、こげ茶の鳥。', text: 'ながれる葉を、カワガラスが見おくる。ひとつ、またひとつ。', cast: { kawagarasu: [[262, 516, 'peer'], [130, 488, 'peck'], [262, 516, 'peer', 1]] }, fx: [['leaf', 300, 470], ['leaf', 180, 440]] },
        tgHanashi: { name: '苔と花のないしょ話', items: ['tgKoke', 'tgWasabi'], time: ['yu'], hint: '夕方、コケの家と白い花。谷でいちばん小さな鳥と、だいだい色の鳥が顔をよせる。', text: 'ミソサザイとコマドリは、どちらもうす暗い谷が好き。いい場所を、教えあっているのかもしれない。', cast: { misosazai: [[190, 594, 'peer', 1], [190, 594, 'sing', 1]], komadori: [[100, 594, 'sing'], [100, 594, 'peer']] }, fx: [['note', 145, 490]] },
        tgNue: { name: 'ヒョー、ヒョー', items: ['tgMomiji', 'tgUro', 'tgShishi'], time: ['yoru'], hint: '赤い葉と、古い木のほらと、竹の音。夜の谷に、さびしい声がする。', text: 'ぬえが「ヒョー、ヒョー」と鳴く。都の人をこわがらせた声の正体は、トラツグミだともいわれる。', cast: { nue: [[120, 588, 'glow'], [120, 588, 'sing']], shimafukuro: [[680, 264, 'peer', 1], [680, 264, 'peer', 1]] }, fx: [['star', 130, 450]] },
      },
    },
    birds: {
      kisekirei: {
        name: 'キセキレイ', r: 0,
        note: 'おなかの黄色いセキレイ。長い尾を上下にふりながら、川の石をわたり歩く。',
        zones: ['stone', 'log', 'moss'], at: [262, 510, 12.5],
        chick: ['#9da5a8', '#f5e9a4'], flap: ['#33383c'],
        art: ({ song, pa }) => song({ back: '#7f8d97', belly: '#f7d93c', wing: '#33383c', bar: '#f1f1ec', tail: 'long', tailC: '#2c3135', leg: '#c79a86',
          under: '<path d="M30 69L-8 86" stroke="#2c3135" stroke-width="5.4" stroke-linecap="round"/>', inside: pa('M34 44C46 48 58 40 86 38V8H30Z', '#7f8d97') + pa('M58 48C66 44 78 44 86 42V54C76 60 64 58 58 48Z', '#23272a') + '<path d="M54 30C64 26 76 28 86 32M54 47C62 45 72 45 82 43" stroke="#fff" stroke-width="3" fill="none"/>', beakD: 'M79 37L95 41L79 44Z', beak: '#2f3337' }),
        model({ hex, song, K, WHITE, paint, ss, box }) {
          const grey = hex('#74828c'), yellow = hex('#f2cf2c');
          return song({
            balls: [[0, -0.06, 0, 0.52, 0.36, 0.34], [0.38, 0.36, 0, 0.27, 0.25, 0.25], [-0.48, -0.1, 0, 0.36, 0.18, 0.18]], zoom: 0.94, view: [-0.04, 0.05], beak: { len: 0.2, r: 0.036, c: K }, stand: { on: 'rock', c: hex('#c39280'), r: 0.02 }, lid: hex('#8b98a1'),
            wing: { flight: [hex('#24282b'), hex('#2f3437')], edge: hex('#d9dcd8'), covert: hex('#3a4145'), covertEdge: hex('#a5adb0') }, tail: { len: 1.15, width: 0.05, n: 7, c: (a) => (a > 0.7 ? [WHITE] : [hex('#22272a')]) },
            color: (c) => paint(yellow, [grey, Math.max(c.B, ss(0.1, 0.3, c.t) * ss(-16, -6, c.e))], [hex('#a9b13c'), c.B * ss(-0.4, -0.6, c.x)], [K, ss(0.1, 0.24, c.t) * ss(-20, -30, c.e) * ss(88, 66, c.a)], [WHITE, c.H * box(c.a, 24, 140, 8) * box(c.e, 18, 25, 3)], [WHITE, c.H * box(c.a, 22, 112, 8) * box(c.e, -21, -14, 3)]),
          });
        },
        voice: ({ rep }) => ({ call: [['チチン', [[0.05, 0.04, [6.2, 6.8]], [0.08, 0, [6.9, 6.2]]]], ['チンチン', rep(2, [0.06, 0.07, [6.8, 6.1]])]],
          song: [['チチチッ ツィツィツィ', [...rep(3, [0.05, 0.04, [6.2, 6.8]]), [0.08, 0.08, [5.2, 5.8]], ...rep(5, [0.08, 0.05, [5, 6]])]]] }),
      },
      kawagarasu: {
        name: 'カワガラス', r: 0,
        note: 'チョコレート色の小鳥。速い流れにもぐって、川底を歩き、虫をつかまえる。',
        zones: ['stone'], at: [130, 484, 12.5],
        chick: ['#7c6a5e', '#b8a99d'], flap: ['#3d281d'],
        art: ({ song }) => song({ back: '#4f3527', belly: '#5d4030', wing: '#3d281d', bar: '#6f4f3b', tail: 'short', tailC: '#3d281d', leg: '#a0a4a8',
          inside: '<path d="M52 60q6 4 12 0t12 0M50 70q6 4 12 0t12 0M52 80q6 4 12 0t12 0" stroke="#76553f" stroke-width="2.2" fill="none"/>', over: '<circle cx="69" cy="37" r="5" fill="#8a6d59"/>', beakD: 'M79 37L94 41L79 44Z', beak: '#2b2421' }),
        model({ hex, song, ss, paint }) {
          const choco = hex('#46301f'), light = hex('#5f4431');
          return song({
            balls: [[0, -0.08, 0, 0.52, 0.44, 0.43], [0.34, 0.36, 0, 0.31, 0.28, 0.29], [-0.4, -0.12, 0, 0.32, 0.23, 0.23]], beak: { len: 0.19, r: 0.04, c: hex('#241d1a') }, eye: { iris: hex('#5b4030') }, stand: { on: 'rock', c: hex('#8f959a'), r: 0.03 }, lid: hex('#d8d2ca'),
            wing: { tip: [-0.74, -0.18], flight: [hex('#2f2018'), hex('#39281d')], edge: hex('#6b4e3a'), covert: hex('#3f2b1f'), covertEdge: hex('#6b4e3a') }, tail: { len: 0.38, dir: [-1, 0.12], c: () => [hex('#34241a')] },
            color: (c) => { const s = ss(0.2, 0.7, Math.sin(c.z * 24) * Math.sin(c.y * 28 + c.x * 8)); return paint(choco, [light, s * 0.6 * (1 - c.B)], [hex('#6e4f39'), c.H * 0.4]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ビッ', [[0.09, 0, [4, 3.6], raw({ am: 80 })]]], ['ビッビッ', rep(2, [0.08, 0.07, [4, 3.6], raw({ am: 80 })])]],
          song: [['ビュルビュル チュイ ジュクジュク', [...rep(3, [0.09, 0.03, [2.8, 4], { fm: [40, 0.3] }]), [0.14, 0.05, [4.6, 5.4, 4.2]], ...rep(4, [0.07, 0.03, [3.6, 3], raw({ am: 70 })])]]] }),
      },
      misosazai: {
        name: 'ミソサザイ', r: 1,
        note: '10センチほどの小さな体で、おどろくほど大きな声でさえずる。短い尾をぴんと立てる。',
        zones: ['log', 'moss', 'stone'], at: [150, 404, 9.5],
        chick: ['#96745a', '#cdb193'], flap: ['#5f3f27'],
        art: ({ song, pa }) => song({ back: '#7d5535', belly: '#a37a54', wing: '#5f3f27', bar: '#94694a', tail: 'none', leg: '#c0937a', under: pa('M30 70L16 40L28 38L42 60Z', '#5f3f27') + '<path d="M19 47l10 -3M23 55l10 -3" stroke="#a37a54" stroke-width="2.4"/>',
          inside: '<path d="M52 31C62 27 74 28 86 33" stroke="#d6b58e" stroke-width="3" fill="none"/><path d="M50 62l6 2M60 66l6 2M70 62l6 2M52 74l6 2M62 78l6 2M71 73l6 2M46 28l5 3M54 20l5 3M36 56l5 3" stroke="#5f3f27" stroke-width="2.4" stroke-linecap="round"/>', beakD: 'M79 37L93 41L79 44Z', beak: '#4a382c' }),
        model({ hex, song, ss, paint, box }) {
          const brown = hex('#74502f'), dark = hex('#432c1a'), buff = hex('#c39a6e');
          return song({
            balls: [[0, -0.06, 0, 0.47, 0.42, 0.4], [0.3, 0.32, 0, 0.32, 0.29, 0.29], [-0.36, -0.06, 0, 0.29, 0.24, 0.24]], zoom: 1.12, view: [0.06, 0.08], beak: { len: 0.2, r: 0.034, curve: 0.02, c: hex('#4b392c') }, stand: { c: hex('#b98a70'), r: 0.022 }, lid: buff,
            wing: { tip: [-0.62, -0.1], flight: [hex('#553821'), hex('#64442a')], edge: hex('#a37a52'), covert: hex('#6b4a2d'), covertEdge: hex('#a98058'), bar: 3, barColor: hex('#a98058') }, tail: { root: [-0.5, 0.06], dir: [-0.45, 0.9], len: 0.42, width: 0.055, c: () => [hex('#5d3f26'), hex('#8d6743')] },
            color: (c) => { const s = ss(0.3, 0.7, Math.sin(c.y * 36 + Math.sin(c.z * 14) * 1.4) * Math.sin(c.x * 20 + c.z * 9)); return paint(hex('#9a734c'), [brown, Math.max(c.B, c.H * 0.7)], [dark, s * 0.7], [buff, c.H * box(c.a, 22, 138, 8) * box(c.e, 17, 25, 4)], [buff, ss(0.0, 0.2, c.t) * ss(-14, -30, c.e) * 0.6]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['チャッ', [[0.05, 0, [4.4, 3.6], raw({ am: 90 })]]], ['チャチャッ', rep(2, [0.04, 0.05, [4.4, 3.6], raw({ am: 90 })])]],
          song: [['ツイツイツイ ピリリリリ チュイチュイ', [...rep(4, [0.07, 0.03, [4.6, 6]]), ...rep(14, [0.03, 0.015, [6.4, 5.4]]), [0.16, 0.03, [4, 5.2]], ...rep(4, [0.06, 0.03, [6.2, 4.6]]), ...rep(10, [0.03, 0.015, [5.2, 4.4]])]]] }),
      },
      ooruri: {
        name: 'オオルリ', r: 1,
        note: '谷川の高いこずえで、すんだ声でさえずる。あざやかなるり色なのはオス。',
        zones: ['buna', 'crest'], at: [300, 223, 12],
        chick: ['#8b8f9a', '#e8e2d8'], flap: ['#174a9a'],
        art: ({ song, pa }) => song({ back: '#1f5fc0', belly: '#fbfaf5', wing: '#174a9a', bar: '#4f93ea', tail: 'mid', tailC: '#174a9a', leg: '#3a3436',
          inside: pa('M56 34C64 30 78 32 88 34V54C78 62 60 60 50 52Z', '#1b2130') + '<path d="M46 26C54 16 66 14 76 20" stroke="#4fa0f5" stroke-width="4" fill="none" stroke-linecap="round"/>', over: '<circle cx="69" cy="37" r="4.8" fill="#4d5870"/>', beakD: 'M79 37L92 41L79 44Z', beak: '#1f2126' }),
        model({ hex, song, K, paint, WHITE, ss }) {
          const blue = hex('#1d56b4'), bright = hex('#3f8fee');
          return song({
            beak: { len: 0.16, r: 0.044, c: K }, stand: { c: hex('#2b2729') }, lid: hex('#28304a'),
            wing: { flight: [hex('#1b2338'), hex('#212c47')], edge: hex('#2f6fd0'), covert: hex('#1c4f9f'), covertEdge: bright }, tail: { len: 0.66, c: () => [hex('#1a3f86'), hex('#2f6fd0')] },
            color: (c) => paint(WHITE, [hex('#19233c'), ss(0.02, 0.18, c.y) * ss(-0.1, 0.1, c.x)], [blue, c.B], [blue, c.H], [bright, c.H * ss(24, 42, c.e) * 0.9], [K, ss(0.2, 0.4, c.t) * ss(100, 84, c.a) * ss(16, 6, c.e)]),
          });
        },
        voice: ({ raw, rep }) => ({ call: [['クッ', [[0.05, 0, [1.9, 1.5], raw()]]], ['ピーリー', [[0.18, 0.03, [4.2, 4]], [0.2, 0, [3.6, 3.3]]]]],
          song: [['ピールーリー ジジッ', [[0.28, 0.04, [4.4, 4.2]], [0.24, 0.04, [3.6, 3.4]], [0.3, 0.05, [4, 3.7]], [0.2, 0.05, [3, 2.8]], ...rep(2, [0.06, 0.04, [4.6, 4], raw({ am: 95 })])]]] }),
      },
      komadori: {
        name: 'コマドリ', r: 2,
        note: '「ヒンカラカラ」という声が、馬のいななきに似ているので「駒鳥」。',
        zones: ['log', 'moss', 'crest'], at: [270, 404, 12],
        chick: ['#a57a5c', '#e2c3a4'], flap: ['#934722'],
        art: ({ song, pa, el }) => song({ back: '#b4582a', belly: '#9aa0a4', wing: '#934722', bar: '#c97844', tail: 'mid', tailC: '#c25b28', leg: '#d8a48f',
          inside: pa('M34 46C44 58 70 62 86 54V8H30Z', '#ee7a2c') + '<path d="M48 59C58 65 72 66 84 60" stroke="#3c4146" stroke-width="4.4" fill="none"/>' + el(66, 90, 16, 8, '#f3f2ee'), beakD: 'M79 37L92 41L79 44Z', beak: '#2b2a2c' }),
        model({ hex, song, paint, WHITE, ss, box }) {
          const orange = hex('#e26a22'), rust = hex('#a34e25'), grey = hex('#83898d');
          return song({
            beak: { len: 0.16, r: 0.04, c: hex('#2a292b') }, stand: { c: hex('#d09884'), r: 0.024 }, lid: hex('#c9632a'),
            wing: { flight: [hex('#6f3a20'), hex('#7f4426')], edge: hex('#bd7345'), covert: hex('#94491f'), covertEdge: hex('#c47a4a') }, tail: { len: 0.56, c: () => [hex('#b04f22'), hex('#d97a3f')] },
            color: (c) => paint(grey, [WHITE, ss(-0.2, -0.45, c.y)], [rust, c.B], [orange, ss(0.12, 0.28, c.t)], [rust, c.H * ss(30, 48, c.e) * 0.6], [hex('#33383c'), box(c.y, -0.06, 0.02, 0.025) * ss(0.08, 0.22, c.x)]),
          });
        },
        voice: ({ rep }) => ({ call: [['ツン', [[0.06, 0, [4.8, 4.2]]]], ['ヒン', [[0.14, 0, [4.2, 4.3]]]]],
          song: [['ヒンカラカラカラ', [[0.18, 0.05, [4.2, 4.3]], ...rep(11, [0.045, 0.02, [3.7, 2.8]])]]] }),
      },
      yamasemi: {
        name: 'ヤマセミ', r: 2,
        note: '白黒のまだらと、ぼさぼさのかんむり。カワセミよりずっと大きく、川魚をとる。',
        zones: ['buna', 'log', 'crest'], at: [610, 334, 15.5],
        chick: ['#a5adb3', '#f3f5f5'], flap: ['#4b555d'],
        art: ({ song, pa }) => song({ back: '#6f7a83', belly: '#fdfdfb', wing: '#4b555d', bar: '#fff', tail: 'mid', tailC: '#59636b', leg: '#8d8a86',
          under: '<g stroke="#3b444b" stroke-width="6" stroke-linecap="round" fill="none"><path d="M46 28C38 22 34 14 34 6M54 22C48 14 46 6 48 -1M62 19C60 11 62 3 66 -3M42 36C32 32 26 26 22 18"/></g><path d="M37 16l4 -2M49 9l5 -1M62 7l5 1M29 27l4 -3M43 24l4 -3" stroke="#fff" stroke-width="3"/>',
          inside: pa('M38 38C50 26 66 26 86 32V8H30Z', '#4b555d') + '<path d="M46 29h5M56 21h5M58 28h5M68 20h5M70 27h5M35 55h5M40 49h4" stroke="#fff" stroke-width="3"/><path d="M50 52C60 58 74 58 84 52" stroke="#5d6870" stroke-width="5" stroke-dasharray="4 3" fill="none"/>', over: '<path d="M44 88.6Q48 89.2 52 89C70 88 80 77 80 62C80 57 80.4 53 80.7 49" stroke="#c3ced6" stroke-width="1.5" fill="none"/><path d="M30 68l6 -4M38 70l7 -5M46 70l7 -6" stroke="#fff" stroke-width="2.6"/>', beakD: 'M78 34L108 42L78 47Z', beak: '#39424a' }),
        model({ hex, song, V, ss, paint, box }) {
          const slate = hex('#46505a'), pale = hex('#f4f5f2');
          return song({
            balls: [[0, -0.1, 0, 0.45, 0.47, 0.42], [0.26, 0.44, 0, 0.4, 0.34, 0.34], [-0.32, -0.26, 0, 0.33, 0.27, 0.25]], fur: [0.08, 0.05], zoom: 0.92, view: [0.06, 0.12], beak: { len: 0.56, r: 0.078, sharp: 0.72, c: (t) => (t > 0.88 ? hex('#c9ccc8') : hex('#363e45')), e: -8 }, eye: { a: 50, e: 6, r: 0.052 }, stand: { z: 0.12, r: 0.026, hip: [0.02, -0.5], c: hex('#86837e') }, lid: slate,
            wing: { root: [0.1, 0.0], tip: [-0.74, -0.46], spread: 0.42, flight: [hex('#3a434b'), hex('#454f58')], edge: pale, covert: slate, covertEdge: pale, bar: 3, barColor: pale }, tail: { root: [-0.45, -0.34], dir: [-1, -0.5], len: 0.52, width: 0.075, c: () => [slate, pale] },
            extra(m, { hc }) { for (let i = 0; i < 18; i++) { const k = (i % 6) / 2.5 - 1, r = Math.floor(i / 6); m.feather((t) => ({ p: V.add(hc, [0.06 - 0.15 * r - 0.16 * t, 0.29 - 0.07 * r - 0.05 * k * k + (0.44 - 0.06 * r) * t - 0.1 * t * t, k * (0.12 + 0.14 * t)]), n: V.norm([-0.7, 0.7, k]) }), 0.05, i % 2 ? slate : pale, { c: i % 2 ? pale : slate, from: 0.55, both: true }, 1); } },
            color: (c) => { const s = ss(0.0, 0.35, Math.sin(c.y * 30 + 0.5) * Math.sin(c.z * 24 + c.x * 16)); return paint(pale, [slate, c.B], [pale, c.B * s], [slate, c.H * ss(8, 18, c.e)], [pale, c.H * ss(8, 18, c.e) * s * 0.8], [slate, box(c.t, 0.04, 0.2, 0.05) * (0.3 + 0.7 * s) * (1 - c.B)], [slate, c.H * box(c.a, 24, 100, 8) * box(c.e, -26, -19, 3)]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['キャラッ', [[0.12, 0, [2.6, 3.2, 2.5], raw({ am: 70 })]]], ['キャッキャッ', rep(2, [0.08, 0.06, [2.6, 3.1, 2.5], raw({ am: 70 })])]],
          song: [['キャラッキャラッキャラッ', rep(5, [0.06, 0.02, [2.6, 3.2], raw({ am: 70 })], [0.07, 0.06, [3, 2.4], raw({ am: 70 })])]] }),
      },
      kumataka: {
        name: 'クマタカ', r: 3,
        note: '深い山の森にすむ大きなタカ。幅の広い翼で、木のあいだをじょうずに飛ぶ。',
        zones: ['buna', 'crest'], at: [710, 334, 18.5],
        chick: ['#e3dccf', '#fbf8f0'], flap: ['#513b2d'],
        art: ({ song, pa }) => song({ back: '#6b5240', belly: '#efe2cb', wing: '#513b2d', bar: '#8d715a', tail: 'long', tailC: '#7b6250', leg: '#eabf3c',
          under: pa('M50 24L34 10L50 16L44 4L64 18Z', '#3f2f25'), inside: pa('M34 46C46 50 56 48 66 50C74 52 80 46 86 42V8H30Z', '#5b4536') + '<path d="M72 48V60M58 60q5 3 10 0t14 0M50 68q5 3 10 0t10 0t12 0M48 76q5 3 10 0t10 0t12 0" stroke="#7d5f49" stroke-width="2.8" fill="none"/>', over: `<path d="M58 31L76 33" stroke="#3f2f25" stroke-width="3.6" stroke-linecap="round"/><circle cx="69" cy="37" r="5.2" fill="#f3b52f"/><path d="M14 71l5 7M22 67l5 7" stroke="#3f2f25" stroke-width="3"/>`, beakD: 'M77 31C90 29 97 38 94 51C89 44 85 46 77 46Z', beak: '#3e4348' }),
        model: ({ hex, build, V, ss, paint }) => { const dark = hex('#4a382c'); return build.inuwashi({ brown: hex('#5d4636'), dark: hex('#3d2d23'), covertEdge: hex('#92765d'),
          crest(m, hc) { for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [-0.14 - 0.26 * t, 0.17 - 0.04 * k * k + 0.13 * t, k * (0.09 + 0.04 * t)]), n: V.norm([-0.5, 1, k]) }), 0.045, hex('#33251c'), { c: hex('#7d614c'), from: 0.6, both: true }, 1); } },
          more: { eye: { a: 48, e: 9, r: 0.048, iris: hex('#eeb02c') }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.78, width: 0.105, c: () => [hex('#6f5846'), hex('#a58c74')], tip: { c: hex('#33261d'), from: 0.78, to: 0.92 } },
            color: (c) => { const bars = ss(0.5, 0.85, Math.sin(c.y * 40 + Math.sin(c.z * 9))), f = ss(0.02, 0.16, c.x); return paint(hex('#5d4636'), [hex('#efe0c6'), f * ss(0.35, 0.1, c.t)], [hex('#8d6a4e'), f * bars * ss(0.35, 0.1, c.t) * 0.85], [dark, ss(0.1, 0.4, c.t) * ss(-18, -6, c.e)], [hex('#efe0c6'), c.H * ss(-18, -28, c.e) * ss(80, 60, c.a)], [dark, ss(0, 0.4, c.t) * ss(7, 4, c.a) * ss(-20, -30, c.e)]); } } }); },
        voice: ({ soft, rep }) => ({ call: [['ピッ', [[0.1, 0, [2.6, 3, 2.5], soft()]]], ['ピィー', [[0.28, 0, [2.5, 3, 2.6], soft()]]]],
          song: [['ピィーッ ピョッピョッピョッ', [[0.34, 0.08, [2.4, 3.1, 2.7], soft()], ...rep(4, [0.12, 0.08, [2.4, 3, 2.3], soft()])]]] }),
      },
      shimafukuro: {
        name: 'シマフクロウ', r: 3,
        note: '北海道の川ぞいの森で魚をとる、世界最大級のフクロウ。アイヌの人々は、村を守る神とうやまった。',
        zones: ['buna', 'crest'], at: [180, 228, 19],
        chick: ['#c9b9a2', '#eee4d2'], flap: ['#5d4733', 0, -4], spread: ['#5d4733', '#7f6549'],
        art: ({ owl, el }) => owl({ body: '#7f6549', belly: '#cbb18c', face: '#a88b68', streak: '#4c3929', wing: '#5d4733', eye: '#f7c924', foot: '#b9b4aa', beak: '#8d959c', ear: ['M20 32L10 8L30 12L44 18ZM80 32L90 8L70 12L56 18Z', '#5d4733'], bars: '<path d="M33 63h8M42 73h7M53 63h7M60 74h7M52 83h6" stroke="#8d704f" stroke-width="1.8"/>' + el(50, 52, 7, 4, '#f7f2e6') }),
        model: ({ owl, hex }) => owl({ body: hex('#7a6046'), dark: hex('#453426'), pale: hex('#c9ae88'), face: hex('#a18462'), rim: hex('#5a4532'), iris: hex('#f5c81e'), ear: [hex('#5d4733'), 0.26, 0.2], horiz: 0.7, stand: { c: hex('#aaa59b'), r: 0.05, toe: 1.5 }, beak: { len: 0.13, r: 0.062, c: hex('#87909a') }, zoom: 0.84 }),
        voice: ({ soft }) => ({ call: [['ボーッ', [[0.3, 0, [0.38, 0.42, 0.37], soft()]]], ['ボッボッ', [[0.11, 0.08, [0.38, 0.42], soft()], [0.16, 0, [0.42, 0.37], soft()]]]],
          song: [['ボーボー ウー', [[0.24, 0.1, [0.39, 0.43], soft()], [0.28, 0.2, [0.42, 0.38], soft()], [0.6, 0, [0.52, 0.55, 0.5], soft()]]]] }),
      },
      nue: {
        name: 'ぬえ', r: 4,
        note: '夜の森で「ヒョー、ヒョー」と鳴き、都の人をこわがらせた怪しい鳥。声の正体はトラツグミだという。',
        zones: ['buna', 'crest', 'moss'], at: [250, 580, 19],
        chick: ['#8b7a9c', '#e8d8b4'], flap: ['#6b4a28'],
        art: ({ song }) => `<circle cx="52" cy="46" r="48" fill="#cfc3ff" fill-opacity=".2"/><path d="M78 2A30 30 0 1 0 98 44A24 24 0 0 1 78 2Z" fill="#ffe9a3" fill-opacity=".55"/><path d="M30 70C12 74 -2 66 -4 52C-5 42 4 38 9 44" stroke="#4c6b4a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M20 72l2 -5M8 69l3 -4M-3 60l5 -2" stroke="#d8c25c" stroke-width="2.6"/><circle cx="8" cy="43" r="1.6" fill="#ffe08a"/>` + song({ back: '#a77a35', belly: '#f3e3bd', wing: '#6b4a28', bar: '#e9bd5c', tail: 'none', leg: '#b78a78',
          inside: `<g fill="none" stroke="#2c2230" stroke-width="2.8" stroke-linecap="round">${[[46, 22], [56, 17], [66, 18], [50, 32], [60, 27], [44, 42], [54, 42], [36, 52], [54, 60], [64, 58], [74, 58], [58, 69], [68, 69], [77, 67], [56, 79], [66, 79], [74, 77]].map(([x, y]) => `<path d="M${x - 4} ${y}q4 5 8 0"/>`).join('')}</g>`, over: '<circle cx="69" cy="37" r="5.6" fill="#b69bff"/><g fill="none" stroke="#5a4a8c" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M28 96q8 -6 16 0t16 0t16 0"/><path d="M38 101q7 -4 14 0t14 0"/></g>', beakD: 'M79 36L95 41L79 45Z', beak: '#4b4038' }),
        model({ hex, song, V, KIND, serpent, ss, paint, box }) {
          const gold = hex('#b98a38'), cream = hex('#efddb2'), ink = hex('#231a2b'), snake = hex('#48664a');
          return song({
            zoom: 0.92, view: [0.0, 0.1], beak: { len: 0.24, r: 0.048, c: hex('#3f352f') }, eye: { r: 0.058, iris: hex('#a98cff'), ring: hex('#5a4a8c') }, stand: { c: hex('#b08474'), r: 0.028 }, lid: hex('#8d6c34'),
            wing: { flight: [hex('#3a2a35'), hex('#463341')], edge: gold, covert: hex('#6b4a2c'), covertEdge: hex('#e4b856') }, tail: { len: 0.5, c: () => [hex('#4a3524'), hex('#9a7434')] },
            extra(m) { // へびのような尾。根もとは体の中から生え、先はへびの頭（bone -1 = 尾といっしょに動く）
              const P = [[-0.42, -0.12, 0], [-0.74, -0.1, 0], [-1.03, 0, 0.05], [-1.17, 0.25, 0.08], [-1.08, 0.5, 0.02], [-1.09, 0.73, -0.04], [-1.0, 0.92, -0.03], [-0.82, 0.95, 0]];
              const R = (t) => (0.105 - 0.055 * ss(0, 0.8, t) + 0.034 * ss(0.84, 0.92, t)) * Math.sqrt(1 - ss(0.93, 1, t) ** 2);
              const { at, frame } = serpent(m, P, R, (t) => (t < 0.86 && Math.sin(t * 70) > 0.3 ? hex('#d4bd58') : snake));
              const [a, b] = frame(0.93); for (const s of [-1, 1]) { const q = V.add(V.add(at(0.93), a, 0.062 * s), b, 0.035); m.grid(8, 6, (u, t) => { const w = u * Math.PI * 2, h = t * Math.PI, n = [Math.cos(w) * Math.sin(h), Math.cos(h), Math.sin(w) * Math.sin(h)]; return { p: V.add(q, n, 0.021), n, c: hex('#ffe08a'), uv: [u, t], kind: KIND.ring, bone: -1 }; }); }
            },
            color: (c) => { const u = c.a * 0.2, v = c.y * 24 + c.x * 6, s = ss(0.55, 0.85, Math.sin(v + 1.2 * Math.abs(Math.sin(c.z * 15 + u)))); return paint(cream, [gold, Math.max(c.B, c.H * 0.75)], [hex('#c79a45'), box(c.y, 0.0, 0.3, 0.1) * 0.7], [ink, s * 0.9], [hex('#6a56a8'), c.H * ss(34, 55, c.e) * 0.45]); },
          });
        },
        voice: ({ soft }) => ({ call: [['ヒョー', [[0.6, 0, [2.5, 2.55, 2.4], soft({ fm: [5, 0.01] })]]], ['ヒィー', [[0.5, 0, [2.9, 3, 2.9], soft()]]]],
          song: [['ヒョー …… ヒィー', [[0.8, 0.35, [2.4, 2.5, 2.35], soft({ fm: [5, 0.01] })], [0.8, 0, [2.95, 3, 2.85], soft()]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
