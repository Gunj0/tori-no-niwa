/* きたのうみ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'きたのうみ', base: 700,
    eggs: [
      { id: 'ryuhyo', name: 'りゅうひょうのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#dcebf2', spot: '#4f7fa8' },
      { id: 'hokuto', name: 'ほくとせいのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#27406b', spot: '#ffe9a3' },
    ],
    feeder: { at: [56, 93], roof: ['#34557c', '#6a93bd'], food: ({ fish }) => fish },
    ground: ['iceF'], water: ['cold'],
    zones: ({ between }) => ({
      crag: (r) => [between(r, 80, 310), 216],
      cragLow: (r) => [between(r, 80, 350), 350],
      cape: (r) => [between(r, 565, 690), 338],
      floe: (r) => [between(r, 420, 520), 430],
      cold: (r) => [between(r, 90, 540), between(r, 474, 504)],
      iceF: (r) => [between(r, 80, 480), between(r, 562, 588)],
    }),
    /* 雪をかぶったがけと、流氷の海。夜は灯台がともる */
    scene: ({ wrap, cloud }) => {
      const floe = (x, y, w, h = 16) => `<path class="snow2" d="M${x} ${y}L${x + w * 0.1} ${y + h}L${x + w * 0.8} ${y + h * 1.2}L${x + w} ${y + 2}Z"/><path class="snow1" d="M${x} ${y}L${x + w * 0.2} ${y - h * 0.7}L${x + w * 0.7} ${y - h * 0.8}L${x + w} ${y + 2}L${x + w * 0.75} ${y + h * 0.5}L${x + w * 0.2} ${y + h * 0.4}Z"/>`;
      return wrap(`${cloud(400, 60)}${cloud(120, 90, 0.7)}<path class="rock2" d="M330 332L430 236L486 290L560 214L640 290L700 250L800 330Z"/><path class="snow1" d="M430 236L388 277L414 270L432 286L448 266L466 272ZM560 214L508 266L536 256L556 280L580 256L606 262ZM700 250L664 274L690 270L706 286L722 268L738 278Z"/>
    <rect class="sea1" y="322" width="800" height="120"/><path class="snow1" d="M330 330L380 325L440 331L520 324L600 331L700 325L800 330V336L690 334L560 337L420 334Z"/>${floe(400, 356, 70, 7)}${floe(500, 372, 56, 6)}
    <path class="rock2" d="M0 206C100 206 230 204 334 214C346 250 336 300 350 346C378 350 388 356 390 364C386 400 380 430 374 450H0Z"/><path class="crack" d="M70 236C62 270 78 300 68 338M180 232C172 262 190 300 180 336M280 240C276 270 290 300 284 336M110 376C104 400 114 420 108 444M250 374C244 398 256 420 250 444M340 376C336 400 344 420 340 440"/>
    <path class="snow1" d="M0 198C100 198 240 198 330 210C340 216 336 226 322 222C300 236 280 218 250 228C220 220 190 240 160 226C120 236 90 220 60 230C40 224 20 232 0 226ZM30 344C130 338 290 338 384 350C394 358 386 366 370 360C340 372 310 356 270 364C220 356 180 374 130 362C90 368 50 358 30 360Z"/>
    <path class="rock2" d="M530 450C540 410 536 370 552 336C640 328 720 330 800 326V460Z"/><path class="crack" d="M600 360C594 390 606 410 600 440M690 356C684 390 698 410 690 440M760 352C754 380 766 410 760 440"/><path class="snow1" d="M546 338C640 322 720 326 800 320V346C770 358 740 342 710 350C670 342 640 360 600 348C580 356 556 352 546 338Z"/>
    <circle class="glow" cx="752" cy="140" r="58"/><path d="M732 326L738 162H766L772 326Z" fill="#f4f3ee"/><path d="M737 196H767L768 224H736ZM735 256H769L771 286H733Z" fill="#cf4b3f"/><path d="M734 154H770V164H734ZM738 118L752 104L766 118Z" fill="#8f342c"/><rect x="740" y="118" width="24" height="36" fill="#ffe9a3"/><path d="M752 118V154M740 136H764" stroke="#8f342c" stroke-width="2"/>
    <path class="sea2" d="M0 440C160 428 420 446 800 432V560H0Z"/><path class="foam" d="M0 442C60 432 110 446 170 438C230 432 300 448 376 440M530 446C600 436 690 446 800 436"/>
    ${floe(398, 432, 150, 20)}${floe(570, 470, 90, 12)}${floe(690, 492, 100, 13)}${floe(30, 500, 60, 9)}<path class="ripple" d="M110 470h46M230 496h60M330 470h36M560 512h50"/>
    <path class="snow2" d="M0 520L70 510L180 526L300 514L430 530L560 512L690 522L800 508V600H0Z"/><path class="snow1" d="M0 530L80 520L190 536L310 524L440 540L570 522L700 532L800 518V600H0Z"/><path class="crack" d="M120 532L150 560L130 600M400 536L380 566L410 600M30 566L90 560M600 526L590 552L640 566"/>
    <g fill="#fff" fill-opacity=".9">${[[80, 130], [200, 60], [320, 140], [450, 110], [610, 70], [690, 190], [540, 180], [410, 300], [230, 290], [480, 400], [620, 500]].map(([x, y], i) => `<circle class="flake" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}"/>`).join('')}</g>`);
    },
    track: { bpm: 72, grid: 6, key: 62, lead: 'flute',
      A: ['61416455', '6---7- 8---5- 6-8-b- a----- 8---9- 8---6- 5---3- 2---3-'],
      A2: ['61416451', '6---7- 8---5- 6-8-b- a----- 8-9-a- 8---6- 5-7-9- 8-----'],
      B: ['46152455', 'b---a- a---8- c-a-8- 9----- 6-9-b- a---8- 9---7- 5-----'] },
    yard: {
      water: ['cold', 85, 465, 540, 528],
      items: {
        knKoori: { name: '小さな流氷', note: 'ぷかぷかうかぶ、氷のいす', at: [200, 522, 20], art: ({ P }) => P.rock('#e3f0f6', '#b5d0de', '#ffffff') },
        knKonbu: { name: 'コンブの林', note: '魚やウニがかくれている', at: [340, 520, 13], art: ({ P }) => ['0 0 120 60', P.line('M10 58Q20 30 8 8M30 58Q22 30 36 6M52 58Q62 34 50 14M74 58Q66 30 80 8M96 58Q106 36 96 14M112 58Q106 40 114 26', '#6d6a2f', 9) + P.line('M30 58Q22 30 36 6M74 58Q66 30 80 8', '#8f8a42', 4) + P.el(60, 56, 58, 5, '#4f9ac6')] },
        knSakana: { name: '魚のおすそわけ', note: '漁師さんがくれた', at: [330, 598, 14], art: ({ P }) => P.pile('', (x, y, i) => `<g transform="rotate(${i * 40 % 60 - 30} ${x} ${y})">${P.el(x, y, 15, 6, ['#8fb0c4', '#a9c4d2', '#7797ad'][i % 3])}${P.pa(`M${x - 13} ${y}l-9 -6v12Z`, '#7797ad')}${P.el(x + 9, y - 1, 1.6, 1.6, '#23323c')}</g>`) },
        knBui: { name: 'ブイ', note: '波にゆれる、海の目じるし', at: [570, 520, 7], art: ({ P }) => ['0 0 56 80', P.pa('M20 34L24 6H32L36 34Z', '#c9c4bb') + P.el(28, 6, 9, 4, '#8f8a80') + P.pa('M2 52C2 26 54 26 54 52C54 72 44 80 28 80S2 72 2 52Z', '#e8643c') + P.pa('M2 52C2 47 54 47 54 52V59H2Z', '#fff5e6') + P.line('M12 42q6 -6 14 -7', '#ffffff88', 4)] },
        knAna: { name: '草の巣あな', note: 'がけの上の、小さな玄関', at: [200, 219, 14], art: ({ P }) => P.mound('#7da05c', '#5f8248', '#3a2d20', P.line('M30 26l-4 -12M34 24l3 -13M108 22l-3 -12M114 25l6 -11', '#a5c37a', 4)) },
        knMado: { name: '氷のあな', note: '海へつづく、青いまど', at: [170, 598, 17], art: ({ P }) => P.puddle('#d5e6ef', '#8fc0d8', '#3f8fbd') },
      },
      scenes: {
        knHikkoshi: { name: '巣あなのしたく', items: ['knAna'], time: ['asa'], hint: '朝、がけの上の小さな玄関に、だいだい色の大きなくちばし。', text: 'エトピリカは、土に深い巣あなをほる。中にしくための草を、せっせとはこびこむ。', cast: { etopirika: [[285, 219, 'peck', 1], [200, 219, 'peer'], [110, 219, 'peck']] }, fx: [] },
        knPokon: { name: '氷のまどから、ぽこん', items: ['knMado'], time: ['hiru'], hint: '昼、氷のあなから、長い尾の海ガモが顔を出した。', text: 'コオリガモは、カモのなかでもとくに深くもぐる。つぎにどこから出てくるかは、本人しか知らない。', cast: { koorigamo: [[170, 590, 'splash'], [170, 590, 'peer', 1], [290, 590, 'peer', 1]] }, fx: [['drop', 170, 565]] },
        knJunban: { name: '大きなくちばしの順番', items: ['knSakana'], time: ['hiru'], hint: '昼、魚の山のまえ。黄色い大きなくちばしの鳥が、まんなかにすわった。', text: 'オオワシが食べおわるまで、オオセグロカモメは少しはなれて待つ。すきがあれば、もちろんいただく。', cast: { oowashi: [[250, 592, 'peck'], [250, 592, 'peck']], oosegro: [[430, 592, 'peer', 1], [405, 592, 'peck', 1]] }, fx: [] },
        knTabi: { name: '流氷にのって', items: ['knKoori'], time: ['asa'], hint: '朝、ただよう氷の上に、白い尾の大きな鳥。', text: 'オジロワシは、流氷にのって魚をさがす。氷がながれれば、景色もゆっくりかわっていく。', cast: { ojirowashi: [[200, 462, 'peer'], [200, 462, 'wing', 1]] }, fx: [] },
        knHosu: { name: 'ブイの上の物ほし', items: ['knBui'], time: ['hiru'], hint: '昼、ゆれる海の目じるしの上で、黒い翼をかわかしている。', text: 'ヒメウは、もぐって魚をとる名人。あがったら、翼を広げてひと休み。', cast: { himeu: [[570, 455, 'wing', 1], [570, 455, 'wing']] }, fx: [['drop', 570, 420]] },
        knAkai: { name: '赤い足のじまん', items: ['knKoori'], time: ['yu'], hint: '夕方、白い氷の上だと、まっ赤な足がよく目立つ。', text: 'ケイマフリの名は、アイヌ語の「赤い足」から。黒い体に、足だけがまっ赤。', cast: { keimafuri: [[160, 462, 'peer'], [235, 462, 'peck', 1], [200, 462, 'wing']] }, fx: [['star', 200, 380]] },
        knOroron: { name: 'オロロンの夕べ', items: ['knAna'], time: ['yu'], hint: '夕方、がけの上から「オロロン…」とよぶ声。', text: 'ウミガラスは、声から「オロロン鳥」ともよばれる。立ちすがたは、まるで小さなペンギン。', cast: { umigarasu: [[110, 219, 'sing'], [285, 219, 'sing', 1]] }, fx: [['note', 200, 150]] },
        knNami: { name: '波のりのダンサー', items: ['knKonbu'], time: ['asa'], hint: '朝、ゆれる海草のあいだを、おしゃれなもようの海ガモが行く。', text: 'シノリガモは、岩に波がくだけるような荒い海が好き。どんなにゆれても、へいき。', cast: { shinorigamo: [[270, 505, 'splash'], [390, 505, 'splash', 1], [330, 508, 'peer']] }, fx: [['drop', 330, 480]] },
        knAisatsu: { name: 'のけぞるごあいさつ', items: ['knKonbu'], time: ['hiru'], hint: '昼、海草のそばで、ほっぺの白い水鳥が、頭をぐいっと後ろへ。', text: 'ホオジロガモは、頭を背中につくほどそらして、気もちをつたえる。首はいたくないらしい。', cast: { hojirogamo: [[280, 505, 'sing'], [390, 505, 'sing', 1]] }, fx: [['note', 340, 420]] },
        knYuhi: { name: 'ブイと夕日', items: ['knBui'], time: ['yu'], hint: '夕方、海の目じるしのてっぺんは、カモメの指定席。', text: 'オオセグロカモメが、しずむ夕日をながめている。魚の夢でも見ているのかもしれない。', cast: { oosegro: [[570, 455, 'peer', 1], [570, 455, 'peer', 1]] }, fx: [] },
        knYoru: { name: '波のゆりかご', items: ['knKoori', 'knKonbu'], time: ['yoru'], hint: '夜、氷と海草が波をやわらげる。そのあいだに、ならんだ寝顔。', text: 'コオリガモとシノリガモは、海にうかんだままねむる。波が、ゆりかごのかわり。', cast: { koorigamo: [[300, 508, 'sleep'], [300, 508, 'sleep']], shinorigamo: [[395, 508, 'sleep', 1], [395, 508, 'sleep', 1]] }, fx: [['zzz', 350, 420]] },
        knFuri: { name: '七里のつばさ', items: ['knKoori', 'knSakana', 'knAna'], time: ['yoru'], hint: '流氷と、魚と、草の玄関。夜の海の星が、翼のかたちに消えていく。', text: 'フリが、氷の上におりてきた。片ほうの翼だけで七里。広げると、星空がかくれてしまう。', cast: { furi: [[200, 590, 'glow'], [200, 590, 'wing']], umigarasu: [[300, 352, 'peer'], [300, 352, 'peer']] }, fx: [['star', 200, 440]] },
      },
    },
    birds: {
      etopirika: {
        name: 'エトピリカ', r: 3,
        note: '名前はアイヌ語で「くちばしが美しい」。海にもぐって魚をとる。',
        zones: ['crag', 'cragLow', 'cold'], at: [300, 350, 13.5],
        chick: ['#55565b', '#8a8b90'], flap: ['#1b1e22'],
        art: ({ song, pa }) => song({ back: '#25282d', belly: '#30343a', wing: '#1b1e22', tail: 'short', leg: '#e2622c',
          inside: pa('M58 26C72 22 84 28 84 40C82 52 70 54 60 48C54 42 54 32 58 26Z', '#fdfcf8'), beakD: 'M77 26C88 24 97 32 98 41C94 48 86 52 77 51Z', beak: '#e4572a',
          over: `${pa('M77 26C81 25 84 26 86 27L84 50L77 51Z', '#c9b65a')}<path d="M90 30C92 36 92 42 90 48" stroke="#a83a1b" stroke-width="2" fill="none"/><path d="M64 27C54 22 44 26 36 38M63 30C54 28 46 33 41 44" stroke="#f2d36a" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="69" cy="37" r="5.2" fill="#e2622c"/>` }),
        model({ hex, bird, V, paint, ss, WHITE, box }) {
          const black = hex('#1f2125'), tuft = hex('#efd27a');
          return bird({
            balls: [[0, -0.1, 0, 0.46, 0.5, 0.42], [0.24, 0.5, 0, 0.32, 0.3, 0.28], [-0.28, -0.32, 0, 0.32, 0.28, 0.27]], neck: [0.12, 0.26, 0], fur: [0.065, 0.04], zoom: 0.98, view: [0.02, 0.06], yaw: -0.78,
            beak: { len: 0.32, r: 0.165, hook: 0.06, curve: 0.06, sharp: 0.42, wide: 0.42, c: (t) => (t < 0.3 ? hex('#b9ab58') : Math.abs(t - 0.58) < 0.035 || Math.abs(t - 0.74) < 0.03 ? hex('#a93a1c') : hex('#e2552a')), e: -10 }, eye: { a: 58, e: 10, r: 0.042, iris: hex('#efe4c4'), ring: hex('#e0502c') }, lid: hex('#e4ded0'),
            stand: { on: 'rock', y: -0.88, hip: [0.02, -0.5], z: 0.17, r: 0.036, toe: 1.35, c: hex('#e2642e'), rock: hex('#7f8a70') },
            wing: { root: [0.06, 0.04], tip: [-0.66, -0.5], spread: 0.4, flight: [hex('#17181b'), hex('#1f2125')], edge: hex('#33363b'), covert: black, covertEdge: hex('#33363b') }, tail: { root: [-0.46, -0.42], dir: [-0.9, -0.45], len: 0.3, width: 0.07, n: 5, c: () => [black] },
            extra(m, { hc }) { // 目の後ろから流れる、うす黄色のかざり羽
              for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const k = i / 11; m.feather((t) => ({ p: V.add(hc, [0.02 - 0.05 * k - 0.4 * t, 0.17 - 0.05 * k + 0.1 * Math.sin(t * 2) - (0.34 + 0.12 * k) * t * t, s * (0.235 + 0.03 * k + 0.09 * Math.sin(t * 2.4))]), n: V.norm([-0.2, 0.7, s]) }), 0.026, tuft, { c: hex('#fbeeb8'), from: 0.5, both: true }, 1); }
            },
            color: (c) => paint(black, [hex('#3a3a3d'), ss(0.1, -0.7, c.by) * 0.5], [WHITE, ss(0.35, 0.55, c.t) * ss(108, 92, c.a) * box(c.e, -34, 27, 5)]),
          });
        },
        voice: ({ reed }) => ({ call: [['ウルル', [[0.3, 0, [0.42, 0.52, 0.44], reed({ am: 20 })]]], ['クゥ', [[0.18, 0, [0.6, 0.5], reed()]]]],
          song: [['ウルルー クゥ', [[0.5, 0.08, [0.4, 0.56, 0.45], reed({ am: 18 })], [0.2, 0, [0.65, 0.5], reed()]]]] }),
      },
      oowashi: {
        name: 'オオワシ', r: 3,
        note: '翼を広げると2メートルをこえる、日本で見られる最大級のワシ。大きな黄色いくちばし。',
        zones: ['floe', 'cape', 'crag'], at: [600, 338, 19],
        chick: ['#cfc9c2', '#eeebe6'], flap: ['#2b2320'],
        art: ({ song, el, pa }) => song({ back: '#3b2f2a', belly: '#443731', wing: '#2b2320', tail: 'mid', tailC: '#fff', leg: '#f0b52c',
          inside: el(48, 92, 22, 10, '#fff') + '<path d="M60 60l4 7M70 62l3 7M64 74l4 7M75 74l2 6" stroke="#5f4e45" stroke-width="2.6" stroke-linecap="round"/>', over: `${pa('M58 54C50 51 42 53 35 58C40 63 50 62 58 59Z', '#fff')}<path d="M57 30L75 33" stroke="#1d1816" stroke-width="3.6" stroke-linecap="round"/>`, beakD: 'M76 29C92 26 103 36 99 53C94 46 87 47 76 47Z', beak: '#f4b820' }),
        model: ({ build, hex, WHITE }) => build.inuwashi({ brown: hex('#33291f'), dark: hex('#1f1915'), gold: hex('#5a4a3e'), mid: hex('#4b3c31'), nape: hex('#7a6857'), covertEdge: hex('#4f4035'),
          more: { zoom: 0.86, beak: { len: 0.3, r: 0.14, hook: 0.16, curve: 0.06, sharp: 0.42, wide: 0.6, c: hex('#f2b01c'), e: -8 }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.66, width: 0.1, n: 7, c: () => [WHITE, hex('#e6e6e2')] },
            wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [hex('#1f1915'), hex('#2a211b')], edge: hex('#463930'), covert: WHITE, covertEdge: hex('#e2e2de') } } }),
        voice: ({ raw, rep }) => ({ call: [['ガッ', [[0.11, 0, [0.95, 0.7], raw({ am: 48 })]]], ['カッカッ', rep(2, [0.09, 0.08, [1.1, 0.85], raw({ am: 52 })])]],
          song: [['カッカッカッ グワー', [...rep(4, [0.09, 0.07, [1.15, 0.85], raw({ am: 50 })]), [0.4, 0, [1, 1.1, 0.65], raw({ am: 38 })]]]] }),
      },
      oosegro: {
        name: 'オオセグロカモメ', r: 0,
        note: '北の海辺でいちばんよく見る大きなカモメ。くちばしの赤い点を、ひながつついてごはんをねだる。',
        zones: ['floe', 'cape', 'cragLow', 'cold', 'iceF'], at: [470, 430, 16.5],
        chick: ['#c2b7a6', '#efe8dc'], flap: ['#46525e'],
        art: ({ song, pa, WING, INK, el }) => song({ back: '#fff', belly: '#fff', wing: '#46525e', tail: 'mid', tailC: '#fff', leg: '#e59aa6',
          edge: '#c3d0d9', over: `${pa('M28 62L4 72L8 80L34 76Z', '#eef2f5')}${pa(WING, '#46525e')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}<path d="M56 64C51 71 45 74 38 75" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>${el(90, 45, 2.6, 2.1, '#d8352a')}`, beakD: 'M78 34L93 36C99 38 99 45 95 49L90 47L78 46Z', beak: '#f0c23a' }),
        model: ({ build, hex }) => build.umineko({ grey: hex('#3f4a55'), greyEdge: hex('#586570'), leg: hex('#e2939f'), tail: null, bill: (t) => (t > 0.7 && t < 0.88 ? hex('#e07a2c') : hex('#efc235')) }),
        voice: ({ reed, rep }) => ({ call: [['クワァ', [[0.26, 0, [0.75, 1.15, 0.8], reed({ am: 34 })]]], ['クァッ', [[0.13, 0, [0.9, 1.2, 0.85], reed()]]]],
          song: [['クワァー クワックワックワッ', [[0.5, 0.08, [0.7, 1.2, 1.1, 0.75], reed({ am: 28 })], ...rep(4, [0.13, 0.07, [1.1, 0.8], reed({ am: 40 })])]]] }),
      },
      hojirogamo: {
        name: 'ホオジロガモ', r: 0,
        note: 'ほおの白い丸が目じるし。飛ぶと、翼が「ヒュルヒュル」と笛のように鳴る。',
        zones: ['cold'], at: [200, 480, 14.5],
        chick: ['#5c5450', '#f1ece4'], flap: ['#23292c', -4, 10],
        art: ({ duck, INK, el }) => duck({ tail: INK, body: '#fbfbf8', chest: '#ffffff', wing: '#23292c', head: '#1c4a3c', bill: '#2b3034', over: `<path d="M26 72C34 77 44 78 53 75M24 67C34 70 44 71 55 69" stroke="#fff" stroke-width="2.6" fill="none"/>${el(78, 49.5, 4, 4.6, '#fff')}<circle cx="76" cy="40" r="5" fill="#f4c62e"/>` }),
        model({ hex, duck, K, WHITE, paint, ss, near }) {
          const green = hex('#173f33');
          return duck({
            beak: { len: 0.24, c: hex('#25282b') }, eye: { iris: hex('#f3c22a') }, lid: hex('#2f5a4a'), stand: { c: hex('#e8992e') },
            wing: { flight: [K, hex('#24282b')], edge: hex('#4a4f53'), covert: WHITE, covertEdge: hex('#2a2e31') }, tail: { c: () => [hex('#2b2f33')] },
            color: (c) => paint(WHITE, [K, c.B * ss(0.16, 0.0, c.z) * ss(0.2, 0.05, c.x)], [K, ss(-0.74, -0.82, c.x)], [green, ss(0.34, 0.44, c.t)], [hex('#2b7a60'), ss(0.34, 0.44, c.t) * 0.4 * ss(0.2, 0.9, Math.sin(c.a * 0.05))], [WHITE, ss(0.6, 0.8, c.t) * near((c.a - 38) / 15, (c.e + 22) / 14, 1)]),
          });
        },
        voice: ({ reed, rep, soft }) => ({ call: [['クルル', [[0.24, 0, [0.9, 1.1], reed({ am: 32 })]]], ['ヒュルヒュル（はばたき）', rep(5, [0.06, 0.05, [2.3, 2.7], soft({ v: 0.7 })])]],
          song: [['クイ リーク', [[0.12, 0.05, [1.2, 1.9], reed({ am: 45 })], [0.36, 0, [2.2, 1.7], reed({ am: 60 })]]]] }),
      },
      shinorigamo: {
        name: 'シノリガモ', r: 1,
        note: '波のあらい岩場が好きなカモ。北日本の山の川で巣をつくるものもいる。',
        zones: ['cold', 'cold', 'cragLow'], at: [330, 500, 14],
        chick: ['#6f665f', '#ece6dc'], flap: ['#2f4063', -4, 10],
        art: ({ duck, pa, el, INK }) => duck({ tail: '#26304a', body: '#4a6288', chest: '#3f557b', wing: '#2f4063', head: '#354a72', bill: '#93a0ae',
          over: `${pa('M20 82C30 76 46 78 56 88C46 95 28 94 20 82Z', '#a14c2d')}<path d="M60 37C63 32 69 31 74 33" stroke="#b0542f" stroke-width="3.6" fill="none" stroke-linecap="round"/>${pa('M79 32C86 37 86 46 82 53C80 47 81 39 77 33Z', '#fff')}${el(64, 46, 2.8, 2.8, '#fff')}<path d="M54 64C62 69 73 70 81 67" stroke="${INK}" stroke-width="7" fill="none"/><path d="M54 64C62 69 73 70 81 67M28 68L42 74" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>` }),
        model({ hex, duck, paint, box, K, WHITE, ss, near }) {
          const slate = hex('#3d5276'), deep = hex('#2b3c5c'), rust = hex('#9c4a2b');
          return duck({
            beak: { len: 0.2, r: 0.062, c: hex('#93a0ae') }, lid: hex('#5a6f94'), stand: { c: hex('#7b8794') },
            wing: { flight: [hex('#262f42'), hex('#2f3a50')], edge: hex('#4c5f80'), covert: deep, covertEdge: hex('#e4e8ec') }, tail: { len: 0.44, c: () => [hex('#232c3e')] },
            color: (c) => paint(slate, [deep, c.B * 0.6], [rust, box(c.x, -0.66, -0.12, 0.1) * box(c.by, -0.9, -0.05, 0.12)], [K, box(c.t, 0.02, 0.3, 0.03)], [WHITE, box(c.t, 0.09, 0.21, 0.03)], [WHITE, ss(0.5, 0.7, c.t) * box(c.a, 17, 38, 4) * box(c.e, -40, 30, 6)], [WHITE, c.H * near((c.a - 98) / 11, (c.e + 4) / 13, 1)], [rust, c.H * box(c.a, 44, 150, 8) * box(c.e, 34, 48, 4)]),
          });
        },
        voice: ({ soft, rep }) => ({ call: [['フィッ', [[0.12, 0, [2.6, 3.1, 2.4], soft()]]], ['ピィ', [[0.2, 0, [2.8, 2.5], soft()]]]],
          song: [['フィーッ フィッフィッフィッ', [[0.34, 0.08, [2.5, 3, 2.6], soft()], ...rep(4, [0.08, 0.06, [3, 2.5], soft()])]]] }),
      },
      himeu: {
        name: 'ヒメウ', r: 1,
        note: '日本でいちばん小さなウ。体は黒く、光があたると緑や紫につやめく。',
        zones: ['crag', 'cragLow', 'cape'], at: [110, 216, 15],
        chick: ['#4d4a4c', '#7f7c7e'], flap: ['#20303a', -4, 6],
        art: ({ ART, eye }) => ['#25373a:#1d2a30', '#fbf7ee:#1d2a30', '#efb92f:#8a4038', '#c9b26a:#a09678', '#1a4a45:#20404c', '#2f6d64:#4b6f8f'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.umiu())
          + `<path d="M62 9C60 4 56 2 52 2M59 13C55 10 51 10 48 12" stroke="#1d2a30" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M60 40C64 34 62 28 66 24" stroke="#5a4a80" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="68" cy="14" r="3.8" fill="#3f9a78"/>${eye(68, 14, 2.4)}`,
        model: ({ build, hex, V }) => build.umiu({ black: hex('#171c22'), green: hex('#1d3f4a'), face: 0, zoom: 0.96, bill: () => hex('#8d8570'),
          extra(m, { hc }) { for (const [x, h] of [[-0.02, 0.2], [-0.12, 0.17]]) for (let i = 0; i < 5; i++) m.feather((t) => ({ p: V.add(hc, [x - 0.16 * t, 0.11 + h * t - 0.08 * t * t, (i - 2) * 0.018]), n: V.norm([-0.5, 0.6, i - 2]) }), 0.03, hex('#1b2229'), { c: hex('#2c4a55'), from: 0.5, both: true }, 1); } }),
        voice: ({ raw }) => ({ call: [['グルッ', [[0.18, 0, [0.5, 0.42], raw({ am: 26 })]]], ['グゥ', [[0.26, 0, [0.42, 0.48, 0.38], raw({ am: 20 })]]]],
          song: [['グルルー グルルッ', [[0.4, 0.08, [0.44, 0.52], raw({ am: 24 })], [0.26, 0, [0.52, 0.4], raw({ am: 26 })]]]] }),
      },
      koorigamo: {
        name: 'コオリガモ', r: 2,
        note: '「アオッ、アオナ」と陽気に鳴く。深くもぐるのが得意で、オスは尾がとても長い。',
        zones: ['cold', 'cold', 'iceF'], at: [440, 500, 14.5],
        chick: ['#6b5a4e', '#f4efe6'], flap: ['#4a3a32', -4, 10],
        art: ({ INK, duck, el, pa }) => `<path d="M22 72C8 66 -6 50 -14 32" stroke="${INK}" stroke-width="4.4" fill="none" stroke-linecap="round"/>` + duck({ tail: '#3b2f2a', body: '#f3f1ec', chest: '#3f322c', wing: '#4a3a32', head: '#fdfcf8', bill: '#2c2f33',
          over: `${el(66, 51, 7, 8.5, '#6b5446')}<path d="M22 74C32 80 44 80 54 76" stroke="#f3f1ec" stroke-width="3" fill="none"/>` }) + pa('M87 38.8C91 40 95 42 97 44.2C95 47.4 91 49.4 87 49.4Z', '#ee9aa2'),
        model({ hex, duck, paint, ss, box, near }) {
          const choco = hex('#3a2c25'), cheek = hex('#6a5244');
          return duck({
            beak: { len: 0.2, r: 0.066, c: (t) => (t > 0.45 && t < 0.86 ? hex('#ea929b') : hex('#25272a')) }, lid: hex('#d9d2c6'), stand: { c: hex('#8b97a0') },
            wing: { flight: [hex('#33271f'), hex('#3d2f27')], edge: hex('#5d4a3d'), covert: hex('#46362d'), covertEdge: hex('#6a5444') }, tail: { root: [-0.76, -0.02], dir: [-1, 0.34], len: 1.05, n: 5, width: 0.055, spread: 0.015, c: () => [hex('#231c18'), hex('#4a3b31')] }, zoom: 0.86, view: [-0.14, 0.05],
            color: (c) => paint(hex('#f3f1ec'), [choco, c.B * ss(0.3, 0.14, c.z) * ss(0.24, 0.1, c.x)], [choco, box(c.t, -0.55, 0.02, 0.1)], [cheek, ss(0.3, 0.45, c.t) * near((c.a - 82) / 30, (c.e + 26) / 26, 1)], [hex('#c9bcae'), c.H * near((c.a - 50) / 18, (c.e - 6) / 16, 1) * 0.7]),
          });
        },
        voice: ({ reed }) => ({ call: [['アオッ', [[0.12, 0.01, [0.95, 1.2], reed()], [0.14, 0, [1.3, 1.05], reed()]]], ['オッ', [[0.1, 0, [0.85, 1], reed()]]]],
          song: [['アオッ アオナ', [[0.12, 0.01, [0.95, 1.2], reed()], [0.13, 0.1, [1.3, 1.05], reed()], [0.13, 0.01, [0.95, 1.2], reed()], [0.16, 0.01, [1.4, 1.5], reed()], [0.26, 0, [1.25, 0.95], reed()]]]] }),
      },
      keimafuri: {
        name: 'ケイマフリ', r: 2,
        note: '名前はアイヌ語の「足が赤い」から。目のまわりの白いもようが目じるし。',
        zones: ['crag', 'cragLow', 'cold'], at: [200, 350, 13],
        chick: ['#4a4a50', '#77777e'], flap: ['#1f2126'],
        art: ({ song, el }) => song({ back: '#292b31', belly: '#30333a', wing: '#1f2126', tail: 'short', tailC: '#1f2126', leg: '#e0392c',
          over: `${el(67, 37, 9, 6.6, '#fdfcf8', -10)}<path d="M58 40C54 43 51 45 47 45" stroke="#fdfcf8" stroke-width="3" stroke-linecap="round"/>`, beakD: 'M79 36L97 41.5L79 45Z', beak: '#17181b' }),
        model: ({ auk, K, hex, paint, ss, WHITE, near, box }) => auk({
          beak: { len: 0.27, r: 0.05, sharp: 0.7, c: K }, stand: { c: hex('#d8332a') }, eye: { iris: hex('#3a2a22') },
          color: (c) => paint(hex('#222428'), [hex('#34363b'), ss(0, -0.8, c.by) * 0.6], [WHITE, ss(0.3, 0.5, c.t) * near((c.a - 66) / 34, (c.e - 6) / 20, 1)], [WHITE, c.H * box(c.a, 88, 142, 8) * box(c.e, -6, 1, 3)]),
        }),
        voice: ({ rep }) => ({ call: [['ピィ', [[0.18, 0, [5.2, 5.6, 5]]]], ['ピピッ', rep(2, [0.06, 0.05, [5.4, 5.1]])]],
          song: [['ピィーッ ピピピピ', [[0.42, 0.06, [5, 5.7, 5.2], { fm: [12, 0.1] }], ...rep(6, [0.05, 0.04, [5.6, 5]])]]] }),
      },
      umigarasu: {
        name: 'ウミガラス', r: 3,
        note: '「オロローン」と鳴くので、オロロン鳥ともよばれる。日本で巣をつくるのは、北海道の天売島だけ。',
        zones: ['crag', 'cragLow'], at: [230, 216, 14],
        chick: ['#55504f', '#f1eeea'], flap: ['#2b2525'],
        art: ({ song, el, pa }) => song({ back: '#352d2c', belly: '#fff', wing: '#2b2525', bar: '#f4f1ea', tail: 'short', tailC: '#2b2525', leg: '#3f3a36',
          inside: el(72, 74, 22, 27, '#fff') + pa('M30 8H88V50C76 60 58 58 44 50Z', '#3a302e') + '<path d="M56 41C62 45 66 46 72 45" stroke="#584a46" stroke-width="1.8" fill="none"/>', beakD: 'M78 35L105 42L78 46Z', beak: '#1f2022' }),
        model: ({ auk, hex, paint, WHITE, ss, box }) => auk({
          beak: { len: 0.36, r: 0.052, sharp: 0.75, c: hex('#1c1d1f') }, stand: { c: hex('#4a453f') }, wing: { edge: hex('#e9e6df'), covertEdge: hex('#40363a') },
          color: (c) => paint(WHITE, [hex('#2f2827'), Math.max(c.B, ss(-0.25, 0.1, c.t))], [hex('#2f2827'), ss(0.05, -0.12, c.x) * ss(0.1, 0.25, c.z)], [hex('#564844'), c.H * box(c.a, 62, 118, 6) * box(c.e, -10, -5, 2.5)]),
        }),
        voice: ({ reed, rep }) => ({ call: [['オロッ', [[0.09, 0.01, [0.62, 0.72], reed()], [0.12, 0, [0.8, 0.62], reed({ am: 30 })]]], ['ウルル', [[0.28, 0, [0.6, 0.72, 0.58], reed({ am: 24 })]]]],
          song: [['オロローン オロローン', rep(2, [0.09, 0.01, [0.6, 0.72], reed()], [0.09, 0.01, [0.72, 0.8], reed({ am: 34 })], [0.44, 0.12, [0.85, 0.9, 0.6], reed({ am: 26 })])]] }),
      },
      ojirowashi: {
        name: 'オジロワシ', r: 3,
        note: '白い尾をもつ大きなワシ。冬の海で、流氷にとまって魚をねらう。',
        zones: ['floe', 'cape', 'crag'], at: [630, 338, 19],
        chick: ['#b7a78f', '#dccfb8'], flap: ['#5a4637'],
        art: ({ song, pa }) => song({ back: '#7a624c', belly: '#8a715a', wing: '#5a4637', tail: 'mid', tailC: '#fff', leg: '#f0c04a',
          inside: pa('M34 48C38 28 50 14 66 14C82 14 88 28 86 50C70 58 54 56 42 58Z', '#cbb596') + '<path d="M58 64l4 7M68 64l3 7M62 77l4 7M73 76l2 6M52 50l3 5M62 52l3 4" stroke="#5f4a39" stroke-width="2.6" stroke-linecap="round"/>', over: '<path d="M58 30L76 33" stroke="#7a624c" stroke-width="3.4" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#f3d565"/><path d="M52 58C46 64 40 68 32 70" stroke="#8d745b" stroke-width="2.6" fill="none" stroke-linecap="round"/>', beakD: 'M77 30C90 28 98 36 95 50C90 44 85 46 77 46Z', beak: '#f3cf58' }),
        model: ({ build, hex, WHITE, ss, paint }) => build.inuwashi({ brown: hex('#6d5642'), dark: hex('#43342a'), gold: hex('#c4ad8c'), mid: hex('#8a725b'), nape: hex('#d9c6a6'), covertEdge: hex('#a08a70'),
          more: { zoom: 0.88, eye: { a: 48, e: 9, r: 0.047, iris: hex('#ecd05c') }, beak: { len: 0.26, r: 0.122, hook: 0.14, curve: 0.05, sharp: 0.43, wide: 0.62, c: hex('#efcb52'), e: -8 }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.52, width: 0.1, n: 7, c: () => [WHITE, hex('#e6e6e2')] },
            color: (c) => { const s = ss(0.1, 0.7, Math.sin(c.y * 34 + Math.sin(c.z * 26) * 2) * Math.sin(c.z * 30 + c.x * 12)); return paint(hex('#6d5642'), [hex('#4b3a2e'), 0.6 * s], [hex('#cdb898'), ss(-0.5, 0.3, c.t) * (0.92 - 0.3 * s)]); } } }),
        voice: ({ raw, rep, reed }) => ({ call: [['クァッ', [[0.1, 0, [1.7, 1.3], raw({ am: 60 })]]], ['カッカッ', rep(2, [0.08, 0.07, [1.8, 1.4], reed({ am: 50 })])]],
          song: [['クラックラックラッ', [1.4, 1.55, 1.7, 1.8, 1.7, 1.55].map((f) => [0.09, 0.07, [f, f * 0.78], reed({ am: 50 })])]] }),
      },
      furi: {
        name: 'フリ', r: 4,
        note: 'アイヌの物語に出てくる、とほうもなく大きな鳥。片ほうの翼だけで七里もあるという。',
        zones: ['iceF', 'crag', 'cape'], at: [300, 580, 25],
        chick: ['#7fa3c4', '#e6f4f6'], flap: ['#223654'],
        art: ({ song, pa }) => `<circle cx="50" cy="52" r="50" fill="#a9f0e2" fill-opacity=".16"/>` + song({ back: '#2f4a6b', belly: '#dcecf3', wing: '#223654', bar: '#8fe6d6', tail: 'mid', tailC: '#223654', leg: '#e8b93e',
          under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C12 64 0 54 -8 42" stroke="#7fd6c2"/><path d="M30 73C12 78 -2 74 -14 66" stroke="#8a86d8"/></g>',
          inside: pa('M34 48C38 28 50 14 66 14C58 28 56 44 44 58Z', '#6f93b8') + '<path d="M50 62q5 5 10 0t10 0t12 0M48 71q5 5 10 0t10 0t12 0M50 80q5 5 10 0t10 0t10 0" stroke="#7fa9c4" stroke-width="2.6" fill="none"/>', beakD: 'M77 30C92 27 101 38 97 53C92 46 86 47 77 46Z', beak: '#f0bd3e',
          over: '<path d="M57 29L76 33" stroke="#16243a" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M54 21C46 14 40 13 33 15" stroke="#7fd6c2"/><path d="M58 19C52 9 46 6 38 5" stroke="#dcecf3"/><path d="M64 18C61 8 57 3 50 -1" stroke="#8a86d8"/></g><circle cx="69" cy="37" r="5" fill="#ffe08a"/>' }),
        model({ hex, build, V, paint, ss }) {
          const teal = hex('#74cdbb'), violet = hex('#8480d0'), pale = hex('#dcecf3');
          return build.inuwashi({ brown: hex('#2c4666'), dark: hex('#1a2b44'), gold: hex('#6f93b8'), mid: hex('#7fa3bf'), nape: pale, covertEdge: teal,
            crest(m, hc) { for (let i = 0; i < 9; i++) { const k = i / 4 - 1, a = Math.abs(k); m.feather((t) => ({ p: V.add(hc, [-0.04 - 0.05 * a - 0.46 * t, 0.2 - 0.06 * a + (0.24 - 0.08 * a) * t - 0.24 * t * t, k * (0.13 + 0.14 * t)]), n: V.norm([-0.6, 1, k]) }), 0.05, [teal, pale, violet][i % 3], { c: pale, from: 0.6, both: true }, 1); } },
            more: { zoom: 0.84, eye: { a: 48, e: 9, r: 0.049, iris: hex('#f2c94a') }, beak: { len: 0.24, r: 0.115, hook: 0.14, curve: 0.05, sharp: 0.45, wide: 0.66, c: hex('#ecb93a'), e: -8 },
              wing: { root: [0.02, 0.22], tip: [-0.56, -1.1], spread: 0.54, zt: 0.2, flight: [hex('#1a2b44'), hex('#22365a')], edge: violet, covert: [hex('#2c4666'), hex('#35557a')], covertEdge: teal }, tail: { root: [-0.4, -0.62], dir: [-0.45, -0.9], len: 0.72, width: 0.1, c: (a) => [hex('#1a2b44'), a > 0.5 ? violet : teal] },
              color: (c) => { const s = Math.sin(c.y * 30 + 1.6 * Math.sin(c.z * 16)); return paint(hex('#2c4666'), [pale, ss(-0.02, 0.14, c.x) * ss(0.3, 0.05, c.t) * 0.95], [hex('#6f9dbd'), ss(0.35, 0.8, s) * ss(-0.02, 0.14, c.x) * ss(0.3, 0.05, c.t)], [hex('#6f93b8'), ss(0, 0.4, c.t) * ss(70, 115, c.a) * 0.8], [pale, ss(0, 0.4, c.t) * ss(100, 140, c.a) * ss(0, 0.6, s) * 0.6]); } } });
        },
        voice: ({ raw, soft }) => ({ call: [['ゴォッ', [[0.3, 0, [0.42, 0.62, 0.38], raw({ am: 22 })]]], ['ヒュオー', [[0.42, 0, [0.9, 1.5, 1.1], soft({ fm: [6, 0.04] })]]]],
          song: [['ヒュオォー ゴォーン', [[0.7, 0.06, [0.8, 1.6, 1.4, 1], soft({ fm: [6, 0.05] })], [0.6, 0, [0.6, 0.72, 0.4], raw({ am: 20 })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
