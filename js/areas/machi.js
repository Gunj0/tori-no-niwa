/* まち：この場所のたまご・景色・曲・鳥。項目の意味は README にある */
(function (root) {
  'use strict';
  const area = {
    name: 'まち', base: 1000,
    eggs: [
      { id: 'machi', name: 'まちかどのたまご', cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#d9cfc4', spot: '#c9654a' },
      { id: 'asahi', name: 'あさひのたまご', legend: true, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f3a03c', spot: '#2b2833' },
    ],
    feeder: { at: [56, 88], roof: ['#5b5f78', '#8c90ad'], food: ({ bread }) => bread },
    ground: ['plazaB', 'plazaF'], water: [],
    zones: ({ between }) => {
      const sag = (x) => { const t = (x - 40) / 570; return 72 * t * (1 - t); };
      return {
        wire: (r) => { const x = between(r, 90, 560); return [x, 197 + sag(x)]; },
        wireLow: (r) => { const x = between(r, 90, 560); return [x, 331 + sag(x)]; },
        roof: (r) => [between(r, 655, 750), 298],
        plazaB: (r) => [between(r, 80, 560), between(r, 490, 506)],
        plazaF: (r) => [between(r, 80, 480), between(r, 560, 588)],
      };
    },
    /* ビルと電線、パン屋さん。夜は窓に明かりがつく */
    scene: ({ wrap, cloud, leaf, bread, tuft }) => {
      const lit = (list) => `<g fill="#fff" fill-opacity=".28">${list.map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="16"/>`).join('')}</g><g class="lit">${list.filter((q, i) => i % 3).map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="16"/>`).join('')}</g>`;
      const rows = (x, y, nx, ny) => Array.from({ length: nx * ny }, (_, i) => [x + (i % nx) * 26, y + Math.floor(i / nx) * 32]);
      const pole = (x) => `<path class="pole" d="M${x - 7} 480L${x - 5} 140H${x + 5}L${x + 7} 480Z"/><path class="pole" d="M${x - 34} 190H${x + 34}V199H${x - 34}ZM${x - 26} 324H${x + 26}V332H${x - 26}Z"/><path d="M${x - 26} 180v10M${x + 26} 180v10M${x - 18} 314v10M${x + 18} 314v10" stroke="#e9eef0" stroke-width="7" stroke-linecap="round"/>`;
      return wrap(`${cloud(90, 60)}${cloud(380, 100, 0.8)}<path class="bld1" d="M0 470V300H50V250H110V320H140V210H176V196H196V210H230V330H262V270H330V340H356V228H430V310H470V260H540V330H570V200H650V290H690V240H760V310H800V470Z"/>
    <path class="bld2" d="M0 470V370H76V336H150V400H200V360H290V410H330V344H420V396H470V366H560V470Z"/>${lit([...rows(150, 226, 3, 3), ...rows(368, 244, 2, 3), ...rows(582, 218, 2, 2), ...rows(18, 384, 2, 2), ...rows(90, 352, 2, 3), ...rows(212, 376, 3, 2), ...rows(342, 360, 3, 3), ...rows(482, 382, 3, 2)])}
    <path class="ground" d="M0 452H800V500H0Z"/>${[[10, 456, 26], [50, 462, 20], [130, 460, 24], [172, 464, 18], [250, 462, 20], [300, 458, 26], [345, 464, 18], [430, 460, 22], [470, 464, 18], [540, 460, 24], [580, 464, 18]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l2' : 'l1')).join('')}
    <path class="wall" d="M624 306H800V486H624Z"/><path class="wood2" d="M616 298H800V310H616Z"/><path class="wood1" d="M616 294H800V302H616Z"/><rect x="642" y="392" width="86" height="58" class="frame-fill"/><rect x="642" y="392" width="86" height="58" class="lit"/>${bread(664, 438, 1.5)}${bread(688, 438, 1.5)}${bread(710, 438, 1.5)}<path class="wood1" d="M636 446H734V454H636ZM748 390H800V486H748Z"/><path d="M756 400H800V440H756Z" class="frame-fill" fill-opacity=".7"/>
    <path class="cloth" d="M616 344H800V372${Array.from({ length: 8 }, (_, i) => `a11.5 11 0 0 1 -23 0`).join('')}Z"/><path d="${[0, 2, 4, 6].map((i) => `M${639 + i * 23} 344h23v28a11.5 11 0 0 1 -23 0Z`).join('')}" fill="#fff" fill-opacity=".75"/><circle cx="708" cy="325" r="16" class="wood2"/>${bread(708, 326, 1.3)}
    ${pole(40)}${pole(610)}<path d="M-20 208Q10 206 40 197Q325 233 610 197Q700 226 820 214M-20 340Q10 338 40 331Q325 367 610 331" class="wire"/><circle class="glow" cx="66" cy="262" r="46"/><path d="M44 246Q62 242 70 252" class="wire" style="stroke-width:5"/><path d="M58 252H80L76 266H62Z" fill="#ffe9a3"/>
    <path class="rock2" d="M0 480H800V492H0Z"/><path class="pave" d="M0 486H800V600H0Z"/><path class="crack" d="M0 520H800M0 560H800M90 486L60 520M230 486L215 520M370 486L368 520M510 486L520 520M650 486L676 520M140 520L112 560M300 520L292 560M460 520L466 560M620 520L640 560M40 560L4 600M200 560L182 600M380 560L380 600M560 560L576 600M730 560L762 600"/>
    <g><path class="wood1" d="M150 436H290V446H150ZM150 451H290V461H150ZM142 470H298V480H142Z"/><path d="M160 436V496M280 436V496" stroke="#4e5a60" stroke-width="6"/></g>${tuft(20, 498)}${tuft(330, 494)}${tuft(590, 496)}`);
    },
    track: { bpm: 104, grid: 8, key: 62, lead: 'pluck',
      A: ['16251625', '5.6.5.3. 8---6-5- 6.9.8.6. 7---5--- 5.6.5.3. a---9-8- 6.8.9.8. 7-----5-'],
      A2: ['16254511', '5.6.5.3. 8---6-5- 6.9.8.6. 7---5--- 6.8.b.a. 9.7.5.7. 8---5-6- 8-------'],
      B: ['44332255', 'b---a-9- 8---6--- a---9-8- 7---5--- 6.9.6.9. b---a-9- 7.9.7.5. 6-7-----'] },
    yard: {
      items: {
        mcFunsui: { name: '小さな噴水', note: 'ひろばのまんなかの水音', at: [345, 522, 16], art: ({ P }) => { const [, b] = P.bowl('#c4bfb6', '#a19b91'); return ['0 -40 112 92', b + P.line('M56 14V-26M56 -26Q40 -34 32 4M56 -26Q72 -34 80 4M56 -22Q50 -30 46 6M56 -22Q62 -30 66 6', '#bfe6f5', 4)]; } },
        mcMizu: { name: '雨あがりの水たまり', note: '空がさかさにうつっている', at: [360, 598, 16], art: ({ P }) => P.puddle('#8f867e', '#7fb4cf', '#a9dcf0') },
        mcSakura: { name: 'さくらの木', note: '春の色の、ひろばの主役', at: [545, 527, 20], art: ({ P }) => P.tree('#f3b3c6', '#fbd3de', (x, y) => P.petals(x, y, 5, '#fff', '#ef8fae')) },
        mcPan: { name: 'パンのかご', note: 'きのうの売れのこり', at: [215, 598, 13], art: ({ P }) => ['0 0 104 66', [[30, 22], [54, 16], [76, 24]].map(([x, y]) => P.el(x, y, 19, 13, '#c98a45') + P.el(x, y - 3, 14, 8, '#e3ad66') + P.line(`M${x - 7} ${y - 6}l5 7M${x + 2} ${y - 7}l5 7`, '#a96c2f', 2.4)).join('') + P.pa('M6 30H98L88 66H16Z', '#a9793f') + P.line('M10 40H94M13 52H91M30 32V64M52 32V64M74 32V64', '#7f5829', 3)] },
        mcTokei: { name: '時計の柱', note: '町でいちばん見はらしがいい', at: [100, 522, 7], art: ({ P }) => P.post('#5f6d74', '#4a565c', P.el(20, 30, 19, 19, '#3f4a50') + P.el(20, 30, 15, 15, '#fff8e3') + P.line('M20 30V20M20 30L27 34', '#3f4a50', 2.8)) },
        mcKadan: { name: '花だん', note: '種をのこした花もある', at: [110, 600, 15], art: ({ P }) => P.flowers('#4f8f4a', (x, y) => P.petals(x, y, 6, ['#f2a03d', '#e8607a', '#f7d24a'][Math.round(x) % 3], '#8a5a2b')) },
      },
      scenes: {
        mcGyozui: { name: 'からすの行水？', items: ['mcFunsui'], time: ['asa'], hint: '朝の水音のなか。きれい好きの、黒い大きな鳥。', text: '短いおふろを「からすの行水」という。でもハシブトガラスは、ほんとうは水あびが大好き。', cast: { karasu: [[345, 500, 'splash'], [345, 500, 'splash', 1], [345, 500, 'wing']] }, fx: [['drop', 345, 450]] },
        mcKubi: { name: '首ふり行進', items: ['mcPan'], time: ['hiru'], hint: '昼、パンのにおいにつられて、首をふりふり歩いてくる。', text: 'ドバトは、歩くたびに首をふる。頭を止めているあいだに、まわりをはっきり見ている。', cast: { dobato: [[140, 592, 'peck'], [290, 592, 'peck', 1], [160, 592, 'peck']], mukudori: [[295, 592, 'peer', 1], [135, 592, 'peck'], [300, 592, 'peck', 1]] }, fx: [] },
        mcMitsu: { name: '花のみつ顔', items: ['mcSakura'], time: ['asa'], hint: '朝、さくらのあいだから、ぼさぼさ頭の鳥。くちばしが黄色い？', text: 'ヒヨドリは、花のみつが大好物。夢中でなめるうちに、顔じゅうが花粉だらけ。', cast: { hiyodori: [[500, 440, 'peck'], [585, 440, 'peck', 1], [510, 440, 'peer']] }, fx: [['petal', 545, 420]] },
        mcTane: { name: '花だんの種やさん', items: ['mcKadan'], time: ['asa'], hint: '朝、かれた花の上で、黄色い翼がちらちら。', text: 'カワラヒワは、太いくちばしで種をわって食べる。「キリリ、コロロ」と、鈴のような声。', cast: { kawarahiwa: [[80, 548, 'peck'], [145, 548, 'peck', 1], [110, 548, 'sing']] }, fx: [] },
        mcRival: { name: '水たまりのライバル', items: ['mcMizu'], time: ['hiru'], hint: '昼、水たまりをのぞきこんで、だいだい色の小鳥がおこっている。', text: 'ジョウビタキは、うつった自分をライバルとまちがえて向かっていく。相手も、おなじだけがんばる。', cast: { jobitaki: [[305, 592, 'peck'], [415, 592, 'peck', 1], [310, 592, 'wing']] }, fx: [['drop', 360, 575]] },
        mcShugo: { name: '日ぐれの集合', items: ['mcSakura'], time: ['yu'], hint: '夕方、さくらの木がにぎやかになる。みんな、きょうの話をしているらしい。', text: 'ムクドリは、夕方になると集まってねむる。ヒヨドリも、つられておしゃべり。', cast: { mukudori: [[500, 440, 'sing'], [500, 440, 'peer']], hiyodori: [[590, 440, 'peer', 1], [590, 440, 'sing', 1]] }, fx: [['petal', 545, 420], ['note', 545, 340]] },
        mcHana: { name: '花ちぎりの緑', items: ['mcSakura'], time: ['hiru'], hint: '昼、さくらの花が、まるごとぽとり。犯人は、長い尾の緑の鳥。', text: 'ワカケホンセイインコは、花を根もとからちぎってみつをなめる。もとは飼い鳥で、いまは町の住人。', cast: { wakake: [[585, 440, 'peck', 1], [505, 440, 'peck'], [585, 440, 'peer', 1]] }, fx: [['petal', 545, 440]] },
        mcMeganeme: { name: '時計の番人', items: ['mcTokei'], time: ['yoru'], hint: '夜、時計の上に、まるい金色の目がふたつ。', text: 'アオバズクが「ホッホッ、ホッホッ」と鳴く。あかりに集まる虫を、待っている。', cast: { aobazuku: [[100, 352, 'sing'], [100, 352, 'peer'], [100, 352, 'sing']] }, fx: [['star', 130, 260]] },
        mcTomaru: { name: '空中で、とまる', items: ['mcTokei'], time: ['hiru'], hint: '昼、時計の上の空。なにもないところで、ぴたっと止まっている鳥。', text: 'チョウゲンボウは、風に向かって羽ばたいて、空中で止まる。そうして地面のえものをさがす。', cast: { chogenbo: [[100, 352, 'peer'], [180, 240, 'wing'], [180, 240, 'wing'], [100, 352, 'peer']] }, fx: [] },
        mcGake: { name: '町のがけ', items: ['mcTokei'], time: ['asa'], hint: '朝、町でいちばん見はらしのいい柱に、世界一はやい鳥。', text: 'ハヤブサは、もともと海べのがけにすむ鳥。高いビルや塔を、がけのかわりにすることもある。', cast: { hayabusa: [[110, 352, 'peer'], [110, 352, 'wing'], [110, 352, 'peer']] }, fx: [] },
        mcYuhan: { name: 'ひろばの夕ごはん', items: ['mcFunsui', 'mcPan'], time: ['yu'], hint: '夕方、水音と、パンのかご。ひろばの2羽が、のこりものを分けあう。', text: 'ドバトとカワラヒワの夕ごはん。水音のそばは、いつもより話がはずむ。', cast: { dobato: [[290, 592, 'peck', 1], [345, 500, 'splash']], kawarahiwa: [[145, 592, 'peck'], [145, 592, 'peck']] }, fx: [['drop', 345, 450]] },
        mcMichi: { name: '道しるべの朝', items: ['mcTokei', 'mcMizu', 'mcSakura'], time: ['asa'], hint: '時計と、水たまりと、さくら。朝の町でまよったら、三本の足あとをたどって。', text: 'やたがらすが、行き先を教えるように立っている。ハシブトガラスは、足の数をかぞえなおした。', cast: { yatagarasu: [[220, 592, 'glow'], [220, 592, 'glow']], karasu: [[430, 592, 'peer', 1], [430, 592, 'peer', 1]] }, fx: [['star', 220, 450]] },
      },
    },
    birds: {
      karasu: {
        name: 'ハシブトガラス', r: 0,
        note: '「カァカァ」とすんだ声で鳴く、町のカラス。くちばしが太く、おでこが出ている。人の顔も見分ける。',
        zones: ['wire', 'roof', 'plazaF', 'plazaB'], at: [240, 208, 16],
        chick: ['#3d4049', '#6b6f7b'], flap: ['#181a21'],
        art: ({ song }) => song({ back: '#262932', belly: '#2e323d', wing: '#181a21', bar: '#3b4a7a', tail: 'mid', leg: '#1d1f24',
          inside: '<path d="M46 36C52 26 62 22 72 24" stroke="#46527c" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>', beakD: 'M76 30C88 29 97 36 98 47C91 43 85 47 77 48Z', beak: '#15161a',
          over: '<path d="M80 41C86 40 91 41 96 44" stroke="#4a4e59" stroke-width="1.4" fill="none"/><path d="M58 18.5C70 13 83 20 82 33L74 31Z" fill="#262932"/><circle cx="69" cy="37" r="5" fill="#747b8d"/>' }),
        model({ hex, bird, paint, box, ss }, { more = {} } = {}) {
          const black = hex('#17181e'), blue = hex('#2c3a66'), violet = hex('#3a2f55');
          return bird({
            balls: [[0, -0.08, 0, 0.6, 0.43, 0.42], [0.42, 0.42, 0, 0.3, 0.28, 0.27], [0.3, 0.16, 0, 0.27, 0.28, 0.28], [-0.5, -0.16, 0, 0.38, 0.22, 0.22], [0.52, 0.55, 0, 0.17, 0.16, 0.19]], fur: [0.07, 0.045], zoom: 0.94, view: [0.06, 0.06],
            beak: { len: 0.38, r: 0.098, hook: 0.05, curve: 0.05, sharp: 0.5, wide: 0.72, up: 0.02, c: hex('#1b1c20') }, eye: { a: 54, e: 8, r: 0.046, iris: hex('#5a4030') }, lid: hex('#3c3e47'), stand: { c: hex('#1f2024'), r: 0.03, toe: 1.3 },
            wing: { root: [0.12, 0], tip: [-1.02, -0.22], spread: 0.42, flight: [hex('#15161c'), hex('#1b1d26')], edge: hex('#2a3048'), covert: hex('#191b23'), covertEdge: hex('#2b3350') }, tail: { root: [-0.62, -0.16], dir: [-1, -0.2], len: 0.68, width: 0.08, c: () => [hex('#15161c'), hex('#2b3352')] },
            color: (c) => paint(black, [blue, c.B * 0.2], [violet, 0.25 * box(c.t, -0.2, 0.3, 0.15)], [blue, 0.15 * c.H * ss(10, 40, c.e)]),
            ...more,
          });
        },
        voice: ({ raw, rep, reed }) => ({ call: [['カァ', [[0.24, 0, [1.05, 1.3, 1], raw({ am: 44 })]]], ['アッ', [[0.1, 0, [1.2, 1], raw({ am: 40 })]]], ['コロロ', rep(4, [0.035, 0.03, [0.9, 0.7], reed()])]],
          song: [['カァー カァー', rep(2, [0.4, 0.16, [1.05, 1.32, 1.2, 0.95], raw({ am: 42 })])], ['カァ カァ カァ', rep(3, [0.22, 0.13, [1.1, 1.34, 1], raw({ am: 46 })])]] }),
      },
      dobato: {
        name: 'ドバト', r: 0,
        note: '駅や公園でおなじみ。手紙を運んだ伝書鳩と同じ、カワラバトのなかま。',
        zones: ['plazaB', 'plazaF', 'wire'], at: [440, 500, 13],
        chick: ['#c9b36a', '#efe2b0'], flap: ['#bcc6d0'],
        art: ({ song, el, pa }) => song({ back: '#98a3b2', belly: '#aab4c0', wing: '#bcc6d0', tail: 'mid', tailC: '#5c6778', leg: '#cf5148',
          inside: el(62, 34, 23, 17, '#64728a') + pa('M34 48C50 56 68 54 84 48V60C68 68 48 66 32 60Z', '#3f8f78') + pa('M34 57C50 65 68 63 84 57V64C68 71 48 69 32 65Z', '#8a5f9c'), beakD: 'M79 38L91 43L79 46Z', beak: '#45484f',
          over: `${el(80.5, 38.5, 3.2, 2.4, '#f2f3f1')}<path d="M43 56L35 74M35 58L27 73" stroke="#3a4250" stroke-width="3.6" stroke-linecap="round"/><circle cx="69" cy="37" r="5.2" fill="#e8772e"/>` }),
        model({ hex, bird, box, paint, ss }) {
          const grey = hex('#8f9bab'), head = hex('#56657e'), green = hex('#2f7d66'), purple = hex('#7a4f8c'), bar = hex('#2e3542');
          return bird({
            balls: [[0, -0.08, 0, 0.62, 0.46, 0.44], [0.42, 0.5, 0, 0.25, 0.23, 0.23], [0.29, 0.2, 0, 0.27, 0.3, 0.27], [-0.52, -0.14, 0, 0.36, 0.22, 0.23]], neck: [0.27, 0.16, 0], fur: [0.055, 0.032], zoom: 0.96, view: [0.12, 0.08],
            beak: { len: 0.17, r: 0.042, hook: 0.02, c: (t) => (t < 0.32 ? hex('#eeece6') : hex('#44474e')) }, eye: { a: 60, e: 8, r: 0.044, iris: hex('#e0702a') }, lid: hex('#a3abb5'), stand: { on: 'rock', y: -0.84, c: hex('#c44a42'), r: 0.028, hip: [0, -0.44], rock: hex('#9a9a94') },
            wing: { root: [0.12, 0.0], tip: [-1.0, -0.14], spread: 0.44, flight: [hex('#66707f'), hex('#727d8d')], edge: hex('#a4aebb'), inner: hex('#b3bdc9'), innerEdge: hex('#c6ced8'), covert: hex('#b0bac6'), covertEdge: hex('#c4ccd6'), bar: 1, barColor: bar }, tail: { root: [-0.66, -0.14], dir: [-1, -0.14], len: 0.5, width: 0.085, c: () => [hex('#6b7687'), hex('#8b96a6')], tip: { c: bar, from: 0.78 } },
            color: (c) => { const n = box(c.t, -0.25, 0.42, 0.12), s = 0.5 + 0.5 * Math.sin(c.t * 9 + c.a * 0.03); return paint(grey, [hex('#a5b0bd'), ss(0, -0.7, c.by) * 0.5], [head, ss(0.2, 0.45, c.t)], [green, n * ss(0.05, 0.35, c.t) * 0.9], [purple, n * ss(0.25, -0.1, c.t) * (0.6 + 0.4 * s)]); },
          });
        },
        voice: ({ soft, rep }) => ({ call: [['クルッ', [[0.2, 0, [0.42, 0.52, 0.4], soft({ am: 26 })]]], ['クックッ', rep(2, [0.09, 0.07, [0.46, 0.4], soft()])]],
          song: [['グルッポー グルッポー', rep(2, [0.18, 0.02, [0.4, 0.46], soft({ am: 27 })], [0.34, 0.14, [0.52, 0.55, 0.4], soft()])], ['クゥー クルルル', [[0.3, 0.06, [0.4, 0.5, 0.42], soft()], [0.5, 0, [0.44, 0.52, 0.4], soft({ am: 24 })]]]] }),
      },
      mukudori: {
        name: 'ムクドリ', r: 0,
        note: 'オレンジ色のくちばしと足。夕方になると大きな群れで、街路樹に集まってねむる。',
        zones: ['plazaB', 'plazaF', 'wire', 'wireLow'], at: [200, 500, 13],
        chick: ['#a2968a', '#d3c9bc'], flap: ['#544a42'],
        art: ({ song, pa }) => song({ back: '#6f655b', belly: '#91877b', wing: '#544a42', bar: '#a79d90', tail: 'short', tailC: '#453d37', leg: '#ee9a35',
          inside: pa('M30 8H88V50C74 58 56 54 40 44Z', '#38332f') + '<path d="M62 47C68 50 76 49 82 45M64 52C70 54 76 53 80 51M74 31C78 30 81 31 83 33M72 43l8 -2" stroke="#f4f0e7" stroke-width="3.6" fill="none" stroke-linecap="round"/>', over: '<circle cx="69" cy="37" r="5" fill="#8a7d70"/>', beakD: 'M79 36L95 41L79 45Z', beak: '#f0922d' }),
        model({ hex, song, WHITE, ss, paint, near }) {
          const dark = hex('#2f2a27'), brown = hex('#655a4f');
          return song({
            beak: { len: 0.25, r: 0.05, sharp: 0.75, c: hex('#ee8f2b') }, eye: { iris: hex('#6b5a4c') }, stand: { c: hex('#e8952f'), r: 0.025 }, lid: hex('#6a5f55'),
            wing: { flight: [hex('#3b332d'), hex('#463d36')], edge: hex('#b7ab9c'), covert: hex('#574d44'), covertEdge: hex('#7b6f63') }, tail: { len: 0.5, c: () => [hex('#3b332d')], tip: { c: WHITE, from: 0.86 } },
            color: (c) => { const s = ss(0.1, 0.6, Math.sin(c.a * 0.5 + c.e * 0.22) * Math.cos(c.e * 0.36)); return paint(hex('#9a8f83'), [brown, c.B], [WHITE, ss(-0.4, -0.55, c.x) * ss(-0.05, -0.3, c.by) * 0.8], [dark, ss(-0.3, 0.1, c.t)], [WHITE, c.H * near((c.a - 72) / 34, (c.e + 12) / 17, 1) * (0.45 + 0.55 * s)], [WHITE, c.H * ss(26, 12, c.a) * ss(10, 24, c.e) * s]); },
          });
        },
        voice: ({ raw, rep }) => ({ call: [['ギャー', [[0.16, 0, [2.5, 2.1], raw({ am: 75 })]]], ['キュル', [[0.06, 0.02, [2.8, 3.5]], [0.08, 0, [3.2, 2.5], raw({ am: 60 })]]]],
          song: [['キュルキュル リャーリャー', [...rep(3, [0.06, 0.02, [2.8, 3.6]], [0.07, 0.03, [3.3, 2.6], raw({ am: 60 })]), ...rep(2, [0.18, 0.06, [2.6, 2.2], raw({ am: 70 })])]]] }),
      },
      hiyodori: {
        name: 'ヒヨドリ', r: 0,
        note: '「ヒーヨ、ヒーヨ」とよく通る声。花のみつやくだものなど、あまいものに目がない。',
        zones: ['wire', 'wireLow', 'roof'], at: [180, 210, 13.5],
        chick: ['#a49c94', '#d8d2ca'], flap: ['#6c7379'],
        art: ({ song, el }) => song({ back: '#8b949c', belly: '#adb3b6', wing: '#6c7379', bar: '#9aa1a7', tail: 'long', tailC: '#636a70', leg: '#4b4340',
          under: '<path d="M50 26C46 22 43 22 40 23M54 22C50 17 46 16 43 17M60 20C56 15 53 14 50 14" stroke="#8b949c" stroke-width="4" fill="none" stroke-linecap="round"/>',
          inside: '<path d="M52 24l8 6M60 20l7 6M46 32l8 5M68 20l5 5M56 62l5 4M66 60l5 4M60 72l5 4M70 72l5 4" stroke="#d5dadc" stroke-width="2.4" stroke-linecap="round"/>' + el(59, 46, 8, 5.4, '#a2583a'), beakD: 'M79 37L95 42L79 45Z', beak: '#2f3133' }),
        model({ hex, song, V, ss, paint, near }) {
          const grey = hex('#848d95'), pale = hex('#cdd3d6');
          return song({
            balls: [[0, -0.06, 0, 0.54, 0.41, 0.4], [0.36, 0.41, 0, 0.31, 0.29, 0.29], [-0.47, -0.16, 0, 0.37, 0.2, 0.2]], zoom: 1, view: [0.24, 0.06],
            beak: { len: 0.25, r: 0.042, sharp: 0.75, curve: 0.02, c: hex('#26282a') }, stand: { c: hex('#4a403c') }, lid: hex('#9aa2a8'),
            wing: { flight: [hex('#555c62'), hex('#5f666c')], edge: hex('#8f979d'), covert: hex('#727a81'), covertEdge: hex('#929aa0') }, tail: { len: 0.95, width: 0.066, c: () => [hex('#5a6167'), hex('#7b838a')] },
            extra(m, { hc }) { for (let i = 0; i < 14; i++) { const k = (i % 7) / 3 - 1, r = i > 6 ? 1 : 0; m.feather((t) => ({ p: V.add(hc, [-0.08 - 0.09 * r - 0.24 * t, 0.24 - 0.05 * r - 0.05 * k * k + 0.09 * t - 0.05 * t * t, k * (0.13 + 0.05 * t)]), n: V.norm([-0.3, 1, k]) }), 0.03, grey, { c: pale, from: 0.5, both: true }, 1); } },
            color: (c) => { const s = ss(0.3, 0.8, Math.sin(c.z * 32 + Math.sin(c.y * 9)) * Math.sin(c.y * 24 + c.x * 14)); return paint(hex('#a7aeb2'), [pale, s * 0.75 * (1 - c.B)], [grey, c.B], [grey, c.H], [pale, c.H * s * 0.6 * ss(0, 20, c.e)], [hex('#96512f'), ss(0.1, 0.4, c.t) * near((c.a - 92) / 28, (c.e + 14) / 17, 1)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['ヒーヨ', [[0.16, 0.01, [3.2, 3.6], reed({ v: 0.8 })], [0.2, 0, [3.5, 2.5], reed({ v: 0.8 })]]], ['ピィッ', [[0.13, 0, [3.4, 4, 3.3], reed({ am: 60 })]]]],
          song: [['ヒーヨ ヒーヨ ピィーッ', [...rep(2, [0.15, 0.01, [3.2, 3.6], reed({ v: 0.8 })], [0.18, 0.08, [3.5, 2.5], reed({ v: 0.8 })]), [0.36, 0, [3.3, 4, 3.5], reed({ am: 55 })]]]] }),
      },
      jobitaki: {
        name: 'ジョウビタキ', r: 1,
        note: '秋に北の国から渡ってくる。「ヒッヒッ、カッカッ」の声が、火打ち石の音に似ている。',
        zones: ['wireLow', 'plazaB', 'roof'], at: [300, 349, 12],
        chick: ['#a58a70', '#ecd2b4'], flap: ['#332f30'],
        art: ({ song, el, pa }) => song({ back: '#4a4a50', belly: '#e67d2e', wing: '#332f30', tail: 'mid', tailC: '#d9682a', leg: '#2f2d2d',
          inside: el(72, 66, 24, 24, '#e67d2e') + pa('M30 42C46 46 58 38 84 32V8H30Z', '#cdd2d5') + pa('M56 40C62 32 74 30 87 32V52C78 58 64 56 57 50Z', '#1f1f22'), over: `${el(41, 65, 6, 3.8, '#fff', -32)}<circle cx="69" cy="37" r="4.8" fill="#55504e"/>`, beakD: 'M80 37L91 41L80 44Z', beak: '#1f1f22' }),
        model({ hex, song, K, paint, ss }) {
          const orange = hex('#dd7429'), silver = hex('#c3c8cc'), slate = hex('#57585d');
          return song({
            beak: { len: 0.14, r: 0.036, c: K }, stand: { c: hex('#26262a') }, lid: hex('#3a3a3e'),
            wing: { flight: [hex('#2b2829'), hex('#343032')], edge: hex('#5a5354'), inner: hex('#f4f1ea'), innerEdge: hex('#3a3536'), covert: hex('#2e2b2c'), covertEdge: hex('#4a4546') }, tail: { len: 0.66, c: (a) => (a < 0.2 ? [hex('#3a302c')] : [orange, hex('#ec9a55')]) },
            color: (c) => paint(orange, [slate, c.B * ss(-0.36, -0.2, c.x)], [silver, ss(-0.2, 0.15, c.t) * ss(6, 18, c.e + 26 * ss(70, 130, c.a))], [K, ss(-0.05, 0.2, c.t) * ss(112, 92, c.a) * ss(20, 10, c.e)]),
          });
        },
        voice: ({ rep, raw }) => ({ call: [['ヒッ', [[0.08, 0, [5.6, 6.1]]]], ['カッカッ', rep(2, [0.03, 0.09, [2.2, 1.6], raw()])]],
          song: [['ヒッヒッ カッカッ', [...rep(2, [0.08, 0.16, [5.6, 6.1]]), ...rep(3, [0.03, 0.09, [2.2, 1.6], raw()])]]] }),
      },
      kawarahiwa: {
        name: 'カワラヒワ', r: 1,
        note: '「キリリコロロ、ビーン」と鳴く。翼の黄色いもようが目じるしで、ヒマワリの種が好き。',
        zones: ['wire', 'wireLow', 'plazaF'], at: [420, 349, 11.5],
        chick: ['#b0a272', '#e6dcae'], flap: ['#40392b'],
        art: ({ song, el, pa }) => song({ back: '#8d7d4b', belly: '#b3a45f', wing: '#40392b', bar: '#f5cf34', tail: 'fork', tailC: '#3a3427', leg: '#cf9888',
          inside: el(62, 30, 24, 16, '#7f8b5d') + pa('M66 34C74 32 82 33 86 36V46C78 48 70 46 66 42Z', '#66733f') + el(46, 88, 14, 7, '#f0d86a'), over: pa('M28 63L18 66L20 73L31 71Z', '#f5cf34'), beakD: 'M78 33L92 41L78 47Z', beak: '#ecc3ad' }),
        model({ hex, song, paint, ss, box }) {
          const olive = hex('#75814f'), brown = hex('#80704a'), yellow = hex('#f2c92f');
          return song({
            beak: { len: 0.16, r: 0.075, sharp: 0.85, c: hex('#e3b8a2') }, stand: { c: hex('#c58c7c') }, lid: hex('#a3a87c'),
            wing: { flight: [hex('#2c2820'), hex('#38332a')], edge: yellow, covert: hex('#6b5d3f'), covertEdge: hex('#8f8058'), bar: 1, barColor: yellow, inner: hex('#4d4534'), innerEdge: hex('#b8ab88') }, tail: { len: 0.56, fork: 0.2, c: () => [hex('#2c2820'), yellow] },
            color: (c) => paint(hex('#a8985e'), [brown, c.B], [hex('#ece3b4'), ss(-0.35, -0.55, c.x) * ss(-0.1, -0.4, c.by)], [olive, ss(-0.3, 0.1, c.t)], [hex('#8d8f76'), c.H * ss(80, 120, c.a) * 0.7], [hex('#566234'), c.H * ss(48, 30, c.a) * box(c.e, -26, 14, 7)]),
          });
        },
        voice: ({ rep, raw }) => ({ call: [['キリリ', [[0.2, 0, [4.4, 4.1], { fm: [24, 0.45] }]]], ['キリッ', rep(2, [0.05, 0.03, [4.6, 3.9]])]],
          song: [['キリリコロロ ビーン', [[0.24, 0.02, [4.5, 4.1], { fm: [24, 0.45] }], [0.24, 0.08, [3.4, 3], { fm: [20, 0.35] }], [0.42, 0, [4.4, 3.4], raw({ am: 85 })]]]] }),
      },
      wakake: {
        name: 'ワカケホンセイインコ', r: 2,
        note: 'もとはインドやスリランカの鳥。飼われていたものがにげて、東京などの町で群れてくらす。',
        zones: ['wire', 'wireLow'], at: [320, 215, 15],
        chick: ['#a6d47e', '#d8efb4'], flap: ['#48993a'],
        art: ({ song, INK, el }) => song({ back: '#62b63d', belly: '#93d35f', wing: '#48993a', tail: 'long', tailC: '#4aa58a', leg: '#8d8f8a',
          under: '<path d="M32 68C14 76 -2 86 -14 98" stroke="#3f97a8" stroke-width="6" stroke-linecap="round" fill="none"/>',
          inside: `<path d="M40 38C48 52 64 58 86 50" stroke="#ee7f95" stroke-width="4" fill="none"/><path d="M50 46C60 54 72 55 86 47" stroke="${INK}" stroke-width="3.6" fill="none"/>${el(56, 24, 14, 8, '#7fc48f')}`, over: '<circle cx="69" cy="37" r="5.2" fill="#f7e9d8"/>', beakD: 'M79 31C89 30 95 39 90 52C86 46 83 47 79 47Q74 39 79 31Z', beak: '#d8382f' }),
        model({ hex, parrot, paint, ss, K, box }) {
          const green = hex('#55a836'), pink = hex('#e97f93');
          return parrot({
            beak: { len: 0.13, r: 0.115, hook: 0.13, c: hex('#d0332c') }, eye: { r: 0.048, iris: hex('#e9dfc4'), ring: hex('#eeb9a0') }, stand: { c: hex('#8b8d88') }, lid: hex('#8fcf72'), zoom: 0.8, view: [-0.02, -0.12],
            wing: { flight: [hex('#3c7f34'), hex('#458c3a')], edge: hex('#7cc45a'), covert: hex('#4f9f36'), covertEdge: hex('#79c052') }, tail: { len: 1.05, width: 0.066, n: 5, spread: 0.012, c: (a) => (a < 0.3 ? [hex('#3f93a0'), hex('#58a9a0')] : [hex('#5aa83e')]) },
            color: (c) => paint(hex('#86c955'), [green, c.B], [green, c.H], [hex('#7fc4a4'), c.H * ss(80, 120, c.a) * ss(-10, 20, c.e) * 0.6], [K, box(c.t, 0.2, 0.32, 0.04) * ss(118, 96, c.a)], [pink, box(c.t, 0.17, 0.31, 0.04) * ss(92, 112, c.a)], [K, ss(0.3, 0.42, c.t) * ss(56, 38, c.a) * ss(-26, -36, c.e)]),
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['キャッ', [[0.12, 0, [2.6, 3.4, 2.6], raw({ am: 70 })]]], ['キュイッ', [[0.14, 0, [2.3, 3.5, 3], reed({ am: 45 })]]]],
          song: [['キャーキャッキャッ', [[0.26, 0.06, [2.6, 3.5, 2.8], raw({ am: 65 })], ...rep(3, [0.1, 0.06, [2.8, 3.4, 2.6], raw({ am: 70 })])]]] }),
      },
      aobazuku: {
        name: 'アオバズク', r: 2,
        note: '青葉のころに南から渡ってくる小さなフクロウ。町の神社の、大きな木のうろで子育てする。',
        zones: ['wireLow', 'roof'], at: [520, 341, 13.5],
        chick: ['#c9bcae', '#f2ece2'], flap: ['#463429', 0, -4], spread: ['#463429', '#5b4436'],
        art: ({ pa, el, eye }) => `<path d="M42 88V95M58 88V95M36 96.5H47M53 96.5H64" stroke="#e8bb3a" stroke-width="3.4" stroke-linecap="round" fill="none"/>${pa('M36 78L42 97H58L64 78Z', '#4a382d')}
      ${pa('M50 9C73 9 82 28 80 54C79 78 69 91 50 91C31 91 21 78 20 54C18 28 27 9 50 9Z', '#5b4436')}${pa('M31 54C40 48 60 48 69 54C71 74 64 89 50 89C36 89 29 74 31 54Z', '#f4eee2')}
      <path d="M38 56v7M46 55v8M54 55v8M62 56v7M42 67v7M50 67v8M58 67v7M46 78v6M54 78v6" stroke="#6d4f3c" stroke-width="4" stroke-linecap="round"/>
      ${pa('M22 44C12 58 14 78 27 87C34 74 33 56 27 44Z', '#463429')}${pa('M78 44C88 58 86 78 73 87C66 74 67 56 73 44Z', '#463429')}${el(50, 38, 4, 7, '#d9cbb8')}
      <circle cx="37" cy="34" r="8.6" fill="#f5c92c"/><circle cx="63" cy="34" r="8.6" fill="#f5c92c"/>${eye(37, 34, 5)}${eye(63, 34, 5)}${pa('M46 39Q50 36 54 39L50 49Z', '#4a5560')}`,
        model({ hex, bird, OWL_EYE, ss, paint, box }) {
          const brown = hex('#4d392d'), cream = hex('#f1ebdf');
          return bird({
            balls: [[0, -0.1, 0, 0.43, 0.54, 0.41], [0.08, 0.5, 0, 0.35, 0.31, 0.35], [-0.24, -0.4, 0, 0.27, 0.32, 0.26]], neck: [0.0, 0.28, 0], fur: [0.09, 0.055], yaw: -1.12, zoom: 0.95, view: [0.02, 0.04],
            beak: { len: 0.1, r: 0.045, hook: 0.07, up: -0.5, sharp: 0.55, c: hex('#4b5660'), e: -12 }, eye: { a: 30, e: 5, r: 0.079, ...OWL_EYE, iris: hex('#f3c622') }, lid: hex('#6d5545'),
            stand: { y: -0.92, hip: [0.02, -0.55], z: 0.15, r: 0.034, toe: 1.25, c: hex('#e3b83a'), thigh: 0.05 },
            wing: { root: [0.0, 0.12], tip: [-0.52, -0.98], spread: 0.46, zt: 0.2, flight: [hex('#3a2b22'), hex('#463429')], edge: hex('#6b5342'), covert: brown, covertEdge: hex('#6b5342') }, tail: { root: [-0.38, -0.54], dir: [-0.6, -0.8], len: 0.62, width: 0.085, c: () => [hex('#4d392d'), hex('#7b6350')], tip: { c: hex('#2f231b'), from: 0.7, to: 0.86 } },
            color: (c) => { const w = Math.atan2(c.p[2], c.x + 0.1), s = ss(0.0, 0.5, Math.sin(w * 13)) * ss(-0.5, 0.1, Math.sin(c.y * 15 + 1.4 * Math.cos(w * 6.5))); return paint(cream, [hex('#6b4a35'), s * 0.92], [brown, ss(0.02, -0.14, c.x)], [brown, ss(0.12, 0.4, c.t)], [cream, c.H * ss(10, 5, c.a) * box(c.e, -20, 12, 6) * 0.6]); },
          });
        },
        voice: ({ rep, soft }) => ({ call: [['ホッホッ', rep(2, [0.13, 0.09, [0.82, 0.9, 0.84], soft()])], ['ホッ', [[0.16, 0, [0.82, 0.9, 0.82], soft()]]]],
          song: [['ホッホッ ホッホッ ホッホッ', rep(3, [0.13, 0.08, [0.82, 0.9, 0.84], soft()], [0.14, 0.24, [0.82, 0.9, 0.82], soft()])]] }),
      },
      chogenbo: {
        name: 'チョウゲンボウ', r: 3,
        note: '空中の一点で止まって、えものをさがす小さなハヤブサ。橋やビルのすきまに巣をつくる。',
        zones: ['wire', 'roof'], at: [460, 211, 15.5],
        chick: ['#e8ddcf', '#fbf6ee'], flap: ['#ab5c31'],
        art: ({ song, pa, el, INK }) => song({ back: '#ba6a3b', belly: '#f3e0bd', wing: '#ab5c31', tail: 'long', tailC: '#93a0ad', leg: '#efc036',
          inside: pa('M34 40C48 46 62 44 86 42V8H30Z', '#8f9cab') + el(76, 47, 10, 6, '#f7ead2') + '<path d="M73 41C73 47 72 51 70 56" stroke="#3c4149" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M60 62v5M67 62v5M74 62v5M58 72v5M65 72v5M72 72v5M62 81v4M69 81v4" stroke="#7d4a2c" stroke-width="2.8" stroke-linecap="round"/>',
          over: `${pa('M4 77L-3 80L0 86L8 84Z', INK)}<g fill="${INK}"><circle cx="50" cy="59" r="1.9"/><circle cx="42" cy="61" r="1.9"/><circle cx="47" cy="66" r="1.9"/><circle cx="36" cy="66" r="1.9"/><circle cx="40" cy="71" r="1.9"/><circle cx="31" cy="71" r="1.9"/></g><circle cx="69" cy="37" r="5.2" fill="#f2c62e"/>`, beakD: 'M78 34C87 33 92 39 89 49C86 44 83 45 78 45Z', beak: '#55616d' }),
        model({ hex, falcon, K, ss, paint, box }) {
          const rust = hex('#b0623a'), grey = hex('#8794a4'), buff = hex('#efd9b2');
          return falcon({
            balls: [[0, -0.08, 0, 0.38, 0.5, 0.37], [0.18, 0.52, 0, 0.29, 0.27, 0.27], [-0.24, -0.4, 0, 0.26, 0.3, 0.23]], zoom: 0.92, view: [-0.02, 0.0],
            wing: { flight: [hex('#2e2a2a'), hex('#383233')], edge: hex('#6d5f58'), covert: rust, covertEdge: hex('#3a2a22') }, tail: { len: 0.72, c: () => [grey, hex('#a3afbc')], tip: { c: K, from: 0.76, to: 0.93 } },
            color: (c) => { const d = ss(0.35, 0.7, Math.sin(c.z * 30 + 1) * Math.sin(c.y * 21)); return paint(buff, [hex('#6d4028'), d * box(c.by, -0.85, 0.7, 0.15) * (1 - c.B)], [rust, ss(0.06, -0.1, c.x)], [K, d * c.B * 0.8], [grey, ss(-0.05, 0.2, c.t)], [hex('#f3e6cf'), ss(0, 0.2, c.t) * ss(100, 78, c.a) * ss(-6, -20, c.e)], [hex('#3a3f47'), ss(0, 0.2, c.t) * box(c.a, 42, 62, 6) * ss(2, -6, c.e)]); },
          });
        },
        voice: ({ reed, rep }) => ({ call: [['キィッ', [[0.1, 0, [3.3, 4, 3.4], reed()]]], ['キィキィ', rep(2, [0.09, 0.06, [3.4, 4, 3.4], reed()])]],
          song: [['キィキィキィキィ', rep(7, [0.08, 0.05, [3.4, 4.1, 3.4], reed({ am: 50 })])]] }),
      },
      hayabusa: {
        name: 'ハヤブサ', r: 3,
        note: 'えものをめがけて急降下すると、時速300キロをこえる。高いビルを、がけのかわりに使うことも。',
        zones: ['roof', 'wire'], at: [700, 298, 17],
        chick: ['#dcdcdc', '#fbfbf9'], flap: ['#475469'],
        art: ({ song, pa, el }) => song({ back: '#5a697e', belly: '#fbf7ed', wing: '#475469', bar: '#8492a6', tail: 'mid', tailC: '#475469', leg: '#efc036',
          inside: pa('M34 40C48 44 58 40 86 34V8H30Z', '#2c3543') + pa('M60 30H76L75 44C75 52 72 57 67 57C62 56 60 44 60 30Z', '#2c3543') + el(80, 47, 6, 6, '#fff') + '<path d="M50 66q5 3 10 0t10 0t12 0M48 74q5 3 10 0t10 0t12 0M50 82q5 3 10 0t10 0t10 0" stroke="#6f7a88" stroke-width="2.4" fill="none"/>',
          over: `${pa('M78 33C82 32 84 33 86 34L84 43L78 44Z', '#f2c62e')}<circle cx="69" cy="37" r="5.2" fill="#f2c62e"/>`, beakD: 'M78 33C88 32 94 39 91 50C87 44 84 45 78 45Z', beak: '#4d5a68' }),
        model({ hex, falcon, ss, paint, box }) {
          const slate = hex('#4c5a6e'), cap = hex('#232b38');
          return falcon({
            wing: { flight: [hex('#323c4c'), hex('#3b4657')], edge: hex('#64738a'), covert: slate, covertEdge: hex('#76869c') }, tail: { len: 0.5, c: () => [slate, hex('#77869a')], tip: { c: hex('#2a3340'), from: 0.76, to: 0.92 } },
            color: (c) => { const bars = ss(0.45, 0.8, Math.sin(c.y * 46 + Math.sin(c.z * 9))) * ss(0.28, 0.05, c.y); return paint(hex('#f8f3e8'), [hex('#4f5a68'), bars * 0.8], [slate, ss(0.06, -0.1, c.x)], [cap, ss(0, 0.3, c.t) * ss(-6, 6, c.e + 20 * ss(110, 140, c.a))], [cap, ss(-0.05, 0.15, c.t) * box(c.a, 44, 84, 7) * ss(4, -4, c.e)]); },
          });
        },
        voice: ({ raw, reed, rep }) => ({ call: [['ケッ', [[0.1, 0, [2.1, 2.7, 2], raw({ am: 55 })]]], ['キィー', [[0.26, 0, [2.2, 2.9, 2.3], reed({ am: 45 })]]]],
          song: [['ケッケッケッケッ', rep(6, [0.13, 0.05, [2, 2.8, 2.1], raw({ am: 55 })])]] }),
      },
      yatagarasu: {
        name: 'やたがらす', r: 4,
        note: '日本の神話に出てくる三本足のカラス。山でまよった神武天皇に、道をしめしたという。',
        zones: ['plazaF', 'roof', 'wire'], at: [350, 580, 19],
        chick: ['#4b4860', '#f0cf7a'], flap: ['#16151d'],
        art: ({ song, pa }) => `<circle cx="50" cy="50" r="49" fill="#ffd05a" fill-opacity=".28"/><circle cx="50" cy="50" r="38" fill="#ffb63d" fill-opacity=".3"/><path d="M70 82V95M65 97H76" stroke="#e8b23a" stroke-width="2.6" stroke-linecap="round"/>` + song({ back: '#23222d', belly: '#2d2b39', wing: '#16151d', bar: '#f0bd45', tail: 'mid', tailC: '#16151d', leg: '#e8b23a',
          inside: '<path d="M46 36C52 26 62 22 72 24" stroke="#6a5a8f" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 78q6 5 12 0t12 0" stroke="#f0bd45" stroke-width="2.4" fill="none"/>', beakD: 'M76 30C88 29 97 36 98 47C91 43 85 47 77 48Z', beak: '#121117',
          over: `<circle cx="69" cy="37" r="5.2" fill="#f0bd45"/>${pa('M60 20l3 -9l4 7l5 -8l1 9l7 -5l-3 9Z', '#f0bd45')}` }),
        model: ({ hex, build, stand, V }) => { const gold = hex('#e6b03a'); return build.karasu({ more: { eye: { a: 54, e: 8, r: 0.046, iris: hex('#f0c040') }, stand: { c: gold, r: 0.03, toe: 1.1, z: 0.2 },
          wing: { root: [0.12, 0], tip: [-1.02, -0.22], spread: 0.42, flight: [hex('#131219'), hex('#1b1a24')], edge: gold, covert: hex('#1b1a26'), covertEdge: hex('#4a3f6b') }, tail: { root: [-0.62, -0.16], dir: [-1, -0.2], len: 0.72, width: 0.08, c: () => [hex('#15141c')], tip: { c: gold, from: 0.88 } },
          extra(m, { hc }) { // 3本目の足と、金色のかんむり
            stand(m, { c: gold, r: 0.03, toe: 1.1, z: 0 });
            for (let i = 0; i < 7; i++) { const k = i / 3 - 1; m.feather((t) => ({ p: V.add(hc, [-0.02 - 0.2 * t, 0.24 - 0.04 * k * k + 0.26 * t, k * (0.09 + 0.12 * t)]), n: V.norm([-1, 0.4, k]) }), 0.034, gold, { c: hex('#fbe08a'), from: 0.5, both: true }, 1); }
          } } }); },
        voice: ({ reed, soft, rep }) => ({ call: [['カァー♪', [[0.3, 0, [1.05, 1.32, 1.05], reed({ am: 22 })]]], ['リン', [[0.36, 0, [2.09, 2.09], soft()]]]],
          song: [['カァー カァー リンロン', [...rep(2, [0.32, 0.1, [1.05, 1.35, 1], reed({ am: 24 })]), [0.18, 0.02, [2.64, 2.64], soft()], [0.45, 0, [2.09, 2.09], soft()]]]] }),
      },
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = area; else (root.Areas = root.Areas || []).push(area);
})(typeof window !== 'undefined' ? window : globalThis);
