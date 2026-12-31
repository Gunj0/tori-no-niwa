/* こおりのうみ：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  /* 2Dのペンギンの共通形。inside は体の上、over はくちばしの上にかく */
  const pen = ({ el, pa, eye }, o) => `${pa('M33 82L15 95L40 94Z', o.tail || o.back)}${el(50, 96, 8.5, 3, o.foot)}${el(65, 96, 8.5, 3, o.foot)}
      ${pa('M55 6C67 6 74 15 74 26C74 36 78 44 79 58C80 78 72 95 52 95C34 95 25 82 28 62C30 48 38 42 38 26C38 14 44 6 55 6Z', o.back)}${pa('M71 37C76 45 78 54 78 62C78 82 68 94 55 94C46 88 44 74 48 60C51 48 60 42 71 37Z', '#fdfcf8')}${o.inside || ''}
      ${pa('M45 46C34 54 26 68 24 83C34 81 46 69 51 54Z', o.flip || o.back)}<path d="M50 56C45 68 35 79 25 83" stroke="${o.edge || '#ffffff'}" stroke-width="1.8" fill="none" stroke-linecap="round"/>${pa(o.beakD || 'M73 20C80 21 86 24 88 28C83 31 78 32 73 31Z', o.beak)}${o.over || ''}${eye(65, 23, o.eyeR || 3.4)}`;
  const HEAD = 'M55 6C67 6 74 15 74 26C74 31 75 35 76 40C66 45 50 44 38 37C39 33 38 30 38 26C38 14 44 6 55 6Z';

  const area = {
    name: 'こおりのうみ', base: 4500,
    eggs: [
      { id: 'nankyoku', name: 'なんきょくのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#eef6fb', spot: '#5fa8c8' },
      { id: 'nagi', name: 'なぎのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#2f7fb4', spot: '#d8f4f2' },
    ],
    feeder: { at: [56, 93], roof: ['#3f7f9e', '#8cc4d8'], food: ({ fish }) => fish },
    ground: ['kooriB', 'kooriF', 'iso'], water: ['umi'],
    zones: ({ between }) => ({
      berg: (r) => [between(r, 80, 290), 250],
      iwaba: (r) => [between(r, 640, 735), 330],
      kooriB: (r) => [between(r, 80, 450), between(r, 428, 446)],
      iso: (r) => [between(r, 600, 730), between(r, 438, 462)],
      umi: (r) => [between(r, 110, 500), between(r, 502, 516)],
      kooriF: (r) => [between(r, 80, 480), between(r, 568, 588)],
    }),
    /* 南極の海。平らな氷山、氷のアーチ、右に岩場。夜はオーロラがかかる */
    scene: ({ wrap, cloud }) => {
      const aurora = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" style="opacity:calc(var(--star) * .34)"/>`;
      return wrap(`${aurora('M-20 150C140 60 260 190 420 110S660 40 820 120', '#7ff0c8', 46)}${aurora('M-20 110C150 30 280 150 430 70S680 10 820 80', '#9fa8f4', 26)}<circle class="sun" cx="590" cy="150" r="34"/>${cloud(330, 60, 0.8)}${cloud(80, 100, 0.6)}
    <path class="snow2" d="M300 336L380 262L430 296L500 220L560 280L620 236L700 290L800 250V340H300Z"/><path class="snow1" d="M380 262L346 294L372 288L392 304L410 282ZM500 220L462 260L486 252L504 274L526 250ZM620 236L592 260L616 256L634 272L656 260Z"/>
    <rect class="sea1" y="328" width="800" height="130"/><path class="snow2" d="M400 344L418 296L470 286L520 300L534 344H502C500 322 474 318 466 344Z"/><path class="snow1" d="M418 296L470 286L520 300L508 306L468 298L430 306Z"/>
    <path class="snow2" d="M0 246H316L330 262L322 384H0Z"/><path class="snow1" d="M0 236L120 240L310 238L330 258C290 268 250 256 210 268C160 256 110 272 60 260L0 266Z"/><path fill="#6fc3dc" fill-opacity=".34" d="M40 290L70 280L64 384H30ZM140 296L160 286L176 384H136ZM246 288L280 280L290 384H254Z"/><path class="crack" d="M106 284L98 340L108 384M214 290L222 330L212 384M306 280L300 340"/>
    <path class="foam" d="M0 386C80 378 190 390 330 384M404 346H530M560 372C620 364 640 374 690 370"/>
    <path class="rock2" d="M590 480C600 440 604 380 622 340L650 322H740L800 306V500H590Z"/><path class="snow1" d="M622 340L650 322H740L800 306V326C770 336 750 330 726 340C700 332 670 344 622 340Z"/><path class="crack" d="M660 352L650 400L664 430M716 350L726 396L716 430M770 340L764 400"/>
    <path class="sea2" d="M0 440H800V570H0Z"/><path class="snow2" d="M0 420L60 412L480 418L520 436L470 474L300 482L120 476L0 480Z"/><path class="snow1" d="M0 414L60 406L300 410L484 414L520 434L460 456L280 460L120 456L0 462Z"/><path class="crack" d="M120 416L150 434L130 456M360 416L344 436L372 456"/>
    <path class="rock2" d="M556 476C566 444 600 430 650 428L800 420V506C720 500 600 510 556 476Z"/><path class="rock1" d="M572 470C590 446 630 440 680 438L800 432V486C730 488 620 492 572 470Z"/>${[[600, 474], [630, 482], [668, 478], [704, 484], [742, 476], [586, 462], [772, 482]].map(([x, y], i) => `<ellipse class="rock2" cx="${x}" cy="${y}" rx="${8 + i % 3 * 2}" ry="5"/>`).join('')}
    <path class="ripple" d="M90 498h50M210 530h60M360 500h44M470 528h56M590 526h50M700 520h40"/><path class="snow1" d="M20 520L60 510L96 518L80 532L36 534Z"/><path class="snow1" d="M690 536L730 526L772 536L752 548L706 548Z"/>
    <path class="snow2" d="M0 540L90 532L220 544L360 534L500 546L640 536L800 546V600H0Z"/><path class="snow1" d="M0 552L90 544L220 556L360 546L500 558L640 548L800 558V600H0Z"/><path class="crack" d="M70 550L96 574L80 600M280 554L262 578L290 600M520 558L510 580L544 600"/>
    <g fill="#fff" fill-opacity=".9">${[[60, 140], [210, 70], [350, 160], [480, 110], [690, 200], [560, 250], [300, 320], [130, 330], [640, 400]].map(([x, y], i) => `<circle class="flake" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}"/>`).join('')}</g>`);
    },
    track: { bpm: 88, grid: 8, key: 64, lead: 'box',
      A: ['14151465', '5---8-5- 6---4--- 5-3-1-3- 5------- 8---a-8- 6-4-6-8- 7---5-6- 5-------'],
      A2: ['14151451', '5---8-5- 6---4--- 5-3-1-3- 5------- 8---a-8- 6-8-a--- 9-7-9--- 8-------'],
      B: ['64156425', 'a---8-6- 8---6-4- 5-8-a-8- 9------- a-a-8-6- 8---6-4- 4-6-9-8- 7-------'] },
    yard: {
      water: ['umi', 100, 490, 620, 540],
      items: {
        ohKoishi: { name: '小石の山', note: 'ペンギンには、宝の山', at: [665, 470, 12], art: ({ P }) => P.pile('', (x, y, i) => P.el(x, y, 12, 8, ['#8d8f98', '#a9a49c', '#75788a'][i % 3]) + P.el(x - 3, y - 3, 4, 2, '#ffffff66')) },
        ohSuberi: { name: '雪のすべり台', note: 'おなかで、すーいすい', at: [180, 452, 21], art: ({ P }) => ['0 0 200 80', P.pa('M4 80C6 40 14 12 40 8C70 6 90 44 130 60C160 70 186 72 198 80Z', '#f8fcfe') + P.pa('M4 80C6 40 14 12 40 8C28 26 26 56 34 80Z', '#c6dce9') + P.line('M52 18C78 30 96 56 138 68', '#b9d6e6', 5) + P.line('M44 24C68 38 86 64 122 73', '#dcecf4', 4)] },
        ohOkiami: { name: 'オキアミの群れ', note: '南の海の、だいじなごはん', at: [370, 532, 13], art: ({ P }) => ['0 0 140 50', P.el(70, 28, 68, 19, '#e58a86') .replace('/>', ' fill-opacity=".28"/>') + [[20, 26], [36, 18], [40, 34], [56, 26], [70, 16], [74, 36], [90, 25], [104, 34], [108, 17], [122, 27]].map(([x, y]) => P.line(`M${x - 5} ${y + 2}q5 -7 10 -1`, '#e8605a', 3.4) + `<circle cx="${x + 5}" cy="${y}" r="1.2" fill="#2b2a30"/>`).join('')] },
        ohKoori: { name: '青い氷のかけら', note: '大きな氷山の、すえっ子', at: [240, 526, 18], art: ({ P }) => P.rock('#d9f0f8', '#8fcfe4', '#ffffff') },
        ohKabe: { name: '雪の風よけ', note: 'まるくて、あたたかい', at: [330, 602, 18], art: ({ P }) => P.mound('#f8fcfe', '#c6dce9', '#7fa8c0', P.line('M22 50h22M34 30h24M92 26h22M104 50h26M58 14h24', '#c6dce9', 3)) },
        ohSu: { name: 'うかぶ巣', note: '波にゆられる、小枝のゆりかご', at: [480, 524, 11], art: ({ P }) => ['0 0 120 46', P.el(60, 38, 58, 7, '#bfe6f0') + P.pa('M10 14C14 40 34 44 60 44S106 40 110 14Z', '#9a7448') + P.el(60, 14, 50, 9, '#6d4e2e') + P.line('M10 16C36 28 84 28 110 15M18 28C42 38 80 38 102 28M20 12L40 38M98 12L78 38', '#c79f66', 3.4)] },
      },
      scenes: {
        ohPlaza: { name: '小石のおくりもの', items: ['ohKoishi'], time: ['asa'], hint: '朝、岩場の宝の山のまえ。白い目のふちの鳥が、ひとつずつえらんでいる。', text: 'アデリーペンギンは、小石をつみあげて巣をつくる。いい小石は、となりの巣からこっそりもらうことも。', cast: { aderi: [[620, 462, 'peck'], [710, 462, 'peck', 1], [620, 462, 'peer']] }, fx: [] },
        ohOyogi: { name: '海のスピードスター', items: ['ohOkiami'], time: ['hiru'], hint: '昼、赤い小さな群れのなかを、だいだい色のくちばしがかけぬける。', text: 'ジェンツーペンギンは、ペンギンのなかでいちばん泳ぎが速い。時速35キロほど出るという。', cast: { jentsu: [[290, 512, 'splash'], [460, 512, 'splash', 1], [380, 512, 'peer']] }, fx: [['drop', 370, 490]] },
        ohSuiSui: { name: 'おなかですいすい', items: ['ohSuberi'], time: ['hiru'], hint: '昼、雪の坂の上に、あごひもをしめたような顔がならんだ。', text: 'ヒゲペンギンは、雪の上をおなかですべる。歩くより、ずっとはやくてらくちん。', cast: { hige: [[145, 400, 'peer'], [290, 446, 'wing'], [145, 400, 'peer']] }, fx: [] },
        ohPyon: { name: '岩場のぴょんぴょん', items: ['ohKoishi'], time: ['hiru'], hint: '昼、岩の上と下を、黄色いまゆ毛が行ったり来たり。', text: 'イワトビペンギンは、歩くよりも、両足をそろえてとぶのがとくい。けわしい岩場もへいき。', cast: { iwatobi: [[620, 460, 'peer'], [690, 330, 'wing', 1], [620, 460, 'peer']] }, fx: [] },
        ohMasshiro: { name: '白のなかの白', items: ['ohKoori'], time: ['asa'], hint: '朝、青い氷の上に、雪のかたまり。よく見ると、黒い目がふたつ。', text: 'ユキドリは、全身がまっ白。氷の上でじっとしていると、どこにいるのかわからない。', cast: { yukidori: [[240, 472, 'still'], [240, 472, 'peer', 1], [240, 472, 'wing']] }, fx: [] },
        ohKoushin: { name: '王さまの行進', items: ['ohKabe'], time: ['asa'], hint: '朝、首もとにだいだい色のかざり。むねをはって、ゆっくりゆっくり。', text: 'オウサマペンギンは、たまごを足の上にのせてあたためる。巣はつくらない。', cast: { ousama: [[120, 588, 'peer'], [230, 588, 'peer'], [450, 588, 'peer', 1]] }, fx: [['star', 250, 480]] },
        ohYokodori: { name: '横取りの名人', items: ['ohOkiami'], time: ['yu'], hint: '夕方、海のごちそうのそばで、茶色い大きな鳥が目を光らせる。', text: 'オオトウゾクカモメは、ほかの鳥をおいかけて、えものを横取りする。子育ては、とても熱心。', cast: { touzoku: [[350, 444, 'peer'], [440, 446, 'peck'], [350, 444, 'wing']], yukidori: [[180, 250, 'peer'], [180, 250, 'peer']] }, fx: [] },
        ohOshikura: { name: 'おしくらまんじゅう', items: ['ohKabe'], time: ['yoru'], hint: '夜、雪のかべのそば。いちばん寒いときに、いちばん大きな影が身をよせる。', text: 'コウテイペンギンは、ふぶきのなかで身をよせあい、内がわと外がわをかわりばんこ。真冬の南極で、たまごをまもる。', cast: { koutei: [[215, 588, 'sleep'], [215, 588, 'sleep']], aderi: [[455, 588, 'sleep', 1], [455, 588, 'sleep', 1]] }, fx: [['zzz', 300, 460]] },
        ohTsubasa: { name: '世界一ながいつばさ', items: ['ohKoori'], time: ['yu'], hint: '夕方、沖から帰ってきた大きな白い鳥。つばさを広げると、氷よりも長い。', text: 'ワタリアホウドリは、広げると3メートルをこえるつばさで、はばたかずに何時間もとびつづける。', cast: { watari: [[190, 250, 'wing'], [190, 250, 'wing', 1], [190, 250, 'peer']] }, fx: [] },
        ohHamabe: { name: 'ペンギンの浜べ', items: ['ohSuberi', 'ohKoishi'], time: ['yu'], hint: '夕方、雪の坂と石の山。海から帰った3種の小さなペンギンが、それぞれの場所へ。', text: 'アデリー、ジェンツー、ヒゲ。よく似た3種は、おなじ仲間のきょうだいのようなもの。', cast: { aderi: [[620, 462, 'peck'], [620, 462, 'peer']], jentsu: [[420, 446, 'peer'], [420, 446, 'sing']], hige: [[290, 446, 'wing'], [290, 446, 'peer', 1]] }, fx: [] },
        ohNagi: { name: 'なぎの日', items: ['ohSu', 'ohKoori'], time: ['yoru'], hint: '夜、うかぶ巣と青い氷。波の音がきえて、海が鏡になる。', text: 'アルキュオネが巣につくと、風も波もねむってしまう。ギリシャの人たちは、この静かな冬の日々を「かわせみの日」とよんだ。', cast: { alkyone: [[480, 499, 'glow', 1], [480, 499, 'sleep', 1]], koutei: [[310, 588, 'peer'], [310, 588, 'peer']] }, fx: [['star', 480, 410]] },
      },
    },
    birds: {
      aderi: {
        name: 'アデリーペンギン', r: 0,
        note: '目のまわりの白いふちが目じるし。南極の岩場に小石をつんで、巣をつくる。',
        zones: ['kooriB', 'iso', 'umi', 'kooriF'], at: [180, 440, 13], runs: true, // 飛べない鳥
        chick: ['#6d6a6c', '#a09d9f'], flap: ['#22262e', -4, 6],
        art: (k) => pen(k, { back: '#22262e', foot: '#e5a39a', beak: '#a3483a', beakD: 'M73 21C79 21 84 24 86 28C82 31 78 31 73 31Z', inside: k.pa(HEAD, '#22262e'), over: k.pa('M73 21C77 21 79 22 80 24L73 27Z', '#22262e') + '<circle cx="65" cy="23" r="5.6" fill="#fff"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss, K }) => penguin({
          eye: { ring: WHITE, r: 0.036 }, beak: { len: 0.17, r: 0.058, c: (t) => (t < 0.35 ? K : hex('#8a3a2e')) }, stand: { c: hex('#e0a096') }, tail: { len: 0.46 },
          color: (c, front) => paint(hex('#20242c'), [WHITE, front * ss(-0.04, -0.12, c.t)]),
        }),
        voice: ({ raw, rep }) => ({ call: [['ガッ', [[0.12, 0, [0.7, 0.95, 0.6], raw({ am: 46 })]]], ['クワッ', [[0.16, 0, [0.9, 1.2, 0.8], raw({ am: 52 })]]]],
          song: [['ガガガ クワーッ', [...rep(5, [0.08, 0.05, [0.7, 0.85], raw({ am: 46 })]), [0.6, 0, [0.8, 1.3, 1.1, 0.7], raw({ am: 40 })]]]] }),
      },
      jentsu: {
        name: 'ジェンツーペンギン', r: 0,
        note: '頭の白いもようと、だいだい色のくちばし。ペンギンのなかで、いちばん泳ぎが速い。',
        zones: ['kooriB', 'umi', 'kooriF', 'iso'], at: [330, 442, 14], runs: true,
        chick: ['#8b8d92', '#f1efe9'], flap: ['#2a2e36', -4, 6],
        art: (k) => pen(k, { back: '#2a2e36', foot: '#f0893a', beak: '#ee6a2c', inside: k.pa(HEAD, '#2a2e36') + k.pa('M69 14C72 18 72 22 69 23C65 17 60 14 52 14C46 14 44 12 48 9C56 5 65 8 69 14Z', '#fdfcf8'), over: '<circle cx="65" cy="23" r="4.4" fill="#8d97a6"/><path d="M73 21C78 21 83 23 87 27" stroke="#2a2e36" stroke-width="2.6" fill="none"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss, box, K }) => penguin({
          eye: { iris: hex('#7a4a2c'), r: 0.044 }, beak: { len: 0.24, r: 0.05, c: (t, u) => (Math.sin(u * 2 * Math.PI) > 0.55 || t > 0.93 ? K : hex('#e8602a')) }, stand: { c: hex('#ec8434') }, tail: { len: 0.46 },
          color: (c, front) => paint(hex('#262a32'), [WHITE, front * ss(-0.02, -0.1, c.t)], [WHITE, c.H * ss(15, 22, c.e) * box(c.a, 40, 92, 6) * ss(64, 56, c.e)], [WHITE, c.H * ss(52, 58, c.e) * ss(0.02, 0.06, c.x) * ss(0.24, 0.2, c.x)]),
        }),
        voice: ({ raw, rep }) => ({ call: [['クアッ', [[0.18, 0, [0.8, 1.1, 0.75], raw({ am: 38 })]]], ['グゥ', [[0.2, 0, [0.5, 0.62, 0.46], raw({ am: 30 })]]]],
          song: [['アーアッ アーアッ', rep(3, [0.34, 0.03, [0.7, 1.05, 0.9], raw({ am: 34 })], [0.14, 0.1, [0.6, 0.5], raw({ am: 40 })])]] }),
      },
      hige: {
        name: 'ヒゲペンギン', r: 0,
        note: 'あごの下の黒い線が、ひげや、ぼうしのひもみたい。白い顔で、気の強いペンギン。',
        zones: ['kooriB', 'iso', 'umi', 'kooriF'], at: [440, 580, 13], runs: true,
        chick: ['#9b9da2', '#dfe0e2'], flap: ['#272b34', -4, 6],
        art: (k) => pen(k, { back: '#272b34', foot: '#eba7a0', beak: '#26282e', inside: k.pa('M74 24C74 35 77 42 78 50L52 58C48 48 49 40 49 32C48 22 54 15 64 14C71 14 74 18 74 24Z', '#fdfcf8') + '<path d="M48 25C50 36 60 42 75.5 37" stroke="#272b34" stroke-width="2.8" fill="none" stroke-linecap="round"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss, box, K }) => penguin({
          beak: { len: 0.2, r: 0.054, c: K }, stand: { c: hex('#e8a098') }, tail: { len: 0.46 }, lid: hex('#e2e0dc'), eye: { iris: hex('#8a4a26') },
          color: (c, front) => {
            const ink = hex('#23272f'), k = c.e - (-40 + 38 * (Math.min(c.a, 112) / 112) ** 1.6);
            return paint(ink, [WHITE, Math.max(front, c.H * ss(114, 102, c.a)) * ss(28, 19, c.e * ss(-0.1, 0.3, c.t))], [ink, ss(-0.35, -0.1, c.t) * box(k, -4.5, 4.5, 2) * ss(116, 108, c.a)]);
          },
        }),
        voice: ({ raw, rep }) => ({ call: [['ギャッ', [[0.13, 0, [1.1, 1.5, 0.95], raw({ am: 60 })]]], ['カッ', [[0.07, 0, [1.3, 0.95], raw({ am: 60 })]]]],
          song: [['ギャギャギャギャー', [...rep(6, [0.09, 0.05, [1.1, 1.5, 1], raw({ am: 58 })]), [0.45, 0, [1.1, 1.5, 0.9], raw({ am: 50 })]]]] }),
      },
      yukidori: {
        name: 'ユキドリ', r: 1,
        note: '全身まっ白で、目とくちばしだけが黒い。南極の、氷のある海にくらす。',
        zones: ['berg', 'iwaba'], at: [150, 250, 12],
        chick: ['#c9ced4', '#f3f5f7'], flap: ['#eaf1f6'],
        art: ({ song }) => song({ back: '#ffffff', belly: '#fff', wing: '#eaf1f6', tail: 'mid', tailC: '#f3f7fa', bar: '#ffffff', leg: '#7a8796', edge: '#c3d2de', beakD: 'M79 37C85 37 90 39 90 44C87 45 83 45 79 45Z', beak: '#26292e' }),
        model: ({ bird, hex, paint, WHITE, ss, K, near }) => bird({
          balls: [[0, -0.08, 0, 0.55, 0.38, 0.38], [0.4, 0.4, 0, 0.28, 0.25, 0.25], [0.26, 0.16, 0, 0.27, 0.28, 0.26], [-0.5, -0.1, 0, 0.36, 0.19, 0.2]], neck: [0.26, 0.12, 0], fur: [0.07, 0.045], zoom: 1.0, view: [0.12, 0.06], lid: hex('#dfe5ea'),
          beak: { len: 0.16, r: 0.05, hook: 0.05, sharp: 0.45, c: K }, eye: { a: 54, e: 8, r: 0.048 }, stand: { on: 'rock', y: -0.82, hip: [0, -0.38], z: 0.13, r: 0.022, c: hex('#6f7c8b'), rock: hex('#dbeaf2') },
          wing: { root: [0.14, 0.0], tip: [-1.12, -0.08], spread: 0.36, flight: [WHITE, hex('#eef3f7')], edge: hex('#d6e0e8'), covert: WHITE, covertEdge: hex('#e1e9ef') }, tail: { root: [-0.66, -0.12], dir: [-1, -0.08], len: 0.5, width: 0.08, c: () => [WHITE, hex('#e6edf2')] },
          color: (c) => paint(WHITE, [hex('#dbe4ec'), ss(0, -0.8, c.by) * 0.5], [hex('#5a626b'), c.H * near((c.a - 38) / 9, (c.e - 9) / 6, 1) * 0.7]),
        }),
        voice: ({ raw, rep }) => ({ call: [['ギッ', [[0.09, 0, [2.2, 1.7], raw({ am: 80, v: 0.6 })]]], ['キュルッ', [[0.14, 0, [2.6, 3.2, 2.1], raw({ am: 70, v: 0.5 })]]]],
          song: [['ギッギッ キュルルー', [...rep(3, [0.09, 0.07, [2.2, 1.7], raw({ am: 80, v: 0.6 })]), [0.42, 0, [2.4, 3.1, 2.7, 2], raw({ am: 60, v: 0.5 })]]]] }),
      },
      iwatobi: {
        name: 'イワトビペンギン', r: 1,
        note: '黄色いまゆのような羽と、赤い目。けわしい岩場を、両足をそろえてぴょんぴょん進む。',
        zones: ['iso', 'iwaba', 'kooriF'], at: [690, 330, 12], runs: true,
        chick: ['#6a5f5b', '#d8d2ca'], flap: ['#252932', -4, 6],
        art: (k) => pen(k, { back: '#252932', foot: '#eba99f', beak: '#d9582f', beakD: 'M72 20C81 19 87 23 88 28C84 32 78 33 72 32Z', inside: k.pa(HEAD, '#252932'), over: '<path d="M72 16C64 12 54 12 44 17M56 12.6C48 10 40 10 33 12M58 13C50 14 42 18 36 23" stroke="#f4d94a" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="65" cy="23" r="5" fill="#d8432c"/>', eyeR: 2.8 }),
        model: ({ penguin, hex, paint, WHITE, ss, box, V, near }) => penguin({
          eye: { iris: hex('#c4301c') }, beak: { len: 0.19, r: 0.075, hook: 0.03, sharp: 0.5, c: hex('#cf5428') }, stand: { c: hex('#e6a498') },
          more(m, { hc }) { // 目の上から後ろへのびる、黄色いかざり羽
            for (const s of [-1, 1]) for (let i = 0; i < 6; i++) m.feather((t) => ({ p: V.add(hc, [0.06 - 0.03 * i - 0.24 * t, 0.155 + 0.008 * i + 0.03 * t - (0.05 + 0.015 * i) * t * t, s * (0.17 - 0.004 * i + (0.06 + 0.012 * i) * t)]), n: V.norm([-0.2, 1, s * 0.8]) }), 0.017, hex('#f0d238'), { c: hex('#f8e88a'), from: 0.6, both: true }, 1);
          },
          color: (c, front) => paint(hex('#22262f'), [WHITE, front * ss(-0.04, -0.12, c.t)], [hex('#f0d238'), c.H * box(c.a, 26, 96, 6) * near(0, (c.e - 31) / 5, 1)]),
        }),
        voice: ({ raw, rep }) => ({ call: [['カッ', [[0.1, 0, [1, 1.35, 0.9], raw({ am: 55 })]]], ['ガーッ', [[0.3, 0, [0.85, 1.15, 0.75], raw({ am: 42 })]]]],
          song: [['カッカッ ガガガーッ', [...rep(3, [0.1, 0.06, [1, 1.4, 0.9], raw({ am: 55 })]), ...rep(3, [0.12, 0.04, [0.9, 1.2, 0.8], raw({ am: 46 })]), [0.5, 0, [0.9, 1.2, 0.7], raw({ am: 40 })]]]] }),
      },
      ousama: {
        name: 'オウサマペンギン', r: 2,
        note: '首もとのだいだい色が目じるし。2ばんめに大きなペンギン。茶色い羽毛のひなは、親より大きく見えることも。',
        zones: ['kooriF', 'kooriB', 'iso'], at: [230, 584, 17], runs: true,
        chick: ['#7d5a3f', '#97704f'], flap: ['#6b7a8c', -4, 6],
        art: (k) => pen(k, { back: '#77879a', flip: '#5c6a7c', tail: '#3b424d', foot: '#33363c', beak: '#2a2c31', beakD: 'M73 21C82 20 91 23 97 28C89 29 80 30 73 29Z',
          inside: k.pa('M72 38C76 44 78 50 78 56C70 58 60 56 52 52C56 46 64 41 72 38Z', '#f7c251') + k.pa(HEAD, '#23262c') + k.pa('M46 20C52 22 55 28 53 34C52 40 57 43 64 44C57 47 48 45 45 39C42 32 42 23 46 20Z', '#f08a24'), over: '<circle cx="65" cy="23" r="4.4" fill="#7d8796"/><path d="M75 27.6C81 28 87 27.6 92 27" stroke="#ee7f2c" stroke-width="2.4" fill="none" stroke-linecap="round"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss, K, near, tall }) => penguin({
          ...tall, eye: { iris: hex('#7a5230'), r: 0.042 }, beak: { len: 0.36, r: 0.042, sharp: 0.55, hook: 0.03, up: 0.12, c: (t, u) => (t > 0.12 && t < 0.72 && Math.sin(u * 2 * Math.PI) < -0.2 ? hex('#ec7a28') : K) }, stand: { ...tall.stand, c: hex('#33353a') }, flip: { dark: hex('#4d5a6a') }, tail: { len: 0.3, c: () => [hex('#3b424d')] },
          color: (c, front) => paint(hex('#728294'), [WHITE, front], [K, ss(100, 92, c.w) * ss(82, 88, c.w) * ss(0.1, -0.1, c.t) * ss(-0.5, -0.2, c.y) * 0.8], [hex('#f3a83a'), front * ss(-0.75, -0.1, c.t) * 0.95], [hex('#25282e'), ss(-0.02, 0.14, c.t)], [hex('#ee8620'), ss(-0.2, 0, c.t) * near((c.a - 104) / 21, (c.e + 22) / 34, 1)]),
        }),
        voice: ({ reed, rep }) => ({ call: [['プァー', [[0.4, 0, [0.6, 0.85, 0.7], reed({ am: 28 })]]], ['クッ', [[0.12, 0, [0.7, 0.9], reed()]]]],
          song: [['プァープルルルー', [[0.4, 0.04, [0.55, 0.85, 0.8], reed({ am: 28 })], ...rep(5, [0.11, 0.05, [0.8, 1, 0.75], reed({ am: 30 })]), [0.5, 0, [0.85, 0.95, 0.55], reed({ am: 26 })]]]] }),
      },
      touzoku: {
        name: 'オオトウゾクカモメ', r: 2,
        note: 'ペンギンのそばにくらす、大きな茶色い海鳥。ほかの鳥をおいかけて、えものを横取りする。',
        zones: ['berg', 'iso', 'iwaba'], at: [250, 250, 16],
        chick: ['#cbbfb0', '#e8dfd3'], flap: ['#463b33'],
        art: ({ song, pa, el }) => song({ back: '#8f7d6b', belly: '#a8947e', wing: '#4c4038', bar: '#8a7663', tail: 'mid', tailC: '#3f352e', leg: '#2f2d2c',
          inside: pa('M34 8H88V48C74 58 58 56 46 46Z', '#bba88f') + el(74, 38, 16, 14, '#c9b89f'), over: '<path d="M26 72C31 71 35 70 39 68" stroke="#fff" stroke-width="4" stroke-linecap="round"/>', beakD: 'M79 34L91 36C97 38 97 44 94 47C91 45 86 46 79 45Z', beak: '#2a2a2d' }),
        model: ({ bird, hex, paint, WHITE, ss, K }) => {
          const dark = hex('#40362f'), mid = hex('#6d5d4f'), pale = hex('#b7a48c');
          return bird({
            balls: [[-0.02, -0.08, 0, 0.64, 0.43, 0.43], [0.44, 0.46, 0, 0.28, 0.26, 0.25], [0.3, 0.16, 0, 0.3, 0.33, 0.29], [-0.56, -0.1, 0, 0.36, 0.22, 0.23]], neck: [0.28, 0.14, 0], fur: [0.07, 0.045], zoom: 0.9, view: [0.1, 0.06], lid: hex('#8d7c69'),
            beak: { len: 0.28, r: 0.075, hook: 0.09, sharp: 0.42, wide: 0.75, c: K }, eye: { a: 56, e: 9, r: 0.045, iris: hex('#3a261a') }, stand: { on: 'rock', y: -0.88, hip: [0, -0.4], z: 0.15, r: 0.032, toe: 1.25, c: hex('#2d2b2b') },
            wing: { root: [0.14, 0.02], tip: [-1.12, -0.06], spread: 0.42, flight: [hex('#2c2521'), dark], edge: hex('#5c4e43'), inner: dark, innerEdge: mid, covert: [hex('#54473d'), dark], covertEdge: hex('#87745f') }, tail: { root: [-0.72, -0.1], dir: [-1, -0.04], len: 0.5, width: 0.09, c: () => [hex('#2c2521'), dark] },
            extra(m) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) m.feather((t) => ({ p: [-0.62 - 0.2 * t + 0.03 * i, 0.05 - 0.05 * i - 0.05 * t, s * (0.4 - 0.13 * t)], n: [0, 0.35, s * 0.94] }), 0.05, WHITE, { c: hex('#d9d2c8'), from: 0.7, both: true }, 0); }, // 翼の白いもよう
            color: (c) => { const s = ss(0.2, 0.8, Math.sin(c.z * 22 + c.x * 5) * Math.sin(c.y * 20 + c.x * 14)); return paint(hex('#8f7d69'), [mid, c.B], [dark, c.B * s * 0.5], [pale, ss(-0.25, 0.25, c.t)], [hex('#d2bf9f'), ss(-0.1, 0.3, c.t) * s * 0.6], [hex('#8d7a66'), c.H * ss(0.12, 0.05, c.eye) * 0.7]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ガァ', [[0.22, 0, [0.8, 1.05, 0.7], raw({ am: 36 })]]], ['ギャッ', [[0.12, 0, [1.2, 1.6, 1], raw({ am: 48 })]]]],
          song: [['ガッガッ ガァーガァー', [...rep(3, [0.1, 0.07, [0.9, 1.15, 0.75], raw({ am: 40 })]), ...rep(2, [0.38, 0.09, [0.8, 1.15, 0.7], raw({ am: 34 })])]]] }),
      },
      koutei: {
        name: 'コウテイペンギン', r: 3,
        note: '世界でいちばん大きなペンギン。真冬の南極で、足の上のたまごをおなかの皮でくるみ、2か月あたためる。',
        zones: ['kooriF', 'kooriB'], at: [330, 584, 20], runs: true,
        chick: ['#b9bcc2', '#e3e5e8'], flap: ['#3a4048', -4, 6],
        art: (k) => pen(k, { back: '#4a515b', flip: '#343a43', tail: '#2c3037', foot: '#26282c', beak: '#26282d', beakD: 'M73 21C81 21 88 25 92 31C85 30 79 30 73 29Z',
          inside: k.pa('M66 86C58 94 46 95 40 92C50 90 56 84 58 78Z', '#fdfcf8') + k.pa('M72 38C76 44 77 48 78 53C70 55 62 53 55 50C60 45 66 41 72 38Z', '#fbeab0') + k.pa(HEAD, '#1f2227') + k.pa('M45 25C51 26 54 31 55 36C57 40 63 43 69 41C64 48 52 48 46 41C43 36 42 28 45 25Z', '#f6d262') + k.pa('M43 28C46 30 47 35 50 38C46 39 43 36 42 33Z', '#fff6da'), over: '<circle cx="65" cy="23" r="4.4" fill="#7d8796"/><path d="M75 27.8C80 28 85 28.6 88 29.4" stroke="#d98aa8" stroke-width="2.2" fill="none" stroke-linecap="round"/>' }),
        model: ({ penguin, hex, paint, WHITE, ss, K, near, tall }) => penguin({
          ...tall, balls: [[0, -0.16, 0, 0.48, 0.6, 0.46], [0.15, 0.76, 0, 0.23, 0.215, 0.205], [0.07, 0.4, 0, 0.31, 0.36, 0.29], [-0.12, -0.52, 0, 0.38, 0.26, 0.38]], zoom: 0.8,
          eye: { iris: hex('#7a5230'), r: 0.042 }, beak: { len: 0.27, r: 0.042, sharp: 0.55, hook: 0.05, curve: 0.03, c: (t, u) => (t > 0.12 && t < 0.8 && Math.sin(u * 2 * Math.PI) < -0.2 ? hex('#cf7f9c') : K) }, stand: { ...tall.stand, c: hex('#2a2b2f'), z: 0.19, r: 0.055 }, flip: { dark: hex('#30353d'), z: 0.09 }, tail: { len: 0.26, c: () => [hex('#2c3037')] },
          color: (c, front) => paint(hex('#474e58'), [WHITE, front], [K, ss(102, 94, c.w) * ss(82, 89, c.w) * ss(0.1, -0.1, c.t) * ss(-0.35, 0, c.y) * 0.85], [hex('#f7e29a'), front * ss(-0.7, -0.1, c.t) * 0.85], [hex('#1c1f24'), ss(-0.02, 0.14, c.t)], [hex('#f6dc86'), ss(-0.5, -0.15, c.t) * near((c.a - 104) / 25, (c.e + 36) / 30, 1)], [hex('#f0a838'), ss(-0.1, 0.1, c.t) * near((c.a - 104) / 15, (c.e + 16) / 14, 1) * 0.85]),
        }),
        voice: ({ reed, rep }) => ({ call: [['クァー', [[0.36, 0, [0.5, 0.72, 0.6], reed({ am: 24 })]]], ['コッ', [[0.12, 0, [0.6, 0.75], reed()]]]],
          song: [['アーッ アッアッアー', [[0.5, 0.06, [0.5, 0.75, 0.7], reed({ am: 24 })], ...rep(4, [0.12, 0.07, [0.7, 0.86, 0.66], reed({ am: 28 })]), [0.6, 0, [0.72, 0.8, 0.48], reed({ am: 22 })]]]] }),
      },
      watari: {
        name: 'ワタリアホウドリ', r: 3,
        note: '広げたつばさは3メートルをこえ、鳥のなかでいちばん長い。風にのって、南の海を旅する。',
        zones: ['berg', 'umi'], at: [120, 250, 21],
        chick: ['#b9bbbf', '#e9ebee'], flap: ['#eef2f5'],
        art: ({ song, pa, WING, el }) => song({ back: '#fff', belly: '#fff', wing: '#f3f6f8', tail: 'mid', tailC: '#fff', leg: '#c3aeb4', edge: '#cad6df', inside: el(47, 42, 5, 6, '#f6cfc6'),
          over: `${pa(WING, '#eef2f5')}${pa('M35 59C28 63 24 68 22 72C31 76 41 75 48 72C42 70 38 65 35 59Z', '#2c3036')}<path d="M50 58C46 62 42 65 37 67M54 63C51 66 47 69 43 70" stroke="#5d646c" stroke-width="2.2" stroke-linecap="round" fill="none"/>${pa('M98 38C105 39 106 45 102 50C100 47 97 45 94 45Z', '#e9b9a0')}`, beakD: 'M77 33L99 37C105 39 104 46 101 48L78 47Z', beak: '#f3b9ab' }),
        model: ({ bird, hex, paint, WHITE, ss, near }) => {
          const dark = hex('#2b2f34');
          return bird({
            balls: [[-0.04, -0.12, 0, 0.7, 0.45, 0.45], [0.46, 0.62, 0, 0.29, 0.255, 0.25], [0.36, 0.24, 0, 0.26, 0.36, 0.24], [-0.58, -0.1, 0, 0.36, 0.23, 0.24]], neck: [0.34, 0.16, 0], fur: [0.07, 0.045], zoom: 0.84, view: [-0.06, 0.08],
            beak: { len: 0.56, r: 0.11, hook: 0.1, sharp: 0.32, wide: 0.7, c: (t) => (t > 0.88 ? hex('#e6b795') : hex('#efaea2')) }, eye: { a: 56, e: 10, r: 0.041 }, lid: hex('#f0dcd6'), stand: { on: 'rock', y: -0.92, z: 0.18, hip: [-0.02, -0.5], r: 0.036, toe: 1.55, c: hex('#b9a4ac') },
            wing: { root: [0.14, 0.0], tip: [-1.28, -0.02], spread: 0.42, flight: [dark, hex('#383d43')], edge: hex('#565c63'), inner: hex('#d9dee2'), innerEdge: WHITE, covert: [WHITE, hex('#f0f3f5')], covertEdge: hex('#8b939b') }, tail: { root: [-0.78, -0.08], dir: [-1, -0.05], len: 0.36, width: 0.085, c: () => [WHITE, hex('#e4e9ed')] },
            color: (c) => paint(WHITE, [hex('#dfe5e9'), ss(0, -0.8, c.by) * 0.5], [hex('#f3beb2'), ss(-0.05, 0.15, c.t) * near((c.a - 122) / 14, (c.e + 8) / 16, 1) * 0.75], [hex('#c9ced3'), c.B * ss(0.05, -0.2, c.x) * ss(0.55, 0.85, Math.sin(c.x * 46 + Math.sin(c.z * 20) * 2)) * 0.7]),
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['グワァ', [[0.28, 0, [0.5, 0.7, 0.45], raw({ am: 26 })]]], ['カタカタ', rep(5, [0.026, 0.05, [1.1, 0.7], raw()])]],
          song: [['カタカタ ヒュウゥー', [...rep(7, [0.026, 0.05, [1.1, 0.7], raw()]), [0.8, 0, [0.6, 1.2, 1.5, 1.1], reed({ v: 0.5 })]]]] }),
      },
      alkyone: {
        name: 'アルキュオネ', r: 4,
        note: 'ギリシャ神話の、カワセミのすがたの鳥。冬の海にうかぶ巣でたまごをだくあいだ、風も波もしずまるという。',
        zones: ['iwaba', 'berg'], at: [660, 330, 16],
        chick: ['#8fd0e4', '#fdf0d2'], flap: ['#1c6fae'],
        art: ({ song, pa, el }) => '<circle cx="50" cy="52" r="50" fill="#a8ecf2" fill-opacity=".24"/>' + song({ back: '#2f8fc8', belly: '#f8dca6', wing: '#1c6fae', bar: '#bff4f4', tail: 'none', leg: '#e8b04a',
          under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 64C14 66 6 80 -6 78S-20 88 -30 86" stroke="#1c6fae"/><path d="M30 69C18 74 12 88 0 88S-12 98 -22 98" stroke="#7fdce6"/><path d="M30 60C16 58 6 68 -6 64S-20 72 -30 68" stroke="#d8f4f2"/></g>',
          inside: el(80, 52, 12, 7, '#fff') + pa('M38 44C42 46 48 50 54 56L46 60C40 54 37 50 36 47Z', '#fff') + '<path d="M50 72q5 5 10 0t10 0t12 0M48 81q5 5 10 0t10 0t10 0" stroke="#e9b765" stroke-width="2.4" fill="none"/>' + [[48, 28], [56, 21], [64, 24], [54, 34], [70, 19], [44, 38]].map(([x, y]) => el(x, y, 1.9, 1.9, '#e6fbfa')).join(''), beakD: 'M78 34L108 42L78 46Z', beak: '#e6ac3c' }),
        model({ hex, build, V, song, ss, paint, box, near, WHITE }) {
          const blue = hex('#1f7dbd'), deep = hex('#154f8f'), foam = hex('#c9f2f2'), aqua = hex('#5fd0de'), gold = hex('#e8b04a');
          return song({
            balls: [[0, -0.1, 0, 0.44, 0.45, 0.41], [0.26, 0.42, 0, 0.42, 0.35, 0.35], [-0.32, -0.24, 0, 0.32, 0.25, 0.23]], fur: [0.07, 0.04], zoom: 0.94, view: [0.12, -0.04],
            beak: { len: 0.6, r: 0.07, sharp: 0.72, c: hex('#dfa233'), e: -8 }, eye: { a: 50, e: 6, r: 0.055 }, stand: { z: 0.12, r: 0.024, hip: [0.02, -0.5], c: gold }, lid: hex('#8fd4e4'),
            wing: { root: [0.1, 0.0], tip: [-0.74, -0.42], spread: 0.42, flight: [deep, hex('#1a62a4')], edge: aqua, covert: [blue, hex('#1a6cae')], covertEdge: aqua, bar: 2, barColor: foam }, tail: { root: [-0.45, -0.32], dir: [-1, -0.4], len: 0.5, n: 5, c: () => [deep, aqua] },
            extra(m) { for (let i = 0; i < 7; i++) { const k = i / 3 - 1, L = 1.3 - 0.3 * Math.abs(k); m.feather((t) => ({ p: [-0.44 - L * t, -0.3 - 0.34 * t + 0.1 * Math.sin(t * 6.5 + k), k * (0.04 + 0.3 * t)], n: V.norm([-0.2, 1, k * 0.3]) }), 0.05, [blue, aqua, foam][i % 3], { c: foam, from: 0.6, both: true }, -1, { c: WHITE, from: 0.9 }); } }, // 波のような長い尾
            color: (c) => {
              const spark = ss(0.55, 0.8, Math.sin(c.a * 0.36 + c.e * 0.1) * Math.sin(c.e * 0.36)), wave = ss(0.5, 0.9, Math.sin(c.y * 30 + 1.4 * Math.sin(c.z * 16)));
              return paint(hex('#f8dcaa'), [gold, wave * 0.45], [blue, c.B], [aqua, c.B * ss(0.17, 0.09, c.z) * ss(0.12, 0, c.x)], [blue, c.H], [foam, c.H * ss(12, 20, c.e) * spark], [aqua, c.H * box(c.a, 6, 98, 6) * box(c.e, -9, 14, 4) * 0.9], [WHITE, ss(-0.05, 0.12, c.t) * near((c.a - 118) / 19, (c.e + 4) / 13, 1)], [WHITE, ss(-0.15, 0.1, c.t) * ss(-20, -30, c.e) * ss(80, 60, c.a)]);
            },
          });
        },
        voice: ({ soft }) => ({ call: [['ヒュー', [[0.32, 0, [2.4, 3, 2.7], soft()]]], ['チリ', [[0.14, 0, [4.6, 5.2], soft({ fm: [18, 0.3] })]]]],
          song: [['ヒュー リリリー…', [[0.5, 0.06, [2, 2.8, 2.5], soft()], [0.4, 0.06, [3.6, 3.9], soft({ fm: [12, 0.3] })], [0.8, 0, [3, 2.4, 1.8], soft({ fm: [5, 0.04] })]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
