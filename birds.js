/* 鳥・たまご・庭の絵（すべてSVG）。鳥は 100×100 の枠で右向き、足もとが y=97。 */
(function () {
  'use strict';
  let uid = 0;
  const INK = '#26312f';
  const eye = (x, y, r = 3.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>`;
  const legs = (c = '#8a6a50', y = 86) => `<path d="M46 ${y}V96M57 ${y}V96M42 97H51M53 97H62" stroke="${c}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  const el = (x, y, rx, ry, f, rot) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
  const pa = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const BODY = 'M81 40C81 26 72 18 61 18C49 18 42 26 39 38C35 49 23 54 21 65C21 81 37 90 52 89C70 88 80 77 80 62C80 54 81 48 81 40Z';
  const CAP = 'M30 40C46 42 58 33 84 34V8H30Z';
  const TAILS = {
    mid: 'M28 62L4 72L8 80L34 76Z', short: 'M27 62L12 70L15 78L34 76Z', long: 'M30 62L-4 80L0 86L36 77Z',
    fork: 'M30 62L-6 74L10 76L-2 88L36 76Z', none: '',
  };
  const WING = 'M56 54C46 50 32 56 22 72C36 78 54 74 58 62C59 58 58 55 56 54Z';

  /* 小鳥の共通形。inside は体の輪郭で切りぬかれる模様、edge は白い鳥の輪郭の色（くちばしより先に描く） */
  function song(o) {
    const id = 'b' + ++uid;
    return `<clipPath id="${id}"><path d="${BODY}"/></clipPath>
      ${legs(o.leg)}${o.under || ''}${pa(TAILS[o.tail || 'mid'], o.tailC || o.wing)}
      ${pa(BODY, o.back)}<g clip-path="url(#${id})">${el(66, 74, 27, 27, o.belly)}${o.inside || ''}</g>${o.edge ? `<path d="${BODY}" fill="none" stroke="${o.edge}" stroke-width="1.5"/>` : ''}
      ${pa(WING, o.wing)}${o.bar ? `<path d="M50 57C46 63 40 68 32 71" stroke="${o.bar}" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
      ${pa(o.beakD || 'M79 36L92 41L79 45Z', o.beak || '#4a4a48')}${o.over || ''}${eye(69, 37)}`;
  }

  /* 水鳥の共通形 */
  /* フクロウのなかま。o: { body, face, belly, streak, wing, eye, ear, foot, beak, brow } */
  const owl = (o) => `<path d="M42 88V95M58 88V95M36 96.5H47M53 96.5H64" stroke="${o.foot}" stroke-width="3.6" stroke-linecap="round" fill="none"/>${pa('M36 78L42 97H58L64 78Z', o.wing)}${o.ear ? pa(o.ear[0], o.ear[1]) : ''}
      ${pa('M50 9C73 9 82 28 80 54C79 78 69 91 50 91C31 91 21 78 20 54C18 28 27 9 50 9Z', o.body)}${pa('M29 54C38 48 62 48 71 54C73 74 65 89 50 89C35 89 27 74 29 54Z', o.belly)}<path d="M36 58v8M45 57v8M55 57v8M64 58v8M40 70v7M50 70v8M60 70v7M46 81v5M54 81v5" stroke="${o.streak}" stroke-width="3" stroke-linecap="round"/>${o.bars || ''}
      ${pa('M22 44C12 58 14 78 27 87C34 74 33 56 27 44Z', o.wing)}${pa('M78 44C88 58 86 78 73 87C66 74 67 56 73 44Z', o.wing)}${el(37, 35, 14.5, 15, o.face)}${el(63, 35, 14.5, 15, o.face)}${o.rim || ''}
      <circle cx="37" cy="34" r="8.4" fill="${o.eye}"/><circle cx="63" cy="34" r="8.4" fill="${o.eye}"/>${eye(37, 34, 5)}${eye(63, 34, 5)}${pa('M46 38Q50 35 54 38L50 49Z', o.beak)}`;
  const duck = (o) => `${pa('M22 66L4 58L10 78L30 84Z', o.tail)}${pa('M12 72C18 58 40 58 54 62C72 60 86 66 84 78C82 92 66 97 46 97C26 97 12 90 12 72Z', o.body)}
      ${pa('M60 62C72 60 86 68 84 80C82 92 72 96 60 96C54 84 54 72 60 62Z', o.chest)}${pa('M16 70C28 60 46 62 58 72C48 86 26 86 16 70Z', o.wing)}
      ${pa('M54 68C50 50 54 30 70 28C84 27 88 40 84 50C80 58 80 64 80 72Z', o.head)}${o.over || ''}${pa(o.billD || 'M83 38C90 39 97 42 99 46C95 50 89 50 83 49Z', o.bill)}${eye(76, 40, 3.2)}`;

  const ART = {
    suzume: () => song({ back: '#a8734a', belly: '#efe3cf', wing: '#7d5233', bar: '#f1e4cd',
      inside: pa(CAP, '#87482c') + el(66, 45, 15, 9, '#fbf5ea') + el(60, 46, 5, 4.5, INK) + el(79, 50, 6, 6, INK) }),
    mejiro: () => song({ back: '#9dba3c', belly: '#f0ecda', wing: '#7f9c2c', tail: 'short',
      inside: el(74, 52, 12, 8, '#e9d44a'), over: '<circle cx="69" cy="37" r="6.6" fill="#fff"/>' }),
    shijukara: () => song({ back: '#8fa88c', belly: '#fbfaf4', wing: '#6f8797', bar: '#fff',
      inside: pa(CAP, INK) + pa('M30 40H84V56H30Z', INK) + el(61, 45, 11, 8, '#fff') + pa('M72 52L82 54L74 92L66 92Z', INK) }),
    tsubame: () => song({ back: '#27406f', belly: '#fbf7ef', wing: '#1c3158', tail: 'fork',
      inside: el(80, 48, 13, 10, '#b8452f') + pa('M56 56C66 62 76 60 84 56V62C74 66 64 66 54 61Z', '#27406f'), beakD: 'M80 37L89 41L80 44Z' }),
    karasu: () => song({ back: '#262932', belly: '#2e323d', wing: '#181a21', bar: '#3b4a7a', tail: 'mid', leg: '#1d1f24',
      inside: '<path d="M46 36C52 26 62 22 72 24" stroke="#46527c" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>', beakD: 'M76 30C88 29 97 36 98 47C91 43 85 47 77 48Z', beak: '#15161a',
      over: '<path d="M80 41C86 40 91 41 96 44" stroke="#4a4e59" stroke-width="1.4" fill="none"/><circle cx="69" cy="37" r="5" fill="#747b8d"/>' }),
    dobato: () => song({ back: '#98a3b2', belly: '#aab4c0', wing: '#bcc6d0', tail: 'mid', tailC: '#5c6778', leg: '#cf5148',
      inside: el(62, 34, 23, 17, '#64728a') + pa('M34 48C50 56 68 54 84 48V60C68 68 48 66 32 60Z', '#3f8f78') + pa('M34 57C50 65 68 63 84 57V64C68 71 48 69 32 65Z', '#8a5f9c'), beakD: 'M79 38L91 43L79 46Z', beak: '#45484f',
      over: `${el(80.5, 38.5, 3.2, 2.4, '#f2f3f1')}<path d="M43 56L35 74M35 58L27 73" stroke="#3a4250" stroke-width="3.6" stroke-linecap="round"/><circle cx="69" cy="37" r="5.2" fill="#e8772e"/>` }),
    kijibato: () => song({ back: '#a38c80', belly: '#c0a296', wing: '#4d4038', tail: 'mid', tailC: '#4b4c55', leg: '#b84c48',
      inside: el(62, 30, 18, 9, '#a6a3a8') + `<g stroke-width="3" stroke-linecap="round"><path d="M42 44L54 48M40 50L53 54M40 56L52 59" stroke="#2f4a72"/><path d="M41 47L54 51M40 53L52 56.5" stroke="#e3e9ef"/></g>`, beakD: 'M79 38L90 42.5L79 45Z', beak: '#77808c',
      over: '<path d="M50 59C46 62 44 63 41 63M44 65C40 69 37 70 33 69M53 65C49 69 46 71 42 71M37 61C34 64 32 65 29 65" stroke="#cf8250" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#e0632c"/>' }),
    onaga: () => song({ back: '#b5b0ab', belly: '#f1eeea', wing: '#6fa3d8', leg: '#33363b', bar: '#a9cbee',
      under: pa('M30 60L-16 84C-20 88 -17 93 -11 92L36 77Z', '#6fa3d8') + pa('M-16 84C-20 88 -17 93 -11 92L-3 89.5L-7 79.5Z', '#fff'), tailC: '#5a8fc8',
      inside: el(72, 50, 14, 9, '#fff') + pa('M30 38C44 47 60 42 84 40V8H30Z', INK), beak: '#26282c', beakD: 'M79 35L93 41L79 45Z' }),
    uguisu: () => song({ back: '#8a8a5c', belly: '#e3dfc9', wing: '#6f7046', tail: 'mid',
      inside: '<path d="M56 32C64 29 74 30 82 33" stroke="#ddd8b8" stroke-width="3.4" fill="none"/>', beak: '#8a6b48' }),
    yamagara: () => song({ back: '#7c8ba0', belly: '#c9682f', wing: '#64748b', tail: 'short',
      inside: pa(CAP, INK) + el(68, 43, 17, 7, '#f6e6c4') + pa('M60 50C68 52 76 50 84 48V60C74 62 64 60 58 54Z', INK) }),
    sekirei: () => song({ back: '#55606a', belly: '#fdfdfb', wing: '#39434c', bar: '#fff', tail: 'long', tailC: INK,
      inside: el(72, 38, 17, 13, '#fff') + pa('M30 34C46 38 54 28 78 26V8H30Z', INK) + el(74, 60, 10, 7, INK), over: `<path d="M56 37H79" stroke="${INK}" stroke-width="2.4"/>`, leg: '#33383a' }),
    ruribitaki: () => song({ back: '#2c6fc4', belly: '#fbf8ee', wing: '#1f55a0', tail: 'mid',
      inside: el(52, 74, 12, 12, '#f0953a') + '<path d="M62 30C68 27 76 28 82 31" stroke="#e8f1fb" stroke-width="3" fill="none"/>' }),
    kawasemi: () => song({ back: '#1590a5', belly: '#ee8432', wing: '#0c7187', tail: 'short', bar: '#6fe0e4', leg: '#d8492f',
      inside: el(60, 45, 8, 6, '#ee8432') + el(50, 48, 6, 5, '#fff') + el(80, 52, 10, 6, '#fff') + '<path d="M58 20C50 40 40 52 28 60" stroke="#5fd3de" stroke-width="4" fill="none"/>', beakD: 'M78 34L108 42L78 46Z', beak: '#30363a' }),
    shimaenaga: () => `${legs('#4b4440')}${pa('M28 66L-6 88L0 93L38 80Z', INK)}
      <circle cx="54" cy="57" r="33" fill="#fff"/><circle cx="54" cy="57" r="33" fill="none" stroke="#dfe6ea" stroke-width="1.5"/>
      ${pa('M48 54C36 52 26 60 20 76C36 82 50 76 52 64Z', '#5c4d4b')}${el(38, 63, 7, 4, '#d9a5a0', -35)}
      ${pa('M80 46L87 49L80 53Z', INK)}${eye(72, 46)}`,
    oshidori: () => `${pa('M22 66L4 58L10 78L30 84Z', '#6b4a35')}
      ${pa('M12 72C18 58 40 58 54 62C72 60 86 66 84 78C82 92 66 97 46 97C26 97 12 90 12 72Z', '#c98a46')}
      ${pa('M60 62C72 60 86 68 84 80C82 92 72 96 60 96C54 84 54 72 60 62Z', '#5b3a75')}<path d="M62 64C57 74 57 84 62 95" stroke="#fff" stroke-width="3" fill="none"/>
      ${pa('M30 70C28 52 36 42 48 46C46 56 50 64 56 70C48 78 36 78 30 70Z', '#f0912d')}
      ${pa('M54 66C50 50 54 30 70 28C84 27 88 40 84 50C80 58 80 64 80 70Z', '#fbf3e2')}
      ${pa('M44 46C50 26 66 20 82 30C76 34 66 34 60 40C54 44 50 48 44 46Z', '#2f7a5c')}
      ${pa('M56 60C54 50 60 44 68 44C74 52 76 62 72 70C66 74 58 70 56 60Z', '#e0702a')}
      ${pa('M84 38L98 45L84 49Z', '#d9402f')}${eye(76, 40, 3.2)}`,
    fukuro: () => `${pa('M36 84L32 98L68 98L64 84Z', '#6e5a47')}
      ${pa('M50 8C74 8 84 28 82 54C81 78 70 92 50 92C30 92 19 78 18 54C16 28 26 8 50 8Z', '#957b61')}
      ${el(50, 68, 21, 22, '#eadfc9')}${[[42, 60], [50, 66], [58, 60], [42, 74], [58, 74], [50, 80]].map(([x, y]) => `<path d="M${x} ${y}v6" stroke="#85694f" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <g class="folded">${pa('M24 46C18 60 20 76 32 86C36 72 34 56 24 46ZM76 46C82 60 80 76 68 86C64 72 66 56 76 46Z', '#725a45')}</g>
      ${el(39, 34, 16, 17, '#f3ead9')}${el(61, 34, 16, 17, '#f3ead9')}${eye(40, 34, 6)}${eye(60, 34, 6)}
      ${pa('M46 39L54 39L50 50Z', '#dba53a')}<path d="M40 92v5M46 92v5M54 92v5M60 92v5" stroke="#dba53a" stroke-width="3" stroke-linecap="round"/>`,
    raicho: () => song({ back: '#fff', belly: '#f1f5f8', wing: '#dce5ec', tail: 'short', tailC: INK, leg: '#e6edf2',
      edge: '#cfdae2', inside: `<path d="M66 37H82" stroke="${INK}" stroke-width="4"/>`, over: `<path d="M61 29C66 24 73 24 77 28" stroke="#e0402f" stroke-width="4.5" fill="none" stroke-linecap="round"/>`, beakD: 'M80 36L89 41L80 44Z' }),
    tancho: () => `<path d="M44 66V96M52 66V96M44 97H50M52 97H58" stroke="#3c4245" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${pa('M24 48C10 52 4 62 8 74C18 72 30 68 36 60Z', INK)}
      ${pa('M18 56C22 42 42 38 58 44C68 48 68 62 54 68C38 74 18 70 18 56Z', '#fff')}
      <path d="M58 54C70 46 62 34 66 20" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M61 49C68 42 63 34 65 24" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="68" cy="14" r="8" fill="#fff"/>${pa('M61 11C62 4 73 3 76 10Z', '#e0402f')}${pa('M75 12L95 17L75 18Z', '#8b8a6a')}${eye(70, 14, 2.2)}
      <path d="M24 58C32 64 44 62 52 54" stroke="#d5dee3" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    toki: () => `<path d="M44 72V96M53 72V96M42 97H50M52 97H60" stroke="#c8473c" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${pa('M22 58L4 70L12 78L34 72Z', '#f3a58c')}
      ${pa('M16 62C20 46 42 42 58 46C72 50 70 68 56 74C38 82 16 76 16 62Z', '#fdeee6')}
      <path d="M58 56C70 50 64 40 68 32" stroke="#fdeee6" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${pa('M66 18C54 18 48 26 42 36C52 38 60 36 66 34Z', '#fdeee6')}<circle cx="69" cy="26" r="9" fill="#fdeee6"/>
      ${pa('M66 20C74 14 82 22 79 31C74 34 68 32 66 20Z', '#d9402f')}
      <path d="M78 27C90 28 97 37 97 50" stroke="#33383a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="97" cy="50" r="2.4" fill="#d9402f"/>
      ${pa('M50 52C38 50 24 58 16 70C32 76 48 72 54 62Z', '#f6b8a2')}${eye(73, 25, 2.3)}`,
    inuwashi: () => song({ back: '#5b4130', belly: '#6d4f39', wing: '#432e22', tail: 'mid', leg: '#e0b13c',
      inside: pa('M36 46C40 30 50 16 64 16C56 30 54 44 44 56Z', '#c8954a') + pa('M46 80h26v14h-26Z', '#7d5d44'), beakD: 'M78 33C88 32 94 38 91 49C88 44 84 45 78 45Z', beak: '#3d3f42',
      over: `${pa('M78 33C82 32 85 33 87 35L85 44L78 45Z', '#e8b93e')}<path d="M60 31L76 34" stroke="#3b281d" stroke-width="3.4" stroke-linecap="round"/>` }),
    houou: () => song({ back: '#ee5a2a', belly: '#ffd257', wing: '#f7a21f', tail: 'mid', leg: '#c98a1d', beak: '#f2b51d', bar: '#fff1b0',
      under: `<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M30 68C8 62 4 42 -8 34" stroke="#e23d5f"/><path d="M30 70C8 74 -4 64 -16 58" stroke="#f7a21f"/><path d="M30 73C10 86 0 82 -14 84" stroke="#3aa58c"/></g><circle cx="-8" cy="34" r="6" fill="#ffd257"/><circle cx="-16" cy="58" r="6" fill="#ffd257"/><circle cx="-14" cy="84" r="6" fill="#ffd257"/>`,
      over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 20C52 12 46 8 40 8" stroke="#e23d5f"/><path d="M60 18C58 8 54 2 48 -2" stroke="#f7a21f"/><path d="M65 18C65 10 64 4 60 -4" stroke="#ffd257"/></g>' }),

    umineko: () => song({ back: '#fff', belly: '#fff', wing: '#6d7a86', tail: 'mid', tailC: '#fff', leg: '#e0b030',
      edge: '#cfdae2', under: '', inside: '', over: `${pa('M28 62L4 72L8 80L34 76Z', '#fff')}${pa('M13 68L6 71L10 79L17 78Z', INK)}${pa(WING, '#6d7a86')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}${pa('M89 38L97 42L95 47L88 44Z', '#d23a2c')}`, beakD: 'M79 35L92 38L95 46L79 45Z', beak: '#f0bf33' }),
    chidori: () => song({ back: '#a88c6a', belly: '#fff', wing: '#8f7352', tail: 'short', leg: '#d9a050',
      inside: pa('M30 40H86V58H30Z', '#fff') + pa('M28 57C44 52 60 52 84 56V66C66 62 46 62 28 68Z', INK) + pa('M30 42C46 42 60 36 84 36V8H30Z', '#a88c6a') + pa('M72 22H86V34H70Z', '#fff') + pa('M66 18L74 20L70 33L60 31Z', INK) + pa('M54 38C62 34 74 34 84 38V43C74 44 62 46 54 43Z', INK),
      over: '<circle cx="69" cy="37" r="5.8" fill="#f4c22f"/>', beakD: 'M80 37L90 40L80 43Z', beak: INK }),
    isohiyo: () => song({ back: '#356a9e', belly: '#a94a2b', wing: '#28405f', tail: 'mid', tailC: '#28486e', leg: '#3b3a3c',
      inside: el(70, 48, 22, 14, '#356a9e'), beakD: 'M79 37L93 41L79 44Z', beak: '#33363a' }),
    aosagi: () => `<path d="M42 70V96M51 70V96M41 97H49M50 97H58" stroke="#8a7a52" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${pa('M20 58L4 72L12 77L34 70Z', '#6d7c8a')}${pa('M16 62C20 46 42 42 58 46C70 50 68 66 54 72C38 78 16 76 16 62Z', '#93a3b0')}
      <path d="M57 56C74 48 54 34 64 18" stroke="#f3f5f5" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M62 50C68 44 61 36 62 26" stroke="${INK}" stroke-width="2.2" stroke-dasharray="4 4" fill="none"/>
      <path d="M60 58C62 64 60 70 57 76" stroke="#e8eced" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="67" cy="14" r="7.5" fill="#f3f5f5"/><path d="M71 9C62 6 54 12 42 16" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${pa('M73 11L98 17L73 18Z', '#e0a83a')}${pa('M50 52C38 50 24 58 14 72C32 78 48 72 54 62Z', '#6d7c8a')}${pa('M56 48C62 50 64 56 60 60C56 56 55 52 56 48Z', INK)}${eye(70, 13, 2.3)}`,
    umiu: () => `<path d="M42 84V95M54 84V95M38 97H50M50 97H63" stroke="#33383a" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      ${pa('M26 70L12 94L22 96L38 82Z', '#1d2a2c')}${pa('M24 74C24 54 36 44 50 42C66 42 70 58 64 74C58 90 28 94 24 74Z', '#25373a')}
      <path d="M56 52C68 44 56 32 64 20" stroke="#25373a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="67" cy="17" r="9" fill="#25373a"/>
      ${pa('M68 14C76 12 80 18 77 24C71 27 66 24 65 20Z', '#fbf7ee')}${pa('M73 13L93 15C97 17 96 22 93 23L91 19L73 20Z', '#c9b26a')}${pa('M72 13L79 14L78 20L71 20Z', '#efb92f')}
      ${pa('M50 52C36 52 24 66 20 86C36 88 50 78 54 62Z', '#1a4a45')}<path d="M46 58C38 62 32 70 28 80M50 64C44 70 40 76 34 82" stroke="#2f6d64" stroke-width="2" fill="none"/>${eye(68, 14, 2.6)}`,
    miyakodori: () => song({ back: '#23282b', belly: '#fff', wing: '#23282b', bar: '#fff', tail: 'short', leg: '#dd8a82',
      inside: pa('M30 8H88V60C70 66 54 62 34 62Z', '#23282b'), over: '<circle cx="69" cy="37" r="5.6" fill="#d8392b"/>', beakD: 'M78 36L112 41L112 43L78 45Z', beak: '#e2512f' }),
    misago: () => song({ back: '#54402f', belly: '#fbf8f1', wing: '#3f2f23', tail: 'mid', leg: '#a9b3b5',
      inside: pa('M40 40C46 22 56 16 64 16C80 16 86 30 84 52C70 56 54 54 42 58Z', '#fbf8f1') + pa('M34 48C48 38 62 34 80 36V41C64 42 52 48 40 60Z', '#3f2f23') + '<path d="M56 60C64 64 74 63 81 59" stroke="#8a6d52" stroke-width="4" stroke-dasharray="5 3" fill="none"/>',
      over: `<path d="M44 26C40 24 37 25 34 28" stroke="#d8cdbd" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="69" cy="37" r="5.4" fill="#f0c02e"/>`, beakD: 'M78 33C88 32 94 38 91 48C88 43 84 44 78 44Z', beak: '#2f3236' }),
    etopirika: () => song({ back: '#25282d', belly: '#30343a', wing: '#1b1e22', tail: 'short', leg: '#e2622c',
      inside: pa('M58 26C72 22 84 28 84 40C82 52 70 54 60 48C54 42 54 32 58 26Z', '#fdfcf8'), beakD: 'M77 26C88 24 97 32 98 41C94 48 86 52 77 51Z', beak: '#e4572a',
      over: `${pa('M77 26C81 25 84 26 86 27L84 50L77 51Z', '#c9b65a')}<path d="M90 30C92 36 92 42 90 48" stroke="#a83a1b" stroke-width="2" fill="none"/><path d="M64 27C54 22 44 26 36 38M63 30C54 28 46 33 41 44" stroke="#f2d36a" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="69" cy="37" r="5.2" fill="#e2622c"/>` }),

    /* しつげん */
    magamo: () => duck({ tail: '#26312f', body: '#c9cdcf', chest: '#6b3f2b', wing: '#9a9186', head: '#1f6d4c', bill: '#e3bd36', over: '<path d="M55 63C62 67 73 68 80 65" stroke="#fff" stroke-width="4" fill="none"/><path d="M34 78L50 76" stroke="#2f5fa8" stroke-width="5" stroke-linecap="round"/>' }),
    kaitsuburi: () => duck({ tail: '#a58d72', body: '#6b5444', chest: '#7d5f4a', wing: '#513f34', head: '#8c3b25', bill: '#33363a', billD: 'M83 40L96 45L83 48Z', over: `${pa('M55 38C58 26 76 22 85 36C76 38 64 38 55 38Z', '#33261f')}${el(83, 47, 3.4, 3, '#f0e08a')}` }),
    yoshikiri: () => song({ back: '#9c8762', belly: '#eee4cb', wing: '#7f6c4c', tail: 'mid', leg: '#8d8f94', under: pa('M52 22L46 10L58 17L58 8L66 18Z', '#9c8762'),
      inside: '<path d="M56 33C64 30 74 31 82 34" stroke="#ece0c0" stroke-width="3" fill="none"/>', beakD: 'M79 34L94 36L82 40L93 47L79 46Z', beak: '#c96a4a' }),
    ooban: () => duck({ tail: '#1f2326', body: '#33383c', chest: '#2b3034', wing: '#25292c', head: '#1b1e21', bill: '#f6efe6', billD: 'M74 27C82 26 86 34 86 39L98 44L85 48C82 42 78 34 74 27Z' }),
    ohakucho: () => `<path d="M42 86V96M56 86V96M37 97H49M52 97H64" stroke="#2f3336" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M62 66C84 54 60 38 71 18" stroke="#cfdae2" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M12 66C10 60 4 58 0 60C8 48 34 42 54 50C76 54 82 74 70 84C52 94 16 90 12 66Z" fill="#fff" stroke="#cfdae2" stroke-width="1.6"/>
      <path d="M62 66C84 54 60 38 71 18" stroke="#fff" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="73" cy="15" r="8.4" fill="#fff"/>${pa('M79 10L98 19C96 22 88 23 79 21Z', INK)}${pa('M78 9L92 15.5L79 21Z', '#f2c230')}
      <path d="M18 64C28 56 46 58 56 66C48 78 28 80 18 64Z" fill="#eef3f6"/><path d="M26 68C34 72 44 72 52 68" stroke="#cfdae2" stroke-width="2" fill="none" stroke-linecap="round"/>${eye(75, 13.5, 2.3)}`,
    kounotori: () => `<path d="M44 68V96M53 68V96M43 97H51M52 97H60" stroke="#c94a3a" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${pa('M22 58L2 70L10 77L34 72Z', INK)}<path d="M16 58C20 42 44 38 60 46C70 52 68 68 54 73C36 80 16 74 16 58Z" fill="#fff" stroke="#cfdae2" stroke-width="1.4"/>
      <path d="M59 54C72 46 62 34 67 22" stroke="#cfdae2" stroke-width="13.5" fill="none" stroke-linecap="round"/><path d="M58 55C71 47 62 34 67 21" stroke="#fff" stroke-width="11.5" fill="none" stroke-linecap="round"/><circle cx="69" cy="17" r="9" fill="#fff"/>
      ${pa('M76 12L104 23L76 23Z', '#2b2f33')}${pa('M36 58C26 60 14 66 6 75C24 80 44 74 54 64Z', INK)}${el(72.5, 15.5, 4.4, 3.8, '#cf3f30')}${eye(72.5, 15.5, 2.2)}`,
    /* ゆきやま */
    uso: () => song({ back: '#8b97a3', belly: '#b9b3b8', wing: '#2b3036', bar: '#d9dee2', tail: 'mid', tailC: INK, leg: '#5d4a42',
      inside: pa('M46 30C54 30 62 32 70 40L86 42V8H36Z', INK) + el(66, 50, 15, 9, '#ea7d86') + el(81, 45, 6, 6, INK), beakD: 'M78 34C86 33 91 38 89 45L78 46Z', beak: '#2b2f33' }),
    hoshigarasu: () => song({ back: '#5f4434', belly: '#6d5040', wing: '#22262c', tail: 'mid', tailC: '#22262c', leg: '#2b2d30',
      inside: pa('M30 34C46 36 58 28 84 28V8H30Z', '#33241c') + [[52, 46], [62, 48], [70, 54], [58, 56], [48, 58], [66, 64], [74, 66], [56, 68], [64, 76], [72, 78], [54, 80], [44, 74], [44, 50], [78, 58]].map(([x, y]) => el(x, y, 2.2, 3, '#fff')).join(''), beakD: 'M78 34L99 41L78 46Z', beak: '#26282c' }),
    kikuitadaki: () => song({ back: '#8f9a5a', belly: '#e6e3cf', wing: '#4d5238', bar: '#f3f0dc', tail: 'short', leg: '#8a6f55',
      inside: el(70, 38, 12, 10, '#dcdcc6') + '<path d="M46 27C54 18 66 15 78 22" stroke="#26312f" stroke-width="10" fill="none"/><path d="M46 26C54 18 66 15 77 21" stroke="#f8cf2d" stroke-width="5.5" fill="none"/>', beakD: 'M80 37L90 41L80 43Z' }),
    ginzanmashiko: () => song({ back: '#cf4350', belly: '#d9606a', wing: '#3a3538', bar: '#f4e8e6', tail: 'mid', tailC: '#3a3538', leg: '#4b3c3a',
      inside: el(52, 86, 20, 12, '#a9a4a8') + '<path d="M62 38H76" stroke="#7d2530" stroke-width="3"/>', beakD: 'M78 33C87 32 92 38 89 47C86 43 83 45 78 45Z', beak: '#3a3a3e' }),
    kumagera: () => song({ back: '#24282b', belly: '#2b3033', wing: '#1a1d20', tail: 'mid', tailC: '#1a1d20', leg: '#6f7579',
      inside: pa('M38 30C46 14 72 8 84 32C70 28 54 28 42 36Z', '#d8322b'), over: '<circle cx="69" cy="37" r="5.4" fill="#f5edcf"/>', beakD: 'M78 34L106 41L78 46Z', beak: '#d9d3bf' }),
    shirofukuro: () => ['#6e5a47:#dfe6ec', '#957b61:#f8fafc', '#eadfc9:#ffffff', '#85694f:#7d848c', '#725a45:#e2e9ef', '#f3ead9:#ffffff', '#dba53a:#4a4f55'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.fukuro())
      .replaceAll(`r="6" fill="${INK}"`, 'r="6" fill="#f2c230"') + `<circle cx="40" cy="34" r="3.4" fill="${INK}"/><circle cx="60" cy="34" r="3.4" fill="${INK}"/><path d="M50 8C74 8 84 28 82 54C81 78 70 92 50 92C30 92 19 78 18 54C16 28 26 8 50 8Z" fill="none" stroke="#c9d5de" stroke-width="1.6"/><path d="M38 16h4M48 13h4M58 16h4M27 58h4M69 58h4M30 70h4M66 70h4" stroke="#7d848c" stroke-width="2.4" stroke-linecap="round"/>`,
    /* みなみのしま */
    shirogashira: () => song({ back: '#87907a', belly: '#f1efe4', wing: '#8f9a4c', tail: 'mid', leg: '#3f3d3a',
      inside: pa('M44 34C52 40 66 38 86 42V8H30Z', INK) + pa('M34 44C38 28 50 20 60 28C64 34 58 44 46 48Z', '#fff') + el(77, 50, 9, 5, '#fff'), beakD: 'M80 37L91 41L80 44Z' }),
    kinbato: () => song({ back: '#a8705f', belly: '#b98478', wing: '#1f8a52', bar: '#7fd39a', tail: 'mid', tailC: '#3b3336', leg: '#b8584c',
      inside: pa('M44 30C54 22 70 16 84 30V8H36Z', '#8d97a3') + pa('M60 30C68 26 78 28 84 34V24H62Z', '#f7f4ef'), beakD: 'M79 38L91 42L79 45Z', beak: '#e0432f' }),
    akahige: () => song({ back: '#d5662a', belly: '#f3f0e8', wing: '#a94d1f', tail: 'mid', tailC: '#c2581f', leg: '#c99a86',
      inside: pa('M62 31C70 27 80 28 86 32V56C78 62 66 62 58 54C54 46 56 36 62 31Z', INK) + el(48, 76, 8, 9, '#4a4d52'), beakD: 'M80 37L91 41L80 44Z' }),
    akashobin: () => song({ back: '#d9552f', belly: '#f0994e', wing: '#b8402a', tail: 'short', leg: '#e0432f',
      inside: el(74, 52, 11, 6, '#fbe3c4') + '<path d="M24 66L40 56" stroke="#8fd0e6" stroke-width="6"/>', beakD: 'M77 32L109 43L77 47Z', beak: '#e2331f' }),
    rurikakesu: () => song({ back: '#8e3b2c', belly: '#a34a36', wing: '#26409a', bar: '#f1f3f8', tail: 'long', tailC: '#26409a', leg: '#6d7077',
      inside: pa('M28 40C44 58 70 62 86 54V8H28Z', '#25357f') + el(78, 48, 8, 6, '#161d45'), beakD: 'M78 33L97 41L78 46Z', beak: '#e6e3d2' }),
    yanbarukuina: () => song({ back: '#6f6a45', belly: '#f7f5ee', wing: '#5f5a3a', tail: 'short', leg: '#e0432f',
      inside: `${[54, 61, 68, 75, 82, 89].map((y) => `<path d="M40 ${y + 4}Q62 ${y} 88 ${y - 6}" stroke="${INK}" stroke-width="3.4" fill="none"/>`).join('')}${pa('M58 32C66 28 78 28 86 34V48C76 54 60 52 56 44Z', INK)}<path d="M66 41C58 42 50 46 44 53" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      over: '<circle cx="69" cy="37" r="5" fill="#d8392b"/>', beakD: 'M78 34L101 42L78 46Z', beak: '#e0432f' }),

    /* 庭以外に、あとから加えた鳥 */
    yurikamome: () => song({ back: '#fff', belly: '#fff', wing: '#b4c0cb', tail: 'mid', tailC: '#fff', leg: '#d8452f',
      edge: '#cfdae2', over: `${pa('M28 62L4 72L8 80L34 76Z', '#eef2f5')}${pa(WING, '#b4c0cb')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}${el(58, 41, 3.4, 4.6, '#4a5057')}`, beakD: 'M79 37L95 42L79 45Z', beak: '#d8452f' }),
    koajisashi: () => song({ back: '#cbd5dd', belly: '#fff', wing: '#a3b1bd', tail: 'fork', tailC: '#e6ecf0', leg: '#ee9a2e',
      inside: pa('M30 44C48 48 66 46 86 46V62H30Z', '#fff') + pa('M42 34C50 14 74 12 82 30C74 26 68 30 66 38C58 42 48 42 42 34Z', INK), over: `${pa(WING, '#a3b1bd')}<path d="M66 37L80 40" stroke="${INK}" stroke-width="3.4"/>${pa('M93 41L101 44L92 44Z', INK)}`, beakD: 'M79 37L97 43L79 45Z', beak: '#f3c22e' }),
    ahoudori: () => song({ back: '#fff', belly: '#fff', wing: '#33383d', tail: 'mid', tailC: '#33383d', leg: '#8fa6bf',
      edge: '#cfdae2', inside: pa('M34 48C38 26 50 14 66 14C78 16 84 26 84 40C70 34 54 40 46 56Z', '#f5d27c'), over: `${pa(WING, '#33383d')}<path d="M50 57C44 62 38 66 30 69" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none"/>${pa('M99 38C107 40 107 47 102 51C101 47 98 45 95 45Z', '#8fb3cc')}`, beakD: 'M77 33L100 37C105 40 104 46 101 48L78 47Z', beak: '#f2a9a8' }),
    tageri: () => song({ back: '#2f6b55', belly: '#fff', wing: '#27594a', bar: '#8b5fa0', tail: 'short', tailC: INK, leg: '#b5564a',
      under: `<path d="M56 22C48 12 40 6 28 4M54 25C46 18 38 15 30 15" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
      inside: pa('M48 48C60 54 74 54 86 48V66C74 74 58 72 48 62Z', INK) + pa('M42 32C50 14 78 12 84 30C74 28 60 30 46 40Z', INK) + el(66, 44, 14, 7, '#f6f3ea') + '<path d="M62 41L80 45" stroke="#26312f" stroke-width="3"/>' + el(40, 92, 14, 8, '#d9853b'), beakD: 'M80 38L91 41L80 44Z', beak: INK }),
    seitakashigi: () => `<path d="M44 58L42 97M53 58L55 97M42 97H50M55 97H63" stroke="#ee8f9b" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M22 50C26 38 46 36 58 40C68 44 66 56 54 60C40 64 22 62 22 50Z" fill="#fff" stroke="#cfdae2" stroke-width="1.3"/><path d="M57 48C70 42 62 30 68 20" stroke="#cfdae2" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M57 48C70 42 62 30 68 20" stroke="#fff" stroke-width="8.6" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="17" r="8" fill="#fff"/>${pa('M62 17C62 8 72 6 77 12C70 12 68 18 64 24Z', '#5a6066')}<path d="M77 17L104 21" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>${pa('M54 42C40 38 22 46 2 56C22 62 46 62 56 52Z', INK)}${el(72.5, 15.5, 3.4, 3.4, '#d8452f')}${eye(72.5, 15.5, 2.2)}`,
    manazuru: () => ['#c94a3a:#c98a86', `${INK}:#aab6c1`, 'fill="#fff" stroke="#cfdae2" stroke-width="1.4":fill="#7d8996" stroke="#6d7985" stroke-width="1.4"', '#2b2f33:#b4b183'].reduce((s, p) => { const i = p.indexOf(':'); return s.replaceAll(p.slice(0, i), p.slice(i + 1)); }, ART.kounotori())
      + `<path d="M57 60C62 55 66 50 65 43" stroke="#7d8996" stroke-width="7" fill="none" stroke-linecap="round"/>${el(73, 16, 6, 5.4, '#d23f30')}${eye(73, 15.5, 2.3)}`,
    iwahibari: () => song({ back: '#8d8a84', belly: '#a8a39b', wing: '#6b4a35', bar: '#f1e9dc', tail: 'mid', tailC: '#4d3a2e', leg: '#a5705c',
      inside: el(56, 76, 26, 17, '#a9583a') + '<path d="M48 68v14M57 66v18M66 68v16M75 70v12" stroke="#d9c9b8" stroke-width="2.4" stroke-linecap="round"/>' + '<path d="M66 50h14M68 55h11" stroke="#f3efe6" stroke-width="2" stroke-dasharray="2 2.4"/>', beakD: 'M80 37L92 41L80 44Z', beak: '#e0b23c' }),
    benihiwa: () => song({ back: '#a88f78', belly: '#f7f0ec', wing: '#6d5a4b', bar: '#f3e9dd', tail: 'fork', tailC: '#5c4c40', leg: '#4b4038',
      inside: el(72, 62, 13, 12, '#ee8f98') + pa('M58 22C64 12 80 14 85 30C76 26 66 26 58 30Z', '#d42f3c') + el(80, 47, 5, 5, INK) + '<path d="M44 62l4 8M50 70l4 8M46 78l4 8" stroke="#8a735f" stroke-width="2.6" stroke-linecap="round"/>', beakD: 'M80 37L89 41L80 44Z', beak: '#eec04a' }),
    oowashi: () => song({ back: '#3b2f2a', belly: '#443731', wing: '#2b2320', tail: 'mid', tailC: '#fff', leg: '#f0b52c',
      inside: el(48, 92, 22, 10, '#fff') + '<path d="M60 60l4 7M70 62l3 7M64 74l4 7M75 74l2 6" stroke="#5f4e45" stroke-width="2.6" stroke-linecap="round"/>', over: `${pa('M58 54C50 51 42 53 35 58C40 63 50 62 58 59Z', '#fff')}<path d="M57 30L75 33" stroke="#1d1816" stroke-width="3.6" stroke-linecap="round"/>`, beakD: 'M76 29C92 26 103 36 99 53C94 46 87 47 76 47Z', beak: '#f4b820' }),
    shiroharakuina: () => song({ back: '#4c565c', belly: '#fff', wing: '#3e474d', tail: 'short', tailC: '#3e474d', leg: '#b9b04a',
      inside: pa('M62 26C70 22 80 24 88 34V70H56C52 52 52 36 62 26Z', '#fff') + el(44, 90, 16, 9, '#b8602f'), beakD: 'M79 35L95 41L79 45Z', beak: '#c4bf4e', over: pa('M79 35L86 38L79 41Z', '#d8452f') }),
    sankocho: () => song({ back: '#5b3a44', belly: '#fff', wing: '#4b2f3a', tail: 'long', tailC: '#2b2430', leg: '#4a5568',
      under: `<path d="M32 70C14 70 -2 80 -14 100M32 73C18 78 6 88 -2 104" stroke="#2b2430" stroke-width="5" fill="none" stroke-linecap="round"/>${pa('M54 24L40 12L60 16Z', '#2a2638')}`, inside: pa('M40 40C44 18 60 12 86 18V60C70 64 52 62 40 54Z', '#2a2638'), over: '<circle cx="69" cy="37" r="7" fill="#58b4e6"/>', beakD: 'M79 36L93 41L79 46Z', beak: '#58b4e6' }),
    kanmuriwashi: () => song({ back: '#6e5340', belly: '#8d6c52', wing: '#4b382c', bar: '#d9c6ae', tail: 'mid', tailC: '#33281f', leg: '#edbd36',
      under: `${pa('M60 22C50 10 38 8 28 14C36 16 42 22 48 34Z', INK)}<path d="M36 14l8 8M44 12l6 9" stroke="#fff" stroke-width="2.4"/>`, inside: [[54, 66], [64, 62], [74, 66], [58, 76], [69, 75], [80, 76], [52, 86], [64, 86], [75, 86]].map(([x, y]) => el(x, y, 2.3, 2.3, '#fff')).join(''),
      over: `${pa('M74 32C80 30 86 32 89 35L86 45L76 46Z', '#f2c535')}<path d="M58 30L74 33" stroke="#33281f" stroke-width="3.4" stroke-linecap="round"/>`, beakD: 'M78 33C89 32 96 39 92 50C88 45 84 46 78 46Z', beak: '#3a3d40' }),

    /* ことりのへや。インコはくちばしが丸くまがる */
    sekisei: () => song({ back: '#6fc043', belly: '#7fce4e', wing: '#d9cf3e', tail: 'long', tailC: '#2b5f9e', leg: '#9aa3b5',
      inside: pa('M30 8H90V52C74 60 58 56 48 46Z', '#f7e04a') + '<path d="M40 40Q48 34 52 24M36 48Q48 42 56 30M36 56Q46 52 52 44" stroke="#3a3c2c" stroke-width="2.6" fill="none"/>' + el(72, 53, 4.6, 3.6, '#5a5fc0') + el(80, 56, 2, 2, INK) + el(64, 56, 2, 2, INK),
      over: `<path d="M50 59L44 64M42 62L36 69M54 65L46 71M40 71L30 72" stroke="#3a3c2c" stroke-width="3" stroke-linecap="round"/>${el(79, 34, 3.6, 2.8, '#4a7fd0')}`, beakD: 'M79 35C87 33 91 40 86 49C84 45 82 46 79 46Q75 40 79 35Z', beak: '#e6b84a' }),
    buncho: () => song({ back: '#8b98a6', belly: '#d9a9a2', wing: '#78858f', tail: 'mid', tailC: INK, leg: '#eba199',
      inside: el(70, 60, 20, 8, '#8b98a6') + pa('M34 44C44 48 62 58 86 52V8H30Z', INK) + el(66, 47, 12, 7.5, '#fff'), over: '<circle cx="69" cy="37" r="5.4" fill="#e2574c"/>', beakD: 'M77 31C88 32 95 38 97 43C90 47 84 48 77 48Z', beak: '#ea6a62' }),
    jushimatsu: () => song({ back: '#fbf6ec', belly: '#fffdf8', wing: '#8a5f43', tail: 'mid', tailC: '#6b4632', leg: '#d9a08f',
      edge: '#e4d8c4', inside: pa('M40 34C48 16 70 12 84 26L80 34C68 32 56 38 48 50Z', '#8a5f43') + el(46, 60, 12, 10, '#a87a59') + el(74, 58, 9, 6, '#b98d6c'), beakD: 'M78 33C87 34 92 39 93 43C88 46 83 47 78 46Z', beak: '#c9bcc0' }),
    kinkacho: () => song({ back: '#98a0a6', belly: '#fbf8f0', wing: '#7d7772', tail: 'mid', tailC: INK, leg: '#e8894a',
      inside: el(70, 58, 18, 9, '#c3c8cb') + '<path d="M56 54Q70 60 86 54M56 59Q70 65 86 59" stroke="#3a4144" stroke-width="1.8" fill="none"/>' + pa('M56 66Q70 72 86 65V60Q70 66 56 61Z', INK) + el(60, 45, 8.5, 7, '#e8812e') + pa('M72 40L77 40L77 54L73 53Z', '#fff') + '<path d="M72 40V53M77.5 42V54" stroke="#26312f" stroke-width="2"/>' + el(46, 82, 14, 8, '#b0592c') + [[38, 80], [45, 84], [52, 80], [54, 87]].map(([x, y]) => el(x, y, 1.8, 1.8, '#fff')).join(''),
      over: '<path d="M22 65L25 73M15 68L18 76M8 71L11 78" stroke="#fff" stroke-width="2.6"/>', beakD: 'M78 32C87 33 93 38 95 43C89 46 84 47 78 47Z', beak: '#e5482f' }),
    kanaria: () => song({ back: '#f6cf2e', belly: '#fbe36a', wing: '#e6b51f', bar: '#fff3b8', tail: 'fork', tailC: '#e0ad1c', leg: '#e0a090', beakD: 'M79 35L91 41L79 46Z', beak: '#efc3a4' }),
    kozakura: () => song({ back: '#5fb445', belly: '#8acb55', wing: '#3f9a3e', tail: 'short', tailC: '#3a8fc0', leg: '#a3a6a8',
      inside: pa('M60 12C76 12 88 24 88 44V58C74 64 60 58 58 46C58 34 56 24 60 12Z', '#f08a74') + pa('M58 14C72 12 84 20 88 32C76 26 66 26 58 30Z', '#e4452f') + el(34, 66, 10, 8, '#4aa8d8'), over: '<circle cx="69" cy="37" r="5.4" fill="#fbeee4"/>', beakD: 'M79 31C89 30 95 38 90 51C87 46 84 47 79 47Q74 39 79 31Z', beak: '#ecdcb0' }),
    okame: () => song({ back: '#a3a8ab', belly: '#b6babc', wing: '#868c90', bar: '#fff', tail: 'long', tailC: '#73797d', leg: '#7a7472',
      under: '<g fill="none" stroke="#f3dc55" stroke-width="4.6" stroke-linecap="round"><path d="M64 20C60 8 52 0 42 -4"/><path d="M58 21C54 11 46 5 36 3"/><path d="M53 24C48 16 42 12 34 11"/></g>',
      inside: pa('M50 8H90V50C76 56 62 54 54 44C50 34 48 20 50 8Z', '#f7e673') + el(63, 48, 7.4, 6.4, '#ee7a35'), beakD: 'M79 33C87 32 91 40 87 49C84 45 82 46 79 46Q74 39 79 33Z', beak: '#8e8f92' }),
    kyukancho: () => song({ back: '#25233a', belly: '#2d2b47', wing: '#1c1b2c', bar: '#fff', tail: 'short', tailC: '#1c1b2c', leg: '#f0b52c',
      inside: '<path d="M52 24C56 30 58 38 56 46" stroke="#5a4f8f" stroke-width="4" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#8478b8"/><path d="M71 45C62 50 54 46 47 36" stroke="#f5c431" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M57 48C55 53 51 54 48 51" stroke="#f5c431" stroke-width="5" stroke-linecap="round" fill="none"/>', beakD: 'M77 33C88 33 97 38 101 44C94 47 86 48 77 47Z', beak: '#f08a2c' }),
    koganemekishiko: () => song({ back: '#f8c62c', belly: '#f79a2a', wing: '#f0b81f', bar: '#5aa83e', tail: 'long', tailC: '#6f9a3a', leg: '#9a8f88',
      inside: el(66, 34, 24, 18, '#f58a26') + pa('M34 24C44 14 60 12 74 18C62 22 50 30 40 42Z', '#fbd342') + '<path d="M52 66q5 3 10 0M62 74q5 3 10 0M52 82q5 3 10 0" stroke="#fbc94a" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
      over: `${pa('M22 72C28 64 36 60 42 60C40 66 34 73 22 72Z', '#3f8f3c')}${pa('M22 72L30 68L31 73Z', '#2c5fae')}<circle cx="69" cy="37" r="6.6" fill="#fbf6ea"/>`, beakD: 'M78 31C89 30 95 39 90 52C86 46 83 47 78 47Q73 39 78 31Z', beak: '#2e2c2c' }),
    shiroharainko: () => song({ back: '#4fa33c', belly: '#fdf8ea', wing: '#3d8c36', bar: '#86c95f', tail: 'short', tailC: '#4fa33c', leg: '#e2b6a0',
      inside: pa('M32 40C46 46 62 58 88 50V8H28Z', '#fbd650') + pa('M34 40C44 40 56 38 66 26C74 24 84 26 88 30V6H28Z', '#f2913a') + el(50, 90, 15, 11, '#f6c93c'),
      over: '<circle cx="69" cy="37" r="5.8" fill="#f7d9c6"/>', beakD: 'M78 31C89 30 95 39 90 52C86 46 83 47 78 47Q73 39 78 31Z', beak: '#ecd3bb' }),
    haiiroeboshi: () => song({ back: '#959b9e', belly: '#b4b9ba', wing: '#7d8488', bar: '#a6acae', tail: 'long', tailC: '#6c7377', leg: '#4a4d50',
      under: '<g fill="none" stroke-linecap="round"><path d="M50 26C42 18 36 13 28 12M55 22C49 11 43 4 34 0M61 20C57 9 52 0 45 -6M67 20C66 10 62 2 57 -5" stroke="#8b9194" stroke-width="5"/><path d="M53 24C46 14 40 8 31 6M58 21C54 10 48 2 40 -3" stroke="#a9afb1" stroke-width="3.4"/></g>',
      inside: '<path d="M48 60q5 3 10 0M60 66q5 3 10 0M50 74q5 3 10 0M64 80q5 3 10 0" stroke="#c8cccc" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + el(75, 48, 9, 5, '#a3a99a'), beakD: 'M78 34C87 32 93 38 92 47C88 43 84 45 78 45Z', beak: '#2b2d30' }),
    yomu: () => song({ back: '#8c949b', belly: '#aab1b6', wing: '#6d757c', tail: 'mid', tailC: '#d8322b', leg: '#6d7276',
      inside: el(72, 38, 13, 11, '#f0f1f0') + '<path d="M54 60q5 5 10 0t10 0t10 0M46 68q5 5 10 0t10 0t10 0t10 0M50 76q5 5 10 0t10 0t10 0M46 30q4 5 8 0M42 40q5 5 10 0M40 50q5 5 10 0t10 2" stroke="#dfe3e5" stroke-width="2.2" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#f3e39a"/>', beakD: 'M79 30C91 29 97 39 92 54C88 47 84 48 79 48Q74 39 79 30Z', beak: '#2b2e31' }),
    kibatan: () => song({ back: '#fff', belly: '#fff', wing: '#eef1f2', tail: 'short', tailC: '#f6efc0', leg: '#6d7276',
      under: '<g fill="none" stroke="#f6cf2e" stroke-width="6" stroke-linecap="round"><path d="M66 20C62 6 52 -4 38 -8"/><path d="M60 21C54 10 44 3 31 1"/><path d="M54 24C48 16 40 11 29 11"/></g>',
      edge: '#cfdae2', inside: el(60, 48, 8, 6, '#fbf0b0'), beakD: 'M79 28C94 28 99 39 93 55C89 48 85 49 79 49Q73 38 79 28Z', beak: '#34383b' }),

    /* きたのうみ */
    oosegro: () => song({ back: '#fff', belly: '#fff', wing: '#46525e', tail: 'mid', tailC: '#fff', leg: '#e59aa6',
      edge: '#c3d0d9', over: `${pa('M28 62L4 72L8 80L34 76Z', '#eef2f5')}${pa(WING, '#46525e')}${pa('M34 61C28 65 24 69 22 72C29 75 36 76 43 74Z', INK)}<path d="M56 64C51 71 45 74 38 75" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>${el(90, 45, 2.6, 2.1, '#d8352a')}`, beakD: 'M78 34L93 36C99 38 99 45 95 49L90 47L78 46Z', beak: '#f0c23a' }),
    hojirogamo: () => duck({ tail: INK, body: '#fbfbf8', chest: '#ffffff', wing: '#23292c', head: '#1c4a3c', bill: '#2b3034', over: `<path d="M26 72C34 77 44 78 53 75M24 67C34 70 44 71 55 69" stroke="#fff" stroke-width="2.6" fill="none"/>${el(78, 49.5, 4, 4.6, '#fff')}<circle cx="76" cy="40" r="5" fill="#f4c62e"/>` }),
    shinorigamo: () => duck({ tail: '#26304a', body: '#4a6288', chest: '#3f557b', wing: '#2f4063', head: '#354a72', bill: '#93a0ae',
      over: `${pa('M20 82C30 76 46 78 56 88C46 95 28 94 20 82Z', '#a14c2d')}<path d="M60 37C63 32 69 31 74 33" stroke="#b0542f" stroke-width="3.6" fill="none" stroke-linecap="round"/>${pa('M79 32C86 37 86 46 82 53C80 47 81 39 77 33Z', '#fff')}${el(64, 46, 2.8, 2.8, '#fff')}<path d="M54 64C62 69 73 70 81 67" stroke="${INK}" stroke-width="7" fill="none"/><path d="M54 64C62 69 73 70 81 67M28 68L42 74" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>` }),
    himeu: () => ['#25373a:#1d2a30', '#fbf7ee:#1d2a30', '#efb92f:#8a4038', '#c9b26a:#a09678', '#1a4a45:#20404c', '#2f6d64:#4b6f8f'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.umiu())
      + `<path d="M62 9C60 4 56 2 52 2M59 13C55 10 51 10 48 12" stroke="#1d2a30" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M60 40C64 34 62 28 66 24" stroke="#5a4a80" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="68" cy="14" r="3.8" fill="#3f9a78"/>${eye(68, 14, 2.4)}`,
    koorigamo: () => `<path d="M22 72C8 66 -6 50 -14 32" stroke="${INK}" stroke-width="4.4" fill="none" stroke-linecap="round"/>` + duck({ tail: '#3b2f2a', body: '#f3f1ec', chest: '#3f322c', wing: '#4a3a32', head: '#fdfcf8', bill: '#2c2f33',
      over: `${el(66, 51, 7, 8.5, '#6b5446')}${pa('M88 40.5L96 43.5L95 47L88 47Z', '#ee9aa2')}<path d="M22 74C32 80 44 80 54 76" stroke="#f3f1ec" stroke-width="3" fill="none"/>` }),
    keimafuri: () => song({ back: '#292b31', belly: '#30333a', wing: '#1f2126', tail: 'short', tailC: '#1f2126', leg: '#e0392c',
      over: `${el(67, 37, 9, 6.6, '#fdfcf8', -10)}<path d="M58 40C54 43 51 45 47 45" stroke="#fdfcf8" stroke-width="3" stroke-linecap="round"/>`, beakD: 'M79 36L97 41.5L79 45Z', beak: '#17181b' }),
    umigarasu: () => song({ back: '#352d2c', belly: '#fff', wing: '#2b2525', bar: '#f4f1ea', tail: 'short', tailC: '#2b2525', leg: '#3f3a36',
      inside: el(72, 74, 22, 27, '#fff') + pa('M30 8H88V50C76 60 58 58 44 50Z', '#3a302e') + '<path d="M56 41C62 45 66 46 72 45" stroke="#584a46" stroke-width="1.8" fill="none"/>', beakD: 'M78 35L105 42L78 46Z', beak: '#1f2022' }),
    ojirowashi: () => song({ back: '#7a624c', belly: '#8a715a', wing: '#5a4637', tail: 'mid', tailC: '#fff', leg: '#f0c04a',
      inside: pa('M34 48C38 28 50 14 66 14C82 14 88 28 86 50C70 58 54 56 42 58Z', '#cbb596') + '<path d="M58 64l4 7M68 64l3 7M62 77l4 7M73 76l2 6M52 50l3 5M62 52l3 4" stroke="#5f4a39" stroke-width="2.6" stroke-linecap="round"/>', over: '<path d="M58 30L76 33" stroke="#7a624c" stroke-width="3.4" stroke-linecap="round"/><circle cx="69" cy="37" r="5" fill="#f3d565"/><path d="M52 58C46 64 40 68 32 70" stroke="#8d745b" stroke-width="2.6" fill="none" stroke-linecap="round"/>', beakD: 'M77 30C90 28 98 36 95 50C90 44 85 46 77 46Z', beak: '#f3cf58' }),

    /* まち */
    mukudori: () => song({ back: '#6f655b', belly: '#91877b', wing: '#544a42', bar: '#a79d90', tail: 'short', tailC: '#453d37', leg: '#ee9a35',
      inside: pa('M30 8H88V50C74 58 56 54 40 44Z', '#38332f') + '<path d="M62 47C68 50 76 49 82 45M64 52C70 54 76 53 80 51M74 31C78 30 81 31 83 33M72 43l8 -2" stroke="#f4f0e7" stroke-width="3.6" fill="none" stroke-linecap="round"/>', over: '<circle cx="69" cy="37" r="5" fill="#8a7d70"/>', beakD: 'M79 36L95 41L79 45Z', beak: '#f0922d' }),
    hiyodori: () => song({ back: '#8b949c', belly: '#adb3b6', wing: '#6c7379', bar: '#9aa1a7', tail: 'long', tailC: '#636a70', leg: '#4b4340',
      under: '<path d="M50 24C44 20 40 20 36 22M54 21C48 15 43 14 39 15M60 19C55 12 50 10 46 10" stroke="#8b949c" stroke-width="4" fill="none" stroke-linecap="round"/>',
      inside: '<path d="M52 24l8 6M60 20l7 6M46 32l8 5M68 20l5 5M56 62l5 4M66 60l5 4M60 72l5 4M70 72l5 4" stroke="#d5dadc" stroke-width="2.4" stroke-linecap="round"/>' + el(59, 46, 8, 5.4, '#a2583a'), beakD: 'M79 37L95 42L79 45Z', beak: '#2f3133' }),
    jobitaki: () => song({ back: '#4a4a50', belly: '#e67d2e', wing: '#332f30', tail: 'mid', tailC: '#d9682a', leg: '#2f2d2d',
      inside: el(72, 66, 24, 24, '#e67d2e') + pa('M30 42C46 46 58 38 84 32V8H30Z', '#cdd2d5') + pa('M56 40C62 32 74 30 87 32V52C78 58 64 56 57 50Z', '#1f1f22'), over: `${el(41, 65, 6, 3.8, '#fff', -32)}<circle cx="69" cy="37" r="4.8" fill="#55504e"/>`, beakD: 'M80 37L91 41L80 44Z', beak: '#1f1f22' }),
    kawarahiwa: () => song({ back: '#8d7d4b', belly: '#b3a45f', wing: '#40392b', bar: '#f5cf34', tail: 'fork', tailC: '#3a3427', leg: '#cf9888',
      inside: el(62, 30, 24, 16, '#7f8b5d') + pa('M66 34C74 32 82 33 86 36V46C78 48 70 46 66 42Z', '#66733f') + el(46, 88, 14, 7, '#f0d86a'), over: pa('M28 63L18 66L20 73L31 71Z', '#f5cf34'), beakD: 'M78 33L92 41L78 47Z', beak: '#ecc3ad' }),
    wakake: () => song({ back: '#62b63d', belly: '#93d35f', wing: '#48993a', tail: 'long', tailC: '#4aa58a', leg: '#8d8f8a',
      under: '<path d="M32 68C14 76 -2 86 -14 98" stroke="#3f97a8" stroke-width="6" stroke-linecap="round" fill="none"/>',
      inside: `<path d="M40 38C48 52 64 58 86 50" stroke="#ee7f95" stroke-width="4" fill="none"/><path d="M50 46C60 54 72 55 86 47" stroke="${INK}" stroke-width="3.6" fill="none"/>${el(56, 24, 14, 8, '#7fc48f')}`, over: '<circle cx="69" cy="37" r="5.2" fill="#f7e9d8"/>', beakD: 'M79 31C89 30 95 39 90 52C86 46 83 47 79 47Q74 39 79 31Z', beak: '#d8382f' }),
    aobazuku: () => `<path d="M42 88V95M58 88V95M36 96.5H47M53 96.5H64" stroke="#e8bb3a" stroke-width="3.4" stroke-linecap="round" fill="none"/>${pa('M36 78L42 97H58L64 78Z', '#4a382d')}
      ${pa('M50 9C73 9 82 28 80 54C79 78 69 91 50 91C31 91 21 78 20 54C18 28 27 9 50 9Z', '#5b4436')}${pa('M31 54C40 48 60 48 69 54C71 74 64 89 50 89C36 89 29 74 31 54Z', '#f4eee2')}
      <path d="M38 56v7M46 55v8M54 55v8M62 56v7M42 67v7M50 67v8M58 67v7M46 78v6M54 78v6" stroke="#6d4f3c" stroke-width="4" stroke-linecap="round"/>
      ${pa('M22 44C12 58 14 78 27 87C34 74 33 56 27 44Z', '#463429')}${pa('M78 44C88 58 86 78 73 87C66 74 67 56 73 44Z', '#463429')}${el(50, 38, 4, 7, '#d9cbb8')}
      <circle cx="37" cy="34" r="8.6" fill="#f5c92c"/><circle cx="63" cy="34" r="8.6" fill="#f5c92c"/>${eye(37, 34, 5)}${eye(63, 34, 5)}${pa('M46 39Q50 36 54 39L50 49Z', '#4a5560')}`,
    chogenbo: () => song({ back: '#ba6a3b', belly: '#f3e0bd', wing: '#ab5c31', tail: 'long', tailC: '#93a0ad', leg: '#efc036',
      inside: pa('M34 40C48 46 62 44 86 42V8H30Z', '#8f9cab') + el(76, 47, 10, 6, '#f7ead2') + '<path d="M73 41C73 47 72 51 70 56" stroke="#3c4149" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M60 62v5M67 62v5M74 62v5M58 72v5M65 72v5M72 72v5M62 81v4M69 81v4" stroke="#7d4a2c" stroke-width="2.8" stroke-linecap="round"/>',
      over: `${pa('M4 77L-3 80L0 86L8 84Z', INK)}<g fill="${INK}"><circle cx="50" cy="59" r="1.9"/><circle cx="42" cy="61" r="1.9"/><circle cx="47" cy="66" r="1.9"/><circle cx="36" cy="66" r="1.9"/><circle cx="40" cy="71" r="1.9"/><circle cx="31" cy="71" r="1.9"/></g><circle cx="69" cy="37" r="5.2" fill="#f2c62e"/>`, beakD: 'M78 34C87 33 92 39 89 49C86 44 83 45 78 45Z', beak: '#55616d' }),
    hayabusa: () => song({ back: '#5a697e', belly: '#fbf7ed', wing: '#475469', bar: '#8492a6', tail: 'mid', tailC: '#475469', leg: '#efc036',
      inside: pa('M34 40C48 44 58 40 86 34V8H30Z', '#2c3543') + pa('M60 30H76L75 44C75 52 72 57 67 57C62 56 60 44 60 30Z', '#2c3543') + el(80, 47, 6, 6, '#fff') + '<path d="M50 66q5 3 10 0t10 0t12 0M48 74q5 3 10 0t10 0t12 0M50 82q5 3 10 0t10 0t10 0" stroke="#6f7a88" stroke-width="2.4" fill="none"/>',
      over: `${pa('M78 33C82 32 84 33 86 34L84 43L78 44Z', '#f2c62e')}<circle cx="69" cy="37" r="5.2" fill="#f2c62e"/>`, beakD: 'M78 33C88 32 94 39 91 50C87 44 84 45 78 45Z', beak: '#4d5a68' }),

    ootaka: () => song({ back: '#5c6b7a', belly: '#f6f5f0', wing: '#4b5967', bar: '#8493a1', tail: 'long', tailC: '#5c6b7a', leg: '#efc036',
      inside: pa('M34 40C48 44 60 36 86 33V8H30Z', '#3b4754') + '<path d="M52 27C62 24 74 26 86 32" stroke="#f6f5f0" stroke-width="4.4" fill="none"/><path d="M58 38C64 44 74 46 84 44" stroke="#3b4754" stroke-width="5" fill="none"/><path d="M54 58q5 2 10 0t10 0t8 0M50 65q5 2 10 0t10 0t12 0M48 72q5 2 10 0t10 0t12 0M50 79q5 2 10 0t10 0t10 0" stroke="#8b969f" stroke-width="2" fill="none"/>', over: '<circle cx="69" cy="37" r="5.4" fill="#f5a92b"/>', beakD: 'M78 33C88 32 94 39 91 50C87 44 84 45 78 45Z', beak: '#46525e' }),
    konohazuku: () => owl({ body: '#a2683f', belly: '#c79064', face: '#bb8156', streak: '#6b4228', wing: '#7f4e2f', eye: '#f5c92c', foot: '#cbb39a', beak: '#5d5148', ear: ['M23 30L24 4L42 16ZM77 30L76 4L58 16Z', '#8d5733'] }),

    /* のはら */
    hibari: () => song({ back: '#b08d62', belly: '#f3e6cd', wing: '#8a6843', bar: '#d6b88b', tail: 'mid', tailC: '#6f5338', leg: '#d3a083', under: pa('M48 24L40 8L56 15L58 6L68 20Z', '#a07c52'),
      inside: '<path d="M54 30C64 26 76 28 86 32" stroke="#f3e6cd" stroke-width="3.4" fill="none"/><path d="M56 58v4M63 60v4M70 59v4M60 67v4M67 67v4M46 24l5 5M55 18l5 5M36 54l6 4" stroke="#6f5338" stroke-width="2.4" stroke-linecap="round"/>' + el(66, 45, 7, 4, '#c19a6c'), beakD: 'M79 37L93 41L79 45Z', beak: '#a58468' }),
    hoojiro: () => song({ back: '#a4663a', belly: '#c98a55', wing: '#7b4a2b', bar: '#d3a274', tail: 'long', tailC: '#5d3a25', leg: '#cf9a83',
      inside: `${pa('M40 44C52 54 72 56 86 48V8H34Z', '#fbf6ea')}${pa('M38 30C50 12 74 12 86 30C74 24 56 24 42 38Z', '#6a3f27')}<path d="M44 41C56 38 70 37 86 38" stroke="${INK}" stroke-width="5.4" fill="none"/><path d="M50 53C60 55 72 53 84 46" stroke="${INK}" stroke-width="3" fill="none"/>`, beakD: 'M79 35L92 41L79 46Z', beak: '#4a4f55' }),
    mozu: () => song({ back: '#8d9499', belly: '#e9b684', wing: '#33302f', bar: '#f5f1e8', tail: 'long', tailC: '#38332f', leg: '#4b4340',
      inside: pa('M34 42C46 46 56 38 86 34V8H30Z', '#bd6f3d') + pa('M80 44C78 54 70 56 60 53L64 45Z', '#fbf3e6') + `<path d="M50 41C60 36 72 35 86 37" stroke="${INK}" stroke-width="7" fill="none"/><path d="M52 32C62 28 74 28 86 31" stroke="#fbf3e6" stroke-width="2.6" fill="none"/>`, beakD: 'M78 34C88 33 94 38 92 47C88 43 84 45 78 45Z', beak: '#3b4046' }),
    tsugumi: () => song({ back: '#7a6148', belly: '#faf3e4', wing: '#a5643a', bar: '#d59a68', tail: 'mid', tailC: '#5a4534', leg: '#b98a6d',
      inside: pa('M34 40C48 44 58 36 86 34V8H30Z', '#5a4736') + '<path d="M54 29C64 25 76 27 87 31" stroke="#faf0dc" stroke-width="4.4" fill="none"/>' + el(64, 44, 9, 5, '#5a4736') + `<g fill="#3f342b">${[[60, 56], [68, 57], [76, 55], [56, 62], [64, 63], [72, 63], [60, 70], [68, 70], [76, 69], [64, 77], [72, 77], [57, 78]].map(([x, y]) => `<path d="M${x - 3} ${y - 2}h6l-3 5Z"/>`).join('')}</g>`, beakD: 'M79 36L95 41L79 45Z', beak: '#5b5138' }),
    kiji: () => song({ back: '#6d5a3c', belly: '#1f6b4a', wing: '#8c8f78', bar: '#c9c4a0', tail: 'long', tailC: '#a8925f', leg: '#8d8577',
      under: '<path d="M34 68C10 70 -10 78 -26 92" stroke="#a8925f" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M16 67l3 8M4 70l3 8M-8 76l4 7M-18 82l4 6" stroke="#4a3c28" stroke-width="2.8" stroke-linecap="round"/>' + pa('M48 24L34 12L54 16Z', '#1d4f47'),
      inside: pa('M38 42C50 52 70 54 86 48V8H30Z', '#1d4f6b') + pa('M44 48C56 56 72 58 86 52L84 60C70 64 54 60 42 54Z', '#2f3f8a') + '<path d="M52 66q5 4 10 0t10 0t10 0M50 75q5 4 10 0t10 0t10 0" stroke="#3f9a6c" stroke-width="2.4" fill="none"/>' + el(71, 39, 11, 10, '#d8312c'), beakD: 'M79 36C88 35 93 39 92 45C88 43 84 45 79 45Z', beak: '#d9cfae' }),
    kakkou: () => song({ back: '#85929c', belly: '#fbfaf5', wing: '#66737e', bar: '#97a4ad', tail: 'long', tailC: '#4a545d', leg: '#efc036',
      inside: pa('M34 46C46 56 72 58 86 50V8H30Z', '#98a5ae') + '<path d="M54 63q6 2 14 0t14 0M50 70q6 2 14 0t16 0M50 77q6 2 14 0t14 0M54 84q6 2 12 0t10 0" stroke="#59636b" stroke-width="2.4" fill="none"/>', over: `<circle cx="69" cy="37" r="5.6" fill="#f5c92c"/>${pa('M8 71l5 -2l1 4l-5 2ZM16 66l5 -2l1 4l-5 2Z', '#fff')}`, beakD: 'M79 36C87 36 92 39 95 43L79 45Z', beak: '#3f474e' }),
    komimizuku: () => owl({ body: '#b08a5a', belly: '#f3e4c6', face: '#ecd9b6', streak: '#7d5a38', wing: '#8a6840', eye: '#f5cf2f', foot: '#eadcc0', beak: '#3f3b38', ear: ['M38 14L40 3L47 13ZM62 14L60 3L53 13Z', '#8a6840'], rim: el(37, 34, 11, 11, '#6b4e36') + el(63, 34, 11, 11, '#6b4e36') }),
    shimaaoji: () => song({ back: '#7c3b24', belly: '#f6d13a', wing: '#5b3223', bar: '#fff', tail: 'mid', tailC: '#4b2f22', leg: '#d1a08a',
      inside: pa('M38 38C48 30 60 22 86 28V8H30Z', '#7c3b24') + pa('M58 34C66 26 78 26 88 30V48C78 54 64 52 58 44Z', '#1f1c1c') + '<path d="M44 57C56 63 70 63 84 58" stroke="#7c3b24" stroke-width="5" fill="none"/>', over: '<circle cx="69" cy="37" r="4.8" fill="#4d4543"/>', beakD: 'M79 35L92 41L79 46Z', beak: '#c79c92' }),

    /* たにがわ */
    kisekirei: () => song({ back: '#7f8d97', belly: '#f7d93c', wing: '#33383c', bar: '#f1f1ec', tail: 'long', tailC: '#2c3135', leg: '#c79a86',
      under: '<path d="M30 69L-8 86" stroke="#2c3135" stroke-width="5.4" stroke-linecap="round"/>', inside: pa('M34 44C46 48 58 40 86 38V8H30Z', '#7f8d97') + pa('M58 48C66 44 78 44 86 42V54C76 60 64 58 58 48Z', '#23272a') + '<path d="M54 30C64 26 76 28 86 32M54 47C62 45 72 45 82 43" stroke="#fff" stroke-width="3" fill="none"/>', beakD: 'M79 37L95 41L79 44Z', beak: '#2f3337' }),
    kawagarasu: () => song({ back: '#4f3527', belly: '#5d4030', wing: '#3d281d', bar: '#6f4f3b', tail: 'short', tailC: '#3d281d', leg: '#a0a4a8',
      inside: '<path d="M52 60q6 4 12 0t12 0M50 70q6 4 12 0t12 0M52 80q6 4 12 0t12 0" stroke="#76553f" stroke-width="2.2" fill="none"/>', over: '<circle cx="69" cy="37" r="5" fill="#8a6d59"/>', beakD: 'M79 37L94 41L79 44Z', beak: '#2b2421' }),
    misosazai: () => song({ back: '#7d5535', belly: '#a37a54', wing: '#5f3f27', bar: '#94694a', tail: 'none', leg: '#c0937a', under: pa('M30 70L16 40L28 38L42 60Z', '#5f3f27') + '<path d="M19 47l10 -3M23 55l10 -3" stroke="#a37a54" stroke-width="2.4"/>',
      inside: '<path d="M52 31C62 27 74 28 86 33" stroke="#d6b58e" stroke-width="3" fill="none"/><path d="M50 62l6 2M60 66l6 2M70 62l6 2M52 74l6 2M62 78l6 2M71 73l6 2M46 28l5 3M54 20l5 3M36 56l5 3" stroke="#5f3f27" stroke-width="2.4" stroke-linecap="round"/>', beakD: 'M79 37L93 41L79 44Z', beak: '#4a382c' }),
    ooruri: () => song({ back: '#1f5fc0', belly: '#fbfaf5', wing: '#174a9a', bar: '#4f93ea', tail: 'mid', tailC: '#174a9a', leg: '#3a3436',
      inside: pa('M56 34C64 30 78 32 88 34V54C78 62 60 60 50 52Z', '#1b2130') + '<path d="M46 26C54 16 66 14 76 20" stroke="#4fa0f5" stroke-width="4" fill="none" stroke-linecap="round"/>', over: '<circle cx="69" cy="37" r="4.8" fill="#4d5870"/>', beakD: 'M79 37L92 41L79 44Z', beak: '#1f2126' }),
    komadori: () => song({ back: '#b4582a', belly: '#9aa0a4', wing: '#934722', bar: '#c97844', tail: 'mid', tailC: '#c25b28', leg: '#d8a48f',
      inside: pa('M34 46C44 58 70 62 86 54V8H30Z', '#ee7a2c') + '<path d="M48 59C58 65 72 66 84 60" stroke="#3c4146" stroke-width="4.4" fill="none"/>' + el(66, 90, 16, 8, '#f3f2ee'), beakD: 'M79 37L92 41L79 44Z', beak: '#2b2a2c' }),
    yamasemi: () => song({ back: '#6f7a83', belly: '#fdfdfb', edge: '#cfdae2', wing: '#4b555d', bar: '#fff', tail: 'mid', tailC: '#59636b', leg: '#8d8a86',
      under: '<g stroke="#3b444b" stroke-width="6" stroke-linecap="round" fill="none"><path d="M46 28C38 22 34 14 34 6M54 22C48 14 46 6 48 -1M62 19C60 11 62 3 66 -3M42 36C32 32 26 26 22 18"/></g><path d="M37 16l4 -2M49 9l5 -1M62 7l5 1M29 27l4 -3M43 24l4 -3" stroke="#fff" stroke-width="3"/>',
      inside: pa('M38 38C50 26 66 26 86 32V8H30Z', '#4b555d') + '<path d="M46 29h5M56 21h5M58 28h5M68 20h5M70 27h5M35 55h5M40 49h4" stroke="#fff" stroke-width="3"/><path d="M50 52C60 58 74 58 84 52" stroke="#5d6870" stroke-width="5" stroke-dasharray="4 3" fill="none"/>', over: '<path d="M30 68l6 -4M38 70l7 -5M46 70l7 -6" stroke="#fff" stroke-width="2.6"/>', beakD: 'M78 34L108 42L78 47Z', beak: '#39424a' }),
    kumataka: () => song({ back: '#6b5240', belly: '#efe2cb', wing: '#513b2d', bar: '#8d715a', tail: 'long', tailC: '#7b6250', leg: '#eabf3c',
      under: pa('M50 24L34 10L50 16L44 4L64 18Z', '#3f2f25'), inside: pa('M34 46C46 50 56 48 66 50C74 52 80 46 86 42V8H30Z', '#5b4536') + '<path d="M72 48V60M58 60q5 3 10 0t14 0M50 68q5 3 10 0t10 0t12 0M48 76q5 3 10 0t10 0t12 0" stroke="#7d5f49" stroke-width="2.8" fill="none"/>', over: `<path d="M58 31L76 33" stroke="#3f2f25" stroke-width="3.6" stroke-linecap="round"/><circle cx="69" cy="37" r="5.2" fill="#f3b52f"/><path d="M14 71l5 7M22 67l5 7" stroke="#3f2f25" stroke-width="3"/>`, beakD: 'M77 31C90 29 97 38 94 51C89 44 85 46 77 46Z', beak: '#3e4348' }),
    shimafukuro: () => owl({ body: '#7f6549', belly: '#cbb18c', face: '#a88b68', streak: '#4c3929', wing: '#5d4733', eye: '#f7c924', foot: '#b9b4aa', beak: '#8d959c', ear: ['M20 32L10 8L30 12L44 18ZM80 32L90 8L70 12L56 18Z', '#5d4733'], bars: '<path d="M33 63h8M42 73h7M53 63h7M60 74h7M52 83h6" stroke="#8d704f" stroke-width="1.8"/>' + el(50, 52, 7, 4, '#f7f2e6') }),

    /* 伝説の鳥 */
    seiei: () => song({ back: '#2f5d86', belly: '#dfeef2', wing: '#1f8f97', bar: '#ffe9a8', tail: 'mid', tailC: '#1c6f86', leg: '#e0432f',
      under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 70C12 66 2 56 -8 56" stroke="#1f8f97"/><path d="M30 74C12 80 0 78 -12 74" stroke="#2f5d86"/></g><path d="M-8 50C-2 54 -2 60 -8 62C-16 60 -16 52 -8 50ZM-12 68C-6 71 -6 77 -12 80C-20 77 -20 71 -12 68Z" fill="#ffd257"/>',
      inside: '<path d="M44 30C54 22 68 18 84 24M42 38C50 32 56 30 62 30M42 46C50 42 54 42 58 44" stroke="#ffd257" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 66q6 5 12 0t12 0t12 0M50 76q6 5 12 0t12 0t12 0M50 86q6 5 12 0t12 0" stroke="#5fb5c4" stroke-width="2.4" fill="none"/>',
      over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M56 19C52 12 46 9 41 9" stroke="#1f8f97"/><path d="M62 18C60 9 56 4 51 1" stroke="#ffd257"/></g><path d="M80 47L100 36M91 41L93 33M88 43L96 46" stroke="#7a5534" stroke-width="3" stroke-linecap="round" fill="none"/>', beakD: 'M78 35L94 41L78 46Z', beak: '#fff' }),
    aosagibi: () => `<circle cx="46" cy="52" r="50" fill="#8fe6ff" fill-opacity=".16"/><circle cx="46" cy="52" r="38" fill="#b8f1ff" fill-opacity=".22"/>`
      + ['#93a3b0:#7fd4f2', '#6d7c8a:#4aa9e0', '#f3f5f5:#eafcff', '#e8eced:#c9f4ff', '#e0a83a:#ffe28a', '#8a7a52:#5f8fc0', INK + '" stroke-width="4:#3f86d8" stroke-width="4'].reduce((s, p) => s.replaceAll(...p.split(':')), ART.aosagi())
      + '<g fill="#d9f8ff"><path d="M8 40q-6 -8 0 -16q6 8 0 16ZM88 62q-5 -7 0 -14q5 7 0 14ZM26 30q-4 -6 0 -11q4 5 0 11Z" fill="#6fd0ff" fill-opacity=".85"/></g>',
    kankucho: () => song({ back: '#8fbfe8', belly: '#f4fbff', wing: '#5b8fd0', bar: '#fff', tail: 'long', tailC: '#5b8fd0', leg: '#7a88b8',
      under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C10 66 0 58 -10 48" stroke="#b9dcf5"/><path d="M30 74C12 84 0 90 -12 92" stroke="#9a9be0"/></g>',
      inside: el(66, 46, 16, 9, '#f4fbff') + '<path d="M66 62v16M59 66l14 8M73 66l-14 8" stroke="#8fbfe8" stroke-width="2.6" stroke-linecap="round"/>',
      over: `${pa('M54 21L40 4L60 14L58 -4L68 13L76 0L74 20Z', '#d5efff')}<path d="M48 11L57 19M59 3L63 18M74 7L70 19" stroke="#8fbfe8" stroke-width="1.6"/>${pa('M-10 41L-4 48L-10 55L-16 48ZM-12 85L-6 92L-12 99L-18 92Z', '#e9f8ff')}`, beakD: 'M79 36L91 41L79 45Z', beak: '#4c5f94' }),
    aoitori: () => `<circle cx="54" cy="54" r="50" fill="#a9d8ff" fill-opacity=".2"/>` + song({ back: '#2f7fe0', belly: '#bfe3ff', wing: '#1f5fc4', bar: '#fff3b0', tail: 'mid', tailC: '#1f5fc4', leg: '#7a86b0',
      under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C12 66 -2 56 -8 42C-10 34 0 32 1 40" stroke="#5aa8f5"/><path d="M30 74C12 82 -4 80 -12 70C-16 62 -6 58 -3 66" stroke="#2f7fe0"/></g>',
      inside: el(74, 50, 9, 6, '#dff1ff') + '<path d="M56 68q5 5 10 0t10 0t10 0M54 78q5 5 10 0t10 0t10 0" stroke="#7dbdf5" stroke-width="2.4" fill="none"/>',
      over: '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M60 19C56 8 48 4 42 8" stroke="#5aa8f5"/><path d="M66 18C66 6 58 -2 50 0" stroke="#2f7fe0"/></g><path d="M94 14l3 7l7 3l-7 3l-3 7l-3 -7l-7 -3l7 -3ZM12 22l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2ZM98 70l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2Z" fill="#ffe27a"/>', beakD: 'M79 36L91 41L79 45Z', beak: '#f2b63c' }),
    furi: () => `<circle cx="50" cy="52" r="50" fill="#a9f0e2" fill-opacity=".16"/>` + song({ back: '#2f4a6b', belly: '#dcecf3', wing: '#223654', bar: '#8fe6d6', tail: 'mid', tailC: '#223654', leg: '#e8b93e',
      under: '<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M30 68C12 64 0 54 -8 42" stroke="#7fd6c2"/><path d="M30 73C12 78 -2 74 -14 66" stroke="#8a86d8"/></g>',
      inside: pa('M34 48C38 28 50 14 66 14C58 28 56 44 44 58Z', '#6f93b8') + '<path d="M50 62q5 5 10 0t10 0t12 0M48 71q5 5 10 0t10 0t12 0M50 80q5 5 10 0t10 0t10 0" stroke="#7fa9c4" stroke-width="2.6" fill="none"/>', beakD: 'M77 30C92 27 101 38 97 53C92 46 86 47 77 46Z', beak: '#f0bd3e',
      over: '<path d="M57 29L76 33" stroke="#16243a" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M54 21C46 14 40 13 33 15" stroke="#7fd6c2"/><path d="M58 19C52 9 46 6 38 5" stroke="#dcecf3"/><path d="M64 18C61 8 57 3 50 -1" stroke="#8a86d8"/></g><circle cx="69" cy="37" r="5" fill="#ffe08a"/>' }),
    yatagarasu: () => `<circle cx="50" cy="50" r="49" fill="#ffd05a" fill-opacity=".28"/><circle cx="50" cy="50" r="38" fill="#ffb63d" fill-opacity=".3"/><path d="M70 82V95M65 97H76" stroke="#e8b23a" stroke-width="2.6" stroke-linecap="round"/>` + song({ back: '#23222d', belly: '#2d2b39', wing: '#16151d', bar: '#f0bd45', tail: 'mid', tailC: '#16151d', leg: '#e8b23a',
      inside: '<path d="M46 36C52 26 62 22 72 24" stroke="#6a5a8f" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 78q6 5 12 0t12 0" stroke="#f0bd45" stroke-width="2.4" fill="none"/>', beakD: 'M76 30C88 29 97 36 98 47C91 43 85 47 77 48Z', beak: '#121117',
      over: `<circle cx="69" cy="37" r="5.2" fill="#f0bd45"/>${pa('M60 20l3 -9l4 7l5 -8l1 9l7 -5l-3 9Z', '#f0bd45')}` }),
    kinkei: () => `<circle cx="50" cy="50" r="49" fill="#ffe27a" fill-opacity=".3"/><g fill="none" stroke-linecap="round" stroke-width="6.5"><path d="M30 66C10 62 0 44 4 24" stroke="#f2a81d"/><path d="M30 70C6 72 -8 56 -8 38" stroke="#ffd34d"/><path d="M32 74C12 82 -4 76 -12 60" stroke="#d9791e"/></g>` + song({ back: '#f2b524', belly: '#ffd75a', wing: '#d98a1c', bar: '#fff0a8', tail: 'none', leg: '#c9762b',
      under: pa('M50 24C46 12 54 8 58 15C58 4 68 4 69 14C74 5 83 10 79 22Z', '#e0392c'), inside: '<path d="M40 44C46 56 52 60 60 62M48 42C54 54 62 58 70 58" stroke="#f59a1f" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M54 72q5 4 10 0t12 0M54 81q5 4 10 0t10 0" stroke="#f0a92a" stroke-width="2.6" fill="none"/>' + el(71, 40, 8, 7, '#ee5a3c'), beakD: 'M79 36C88 35 94 40 93 46L79 45Z', beak: '#f7ecc0', over: pa('M80 46C87 49 88 58 82 60C77 58 77 50 80 46Z', '#e0392c') }),
    nue: () => `<circle cx="52" cy="46" r="48" fill="#cfc3ff" fill-opacity=".2"/><path d="M78 2A30 30 0 1 0 98 44A24 24 0 0 1 78 2Z" fill="#ffe9a3" fill-opacity=".55"/><path d="M30 70C12 74 -2 66 -4 52C-5 42 4 38 9 44" stroke="#4c6b4a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M20 72l2 -5M8 69l3 -4M-3 60l5 -2" stroke="#d8c25c" stroke-width="2.6"/><circle cx="8" cy="43" r="1.6" fill="#ffe08a"/>` + song({ back: '#a77a35', belly: '#f3e3bd', wing: '#6b4a28', bar: '#e9bd5c', tail: 'none', leg: '#b78a78',
      inside: `<g fill="none" stroke="#2c2230" stroke-width="2.8" stroke-linecap="round">${[[46, 22], [56, 17], [66, 18], [50, 32], [60, 27], [44, 42], [54, 42], [36, 52], [54, 60], [64, 58], [74, 58], [58, 69], [68, 69], [77, 67], [56, 79], [66, 79], [74, 77]].map(([x, y]) => `<path d="M${x - 4} ${y}q4 5 8 0"/>`).join('')}</g>`, over: '<circle cx="69" cy="37" r="5.6" fill="#b69bff"/><g fill="none" stroke="#5a4a8c" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M28 96q8 -6 16 0t16 0t16 0"/><path d="M38 101q7 -4 14 0t14 0"/></g>', beakD: 'M79 36L95 41L79 45Z', beak: '#4b4038' }),
    rokku: () => song({ back: '#8f3f2a', belly: '#e0a052', wing: '#5f2a22', bar: '#f4c452', tail: 'mid', tailC: '#5f2a22', leg: '#f0b72f',
      inside: pa('M34 48C38 28 50 14 66 14C58 30 56 46 44 60Z', '#f0b840') + '<path d="M52 62q5 5 10 0t10 0t10 0M48 71q5 5 10 0t10 0t10 0t10 0M50 80q5 5 10 0t10 0t10 0" stroke="#b56a2e" stroke-width="2.6" fill="none"/>', beakD: 'M77 31C92 28 101 38 97 53C92 46 86 46 77 46Z', beak: '#3d3431',
      over: `${pa('M77 31C82 29 87 30 90 33L87 45L77 46Z', '#f4c03a')}<path d="M58 29L76 33" stroke="#4a1f18" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M54 21C46 14 40 13 33 15" stroke="#c9502f"/><path d="M58 19C52 9 46 6 38 5" stroke="#f0b840"/><path d="M64 18C61 8 57 3 50 -1" stroke="#c9502f"/></g>` }),
  };

  // ひなの [体, おなか, くちばし]
  const CHICK = { suzume: ['#b98a63', '#eddcc3'], mejiro: ['#b5c96a', '#f0ecd0'], shijukara: ['#8d9c96', '#f4f1dc'], tsubame: ['#5d6f94', '#f6ece0'],
    karasu: ['#3d4049', '#6b6f7b'], dobato: ['#c9b36a', '#efe2b0'], kijibato: ['#b08f72', '#e6d2ba'], onaga: ['#8b8f98', '#eeeae4'],
    uguisu: ['#a3a279', '#e8e4cd'], yamagara: ['#8c97a4', '#e2a77e'], sekirei: ['#8a949b', '#f7f7f4'], ruribitaki: ['#8a8f72', '#f0dfc0'],
    kawasemi: ['#4fa9b5', '#f3b07a'], shimaenaga: ['#e9e4e2', '#fff'], oshidori: ['#a07f58', '#f3e3ba'], fukuro: ['#cfc5b8', '#f3eee6'],
    raicho: ['#c9a873', '#f5e8c8'], tancho: ['#c98d55', '#efd3a6'], toki: ['#c9bdb8', '#f7e6df'], inuwashi: ['#e9e6e1', '#fff'], houou: ['#f58a4b', '#ffe08a'],
    umineko: ['#c9b89c', '#f1e8d6'], chidori: ['#c2a47c', '#fff'], isohiyo: ['#7f92a8', '#d9b9a4'], aosagi: ['#a9b4bd', '#f0f2f2'], umiu: ['#5a5250', '#8d8480'],
    miyakodori: ['#8e867c', '#f6f3ec'], misago: ['#a3886b', '#efe4d2'], etopirika: ['#55565b', '#8a8b90'],
    magamo: ['#8d7440', '#f0dc92'], kaitsuburi: ['#6d5d52', '#d9cbb8'], yoshikiri: ['#b7a27c', '#efe4c8'], ooban: ['#3f4246', '#d9684a'], ohakucho: ['#cfd4d8', '#fff'], kounotori: ['#e6e8ea', '#fff'],
    uso: ['#a5988c', '#e2d6c8'], hoshigarasu: ['#7b6152', '#cdbcab'], kikuitadaki: ['#a8b07a', '#eeebd6'], ginzanmashiko: ['#c08a6c', '#ecd6c0'], kumagera: ['#4a4d50', '#8d9093'], shirofukuro: ['#c9ced3', '#f4f6f8'],
    shirogashira: ['#a2a68c', '#f1efe2'], kinbato: ['#9a7a66', '#dcc4b0'], akahige: ['#c08a62', '#f0dcc4'], akashobin: ['#d08a64', '#f6d2a8'], rurikakesu: ['#6f6a90', '#c99a88'], yanbarukuina: ['#33343a', '#6d6e74'],
    seiei: ['#7fb3c4', '#eef6f4'], aosagibi: ['#9fdcf2', '#f0fcff'], kankucho: ['#b9d6f0', '#fff'], rokku: ['#c98a5a', '#f6dca8'],
    yurikamome: ['#c4b497', '#f3ead8'], koajisashi: ['#d2c09c', '#fbf6ea'], ahoudori: ['#6b5d54', '#a09084'], tageri: ['#a58a5e', '#fff'], seitakashigi: ['#c0ab88', '#fff'], manazuru: ['#c79a68', '#f0dcb8'],
    iwahibari: ['#9a8a7c', '#d8c4b0'], benihiwa: ['#b39c86', '#f0e2d4'], oowashi: ['#cfc9c2', '#eeebe6'], shiroharakuina: ['#2e3234', '#5a5f62'], sankocho: ['#7d6470', '#f0e8e4'], kanmuriwashi: ['#d8cbb8', '#fbf5ea'],
    sekisei: ['#a5cf6a', '#f0eca0'], buncho: ['#a59c98', '#ecdcd4'], jushimatsu: ['#c9a88c', '#fbf4e8'], kinkacho: ['#a8a39c', '#f2ece0'], kanaria: ['#f2d766', '#fdf3bc'], kozakura: ['#8fc070', '#f2c8a8'],
    okame: ['#d6d3b4', '#f7efa8'], kyukancho: ['#4c4a5c', '#86849a'], koganemekishiko: ['#c9cf6a', '#f3e39a'], shiroharainko: ['#c9d79a', '#fbf4dc'], haiiroeboshi: ['#a9a59f', '#d9d6d0'], yomu: ['#b3b8bc', '#e6e8e9'], kibatan: ['#f2ecc8', '#fffdf0'], aoitori: ['#8fc4f5', '#eaf6ff'],
    oosegro: ['#c2b7a6', '#efe8dc'], hojirogamo: ['#5c5450', '#f1ece4'], shinorigamo: ['#6f665f', '#ece6dc'], himeu: ['#4d4a4c', '#7f7c7e'], koorigamo: ['#6b5a4e', '#f4efe6'], keimafuri: ['#4a4a50', '#77777e'], umigarasu: ['#55504f', '#f1eeea'], ojirowashi: ['#b7a78f', '#dccfb8'], furi: ['#7fa3c4', '#e6f4f6'],
    mukudori: ['#a2968a', '#d3c9bc'], hiyodori: ['#a49c94', '#d8d2ca'], jobitaki: ['#a58a70', '#ecd2b4'], kawarahiwa: ['#b0a272', '#e6dcae'], wakake: ['#a6d47e', '#d8efb4'], aobazuku: ['#c9bcae', '#f2ece2'], chogenbo: ['#e8ddcf', '#fbf6ee'], hayabusa: ['#dcdcdc', '#fbfbf9'], yatagarasu: ['#4b4860', '#f0cf7a'],
    ootaka: ['#e6e3dc', '#fbfaf6'], konohazuku: ['#d8c2ac', '#f0e2d0'],
    hibari: ['#c7ab82', '#f1e4cb'], hoojiro: ['#b18b68', '#e9d1b2'], mozu: ['#b99a80', '#f0dcc4'], tsugumi: ['#a08a72', '#efe3cf'], kiji: ['#b39468', '#eedcb4'], kakkou: ['#7e858b', '#d3d6d6'], komimizuku: ['#cdb48e', '#f1e4ca'], shimaaoji: ['#b08e62', '#f3e2a4'], kinkei: ['#ffd95e', '#fff2b8'],
    kisekirei: ['#9da5a8', '#f5e9a4'], kawagarasu: ['#7c6a5e', '#b8a99d'], misosazai: ['#96745a', '#cdb193'], ooruri: ['#8b8f9a', '#e8e2d8'], komadori: ['#a57a5c', '#e2c3a4'], yamasemi: ['#a5adb3', '#f3f5f5'], kumataka: ['#e3dccf', '#fbf8f0'], shimafukuro: ['#c9b9a2', '#eee4d2'], nue: ['#8b7a9c', '#e8d8b4'] };
  function chick(id) {
    const [a, b] = CHICK[id];
    return `${legs('#d99a4a', 88)}${pa('M26 72L14 70L20 80Z', a)}
      <path d="M52 30C76 30 84 48 82 66C80 84 68 91 52 91C34 91 22 82 22 66C22 46 32 30 52 30Z" fill="${a}"/>
      <path d="M50 31C46 26 46 22 49 18M54 30C54 25 56 22 60 20" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${el(62, 72, 18, 17, b)}${pa('M46 64C36 62 30 68 27 76C38 82 48 76 49 68Z', 'rgba(38,49,47,.18)')}
      ${pa('M78 50L90 54L78 60Z', '#eda53c')}${eye(68, 50, 4.6)}${el(62, 60, 4, 2.6, 'rgba(235,110,90,.4)')}`;
  }

  // 飛ぶときだけ見える、広げた翼 [色, x, y]
  const FLAP = { suzume: ['#7d5233'], mejiro: ['#7f9c2c'], shijukara: ['#6f8797'], tsubame: ['#1c3158'], uguisu: ['#6f7046'], karasu: ['#181a21'], dobato: ['#bcc6d0'], kijibato: ['#5e4c41'], onaga: ['#6fa3d8'], yamagara: ['#64748b'],
    sekirei: ['#39434c'], ruribitaki: ['#1f55a0'], kawasemi: ['#0c7187'], shimaenaga: ['#5c4d4b'], oshidori: ['#6b4a35', -4, 10], fukuro: ['#725a45', 0, -4],
    raicho: ['#dce5ec'], tancho: ['#f4f7f8', -8, -2], toki: ['#f6b8a2', -8, 0], inuwashi: ['#432e22'], houou: ['#f7a21f'],
    umineko: ['#6d7a86'], chidori: ['#8f7352'], isohiyo: ['#28405f'], aosagi: ['#6d7c8a', -8, 0], umiu: ['#1d2a2c', -4, 6], miyakodori: ['#23282b'], misago: ['#3f2f23'], etopirika: ['#1b1e22'],
    magamo: ['#9a9186', -4, 10], kaitsuburi: ['#513f34', -4, 10], yoshikiri: ['#7f6c4c'], ooban: ['#25292c', -4, 10], ohakucho: ['#f3f7fa', -6, 4], kounotori: ['#2b2f33', -6, 2],
    uso: ['#2b3036'], hoshigarasu: ['#22262c'], kikuitadaki: ['#4d5238'], ginzanmashiko: ['#3a3538'], kumagera: ['#1a1d20'], shirofukuro: ['#e2e9ef', 0, -4],
    shirogashira: ['#8f9a4c'], kinbato: ['#1f8a52'], akahige: ['#a94d1f'], akashobin: ['#b8402a'], rurikakesu: ['#26409a'], yanbarukuina: ['#5f5a3a'],
    seiei: ['#1f8f97'], aosagibi: ['#4aa9e0', -8, 0], kankucho: ['#5b8fd0'], rokku: ['#5f2a22'],
    yurikamome: ['#b4c0cb'], koajisashi: ['#a3b1bd'], ahoudori: ['#33383d'], tageri: ['#27594a'], seitakashigi: ['#26312f', -8, -8], manazuru: ['#7d8996', -6, 2],
    iwahibari: ['#6b4a35'], benihiwa: ['#6d5a4b'], oowashi: ['#2b2320'], shiroharakuina: ['#3e474d'], sankocho: ['#4b2f3a'], kanmuriwashi: ['#4b382c'],
    sekisei: ['#d9cf3e'], buncho: ['#78858f'], jushimatsu: ['#8a5f43'], kinkacho: ['#7d7772'], kanaria: ['#e6b51f'], kozakura: ['#3f9a3e'], okame: ['#868c90'], kyukancho: ['#1c1b2c'], koganemekishiko: ['#f0b81f'], shiroharainko: ['#3d8c36'], haiiroeboshi: ['#7d8488'], yomu: ['#6d757c'], kibatan: ['#eef1f2'], aoitori: ['#1f5fc4'],
    oosegro: ['#46525e'], hojirogamo: ['#23292c', -4, 10], shinorigamo: ['#2f4063', -4, 10], himeu: ['#20303a', -4, 6], koorigamo: ['#4a3a32', -4, 10], keimafuri: ['#1f2126'], umigarasu: ['#2b2525'], ojirowashi: ['#5a4637'], furi: ['#223654'],
    mukudori: ['#544a42'], hiyodori: ['#6c7379'], jobitaki: ['#332f30'], kawarahiwa: ['#40392b'], wakake: ['#48993a'], aobazuku: ['#463429', 0, -4], chogenbo: ['#ab5c31'], hayabusa: ['#475469'], yatagarasu: ['#16151d'],
    ootaka: ['#4b5967'], konohazuku: ['#7f4e2f', 0, -4],
    hibari: ['#8a6843'], hoojiro: ['#7b4a2b'], mozu: ['#33302f'], tsugumi: ['#a5643a'], kiji: ['#8c8f78'], kakkou: ['#66737e'], komimizuku: ['#8a6840', 0, -4], shimaaoji: ['#5b3223'], kinkei: ['#d98a1c'],
    kisekirei: ['#33383c'], kawagarasu: ['#3d281d'], misosazai: ['#5f3f27'], ooruri: ['#174a9a'], komadori: ['#934722'], yamasemi: ['#4b555d'], kumataka: ['#513b2d'], shimafukuro: ['#5d4733', 0, -4], nue: ['#6b4a28'] };
  const flap = (id) => { const [c, x = 0, y = 0] = FLAP[id]; return `<g transform="translate(${x} ${y})"><path class="flap" d="M60 56C58 32 42 8 12 -2C6 18 14 46 38 62Z" fill="${c}"/></g>`; };

  // フクロウは正面向きなので、体の後ろに左右の翼を広げる
  const half = `<g class="spread">${pa('M32 42C16 28 -10 24 -34 32C-41 35 -40 41 -34 42C-39 46 -36 51 -30 50C-33 55 -28 59 -22 57C-23 62 -17 65 -12 62C-10 67 -4 68 0 65C6 70 22 70 32 66Z', '#725a45')}
    ${pa('M32 42C16 28 -10 24 -34 32C-20 34 2 40 14 52C20 56 28 56 32 54Z', '#957b61')}<path d="M-24 40C-22 45 -20 49 -17 53M-12 41C-9 47 -7 52 -5 58M2 45C5 50 7 55 9 62" stroke="#c9b79c" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
  const spread = `${half}<g transform="matrix(-1 0 0 1 100 0)">${half}</g>`;
  const OWLS = { aobazuku: ['#463429', '#5b4436'], konohazuku: ['#7f4e2f', '#a2683f'], komimizuku: ['#8a6840', '#b08a5a'], shimafukuro: ['#5d4733', '#7f6549'] };
  const adult = (id, wings) => (!wings ? ART[id]() : OWLS[id] ? spread.replaceAll('#725a45', OWLS[id][0]).replaceAll('#957b61', OWLS[id][1]) + ART[id]() : id === 'fukuro' ? spread + ART[id]() : id === 'shirofukuro' ? spread.replaceAll('#725a45', '#e2e9ef').replaceAll('#957b61', '#f8fafc').replaceAll('#c9b79c', '#a9b4bd') + ART[id]() : ART[id]() + flap(id));

  function bird(id, stage = 2, wings = false) {
    const inner = stage === 0 ? `<g transform="translate(16 32) scale(.68)">${chick(id)}${wings ? flap(id) : ''}</g>`
      : stage === 1 ? `<g transform="translate(9 17.5) scale(.82)">${adult(id, wings)}</g>` : adult(id, wings);
    return `<svg class="bird" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  }
  const eggShape = 'M50 12C68 12 82 40 82 62C82 82 68 94 50 94C32 94 18 82 18 62C18 40 32 12 50 12Z';
  function egg(e) {
    return `<svg class="egg" viewBox="0 0 100 100" aria-hidden="true">${pa(eggShape, e.color)}
      ${[[38, 40, 5], [60, 32, 4], [66, 56, 6], [44, 64, 4], [30, 66, 4], [56, 80, 5]].map(([x, y, r]) => el(x, y, r, r * 0.8, e.spot, 20)).join('')}
      <path d="M32 46C35 34 40 26 46 22" stroke="#fff" stroke-opacity=".65" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  }
  const nest = `<svg class="nest-svg" viewBox="0 0 100 50" aria-hidden="true"><path d="M6 14H94C94 38 74 48 50 48C26 48 6 38 6 14Z" fill="#8d6238"/>
    <g fill="none" stroke-linecap="round" stroke-width="3"><path d="M2 14C30 22 70 22 98 13" stroke="#b98a52"/><path d="M10 25C36 34 66 32 92 23" stroke="#6d4826"/><path d="M20 37C42 42 62 42 82 35" stroke="#b98a52"/><path d="M8 18L28 34M90 18L68 38M46 20L60 44" stroke="#a37542"/></g></svg>`;

  /* えさ台。1: 台だけ 2: 屋根つき 3: 木の実の飾りつき */
  const feederStage = (lv) => (lv >= 10 ? 3 : lv >= 5 ? 2 : lv >= 1 ? 1 : 0);
  const acorn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-4 0C-4 5 -1 8 0 8.5C1 8 4 5 4 0Z', '#c67a35')}${pa('M-5 0C-5 -4 -3 -5 0 -5S5 -4 5 0Z', '#6f4a2a')}</g>`;
  const fish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-9 0C-5 -6 4 -6 8 0C4 6 -5 6 -9 0Z', '#7fa9c4')}${pa('M6 0L13 -5V5Z', '#5f8ba8')}<circle cx="-5" cy="-1" r="1.1" fill="${INK}"/></g>`;
  const berry = (c) => (x, y, s = 1) => `<circle cx="${x}" cy="${y}" r="${4.6 * s}" fill="${c}"/><circle cx="${x - 1.4 * s}" cy="${y - 1.4 * s}" r="${1.3 * s}" fill="#fff" fill-opacity=".7"/>`;
  const millet = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(28)">${[[0, -7], [-2.6, -3], [2.6, -3], [-2.8, 1.4], [2.8, 1.4], [0, 5], [0, -1]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.9" fill="#e9bf55" stroke="#c4933a" stroke-width=".7"/>`).join('')}</g>`;
  /* 場所ごとに、屋根の色とのせる物がちがう */
  const bread = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${pa('M-7 6V-1C-10 -3 -8 -8 -3 -7H3C8 -8 10 -3 7 -1V6Z', '#b9783c')}${pa('M-5 4V-2C-7 -3 -6 -6 -3 -5H3C6 -6 7 -3 5 -2V4Z', '#f3d9a4')}</g>`;
  const FEEDER = [['#a8483a', '#c25b48', acorn], ['#2c668f', '#4a90bf', fish], ['#4f7040', '#6f9455', fish], ['#cddbe6', '#f3f8fc', berry('#cf3f3a')], ['#c9742c', '#eda03f', berry('#f0a02c')], ['#cf7f8f', '#efaab5', millet], ['#34557c', '#6a93bd', fish], ['#5b5f78', '#8c90ad', bread], ['#9a7b2f', '#cfae4e', millet], ['#3f6357', '#648f7e', berry('#c8452f')]];
  function feeder(st, area = 0) {
    const [r1, r2, food] = FEEDER[area], sea = food === fish;
    const roof = `${pa('M20 45H25V84H20ZM75 45H80V84H75Z', '#8d6238')}${pa('M50 14L98 44L92 50H8L2 44Z', r1)}${pa('M50 14L98 44H2Z', r2)}
      <path d="M14 44L50 21L86 44M32 44L50 32L68 44" stroke="${r1}" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
    const deco = `<path d="M12 50Q31 66 50 53Q69 66 88 50" stroke="#5b7d3f" stroke-width="2.5" fill="none"/>${food(24, 61)}${food(38, 61)}${food(62, 61)}${food(76, 61)}
      ${el(50, 11, 5, 5, '#f4b92f')}`;
    const pile = st === 1 ? pa('M32 85Q50 74 68 85Z', '#c99a55') : pa('M24 85Q38 71 50 73Q64 69 76 85Z', '#c99a55');
    const nuts = [[42, 79], [56, 80], ...(st > 1 ? [[34, 80], [49, 75], [66, 79]] : [])].map(([x, y]) => food(x, y, sea ? 1 : 0.8)).join('');
    return `<svg viewBox="0 0 100 135" aria-hidden="true">${pa('M45 90H55V134H45Z', '#76502f')}${pa('M45 90H49V134H45Z', '#8d6238')}<path d="M47 108L30 92M53 108L70 92" stroke="#76502f" stroke-width="4" stroke-linecap="round"/>
      ${st > 1 ? roof : ''}${pile}${nuts}${pa('M8 83H92V93H8Z', '#a37542')}${pa('M8 83H92V86H8Z', '#c39456')}${st > 2 ? deco : ''}</svg>`;
  }

  const NUT = '<svg class="nut" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10C5 17 9 21 12 22C15 21 19 17 19 10Z" fill="#c67a35"/><path d="M3 10C3 5 7 3 12 3S21 5 21 10Q12 13 3 10Z" fill="#6f4a2a"/><path d="M12 4V1" stroke="#6f4a2a" stroke-width="2" stroke-linecap="round"/></svg>';

  /* 庭の背景 800×600 */
  const leaf = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const tuft = (x, y) => `<path d="M${x} ${y}q-4 -14 -10 -18M${x} ${y}q0 -16 2 -24M${x} ${y}q5 -12 12 -16" class="tuft"/>`;
  const SCENE = `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true">
    <g class="stars">${[[60, 50], [140, 110], [230, 40], [330, 80], [420, 30], [520, 95], [300, 150], [90, 210], [450, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>
    <circle class="sun" cx="120" cy="96" r="38"/>
    <g class="cloud"><path d="M210 96a24 24 0 0 1 44-14a30 30 0 0 1 56 8a20 20 0 0 1 4 40H216a18 18 0 0 1-6-34Z"/></g>
    <path class="hill1" d="M0 400C120 300 240 330 340 380C470 300 620 310 800 390V600H0Z"/>
    <path class="hill2" d="M0 430C160 380 300 420 430 410C580 390 700 400 800 420V600H0Z"/>
    <path class="ground" d="M0 455C200 430 500 440 800 450V600H0Z"/>
    <ellipse class="pond-edge" cx="150" cy="545" rx="168" ry="44"/><ellipse class="pond" cx="150" cy="545" rx="154" ry="36"/>
    <path class="ripple" d="M60 552h44M190 566h58M200 530h36"/>
    <g class="bark"><path d="M632 600C652 480 640 300 652 60H706C708 240 706 440 742 600Z"/>
      <path d="M662 236C560 214 330 212 40 186C36 186 36 196 40 198C320 236 540 244 662 282Z"/>
      <path d="M662 372C540 352 300 356 40 334C36 334 36 344 40 346C300 386 540 386 662 418Z"/>
      <path d="M696 206C730 200 760 184 796 184V200C764 204 740 226 700 246Z"/></g>
    ${leaf(610, 30, 74, 'l1')}${leaf(700, 10, 96, 'l1')}${leaf(780, 60, 70, 'l1')}${leaf(660, 70, 50, 'l2')}${leaf(745, 90, 40, 'l2')}${leaf(560, 10, 48, 'l2')}
    ${leaf(34, 184, 20, 'l2')}${leaf(20, 200, 14, 'l1')}${leaf(34, 334, 20, 'l2')}${leaf(18, 348, 14, 'l1')}${leaf(612, 366, 15, 'l2')}${leaf(622, 226, 14, 'l1')}
    ${tuft(350, 505)}${tuft(560, 500)}${tuft(770, 500)}${tuft(500, 590)}${tuft(24, 500)}
    <g class="flowers">${[[395, 520], [600, 482], [385, 592], [500, 510], [775, 590], [40, 592]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${i % 2 ? '#f6c945' : '#f08ba0'}"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('')}</g>
  </svg>`;
  /* うみべの背景。左のはしは庭の右はしとつながる */
  const SEA = `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true">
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
  </svg>`;
  const wrap = (s) => `<svg class="scenery" viewBox="0 0 800 600" aria-hidden="true"><g class="stars">${[[90, 50], [190, 120], [290, 40], [390, 90], [500, 50], [610, 130], [720, 60], [440, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>${s}</svg>`;
  const cloud = (x, y, s = 1) => `<g class="cloud" transform="translate(${x} ${y}) scale(${s})"><path d="M10 26a24 24 0 0 1 44-14a30 30 0 0 1 56 8a20 20 0 0 1 4 40H16a18 18 0 0 1-6-34Z"/></g>`;
  const reeds = (list) => list.map(([x, y, b, spike]) => `<path d="M${x + b} 600Q${x + b * 0.4} ${(y + 600) / 2} ${x} ${y}" class="stem"/>${spike ? `<rect x="${x - 6}" y="${y - 4}" width="12" height="42" rx="6" fill="#7b4f30"/><path d="M${x} ${y - 4}v-14" class="stem"/>` : ''}<path d="M${x + b * 0.7} 520Q${x + b * 0.5 - 30} 450 ${x + b * 0.4 - 46} 428Q${x + b * 0.5 - 12} 450 ${x + b * 0.7} 520ZM${x + b * 0.8} 540Q${x + b * 0.5 + 34} 470 ${x + b * 0.4 + 52} 452Q${x + b * 0.5 + 18} 480 ${x + b * 0.8} 540Z" class="l1"/>`).join('');
  /* しつげん：沼、木道、ガマ */
  const MARSH = wrap(`${cloud(300, 60)}${cloud(90, 130, 0.7)}
    <path class="hill1" d="M0 372C120 330 260 320 400 352C540 316 680 320 800 352V600H0Z"/><path class="hill2" d="M0 402C180 376 420 392 800 384V600H0Z"/><path class="ground" d="M0 428C240 416 560 424 800 420V600H0Z"/>
    <path class="pond-edge" d="M0 462C120 440 420 444 560 466C660 486 640 540 540 556C360 574 120 572 0 560Z"/><path class="pond" d="M0 472C120 452 410 456 540 474C630 492 610 532 520 544C350 560 120 558 0 548Z"/>
    <path class="ripple" d="M220 482h52M330 536h60M430 500h44M120 520h40M260 508h34"/>
    ${[[300, 470], [500, 522], [210, 542]].map(([x, y]) => `<path d="M${x} ${y}l-20 -6a20 8 0 1 0 40 6Z" class="l2"/>`).join('')}<circle cx="318" cy="462" r="7" fill="#fbe9f0"/><circle cx="318" cy="462" r="3" fill="#f3c742"/>
    <g class="bark"><path d="M632 470C644 380 640 300 646 170H676C680 300 678 390 694 470Z"/><path d="M660 262C620 250 590 246 556 240C552 240 552 230 556 230C600 230 640 232 668 240ZM660 250C700 236 730 234 770 230C776 230 776 240 770 242C730 246 700 256 668 270Z"/></g>
    <path d="M440 446H800V460H440Z" fill="#b08a5c"/><path d="M440 446H800V450H440Z" fill="#caa577"/><path d="M462 460v34M560 460v34M700 460v30M780 460v30M500 446v14M540 446v14M590 446v14M640 446v14M690 446v14M740 446v14" stroke="#7d5c3a" stroke-width="5"/>
    ${reeds([[76, 372, 6, 1], [128, 344, -8, 1], [184, 376, -20, 1], [30, 400, 10, 0], [770, 430, -8, 0]])}${tuft(330, 592)}${tuft(500, 584)}`);
  const fir = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-14" width="10" height="16" class="bark"/><path d="M0 -130L26 -84H14L38 -46H20L48 -8H-48L-20 -46H-38L-14 -84H-26Z" class="${c}"/><path d="M0 -130L26 -84C12 -92 -8 -90 -26 -84ZM-38 -46C-20 -56 16 -56 38 -46L22 -70H-22ZM-48 -8C-26 -20 22 -20 48 -8L28 -36H-28Z" class="snow1" fill-opacity=".85"/></g>`;
  /* ゆきやま：雪の峰と、モミの枝 */
  const SNOW = wrap(`${cloud(420, 40, 0.9)}<path class="rock2" d="M180 420L360 160L440 262L560 110L800 380V430H180Z"/><path class="snow1" d="M360 160L300 247L340 232L364 262L392 236L424 262L440 262ZM560 110L478 214L520 200L548 236L584 204L624 232L668 232Z"/>
    <path class="snow2" d="M0 400C160 352 340 372 480 396C620 372 720 372 800 388V600H0Z"/>${fir(430, 432, 0.8, 'l1')}${fir(500, 446, 1, 'l2')}${fir(775, 420, 0.8, 'l1')}
    <path class="rock2" d="M500 470C520 420 536 360 556 338C620 328 690 328 744 336C772 380 790 430 800 470Z"/><path class="snow1" d="M540 366C546 346 552 334 566 328C630 318 700 320 746 330C756 344 764 358 770 372C740 356 700 372 660 354C620 372 580 350 540 366Z"/>
    <path class="snow1" d="M0 452C200 430 520 446 800 452V600H0Z"/><path class="snow2" d="M0 536C180 518 420 548 800 528V600H0Z"/>
    <g class="bark"><path d="M0 600C14 420 8 200 14 0H62C60 200 66 440 88 600Z"/><path d="M40 210C120 216 220 220 312 222C318 222 318 232 312 232C220 236 120 240 40 246ZM40 330C140 336 250 340 354 342C360 342 360 352 354 352C250 356 140 360 40 368Z"/></g>
    ${[[170, 236], [262, 233], [330, 230], [140, 358], [230, 355], [320, 352], [372, 350]].map(([x, y]) => `<path d="M${x - 34} ${y - 4}L${x - 40} ${y + 26}L${x - 20} ${y + 10}L${x - 12} ${y + 34}L${x} ${y + 11}L${x + 14} ${y + 30}L${x + 18} ${y - 4}Z" class="l1"/>`).join('')}
    <path class="snow1" d="M66 216C140 218 230 220 316 223C300 228 270 224 250 229C200 224 130 230 66 226ZM66 336C160 338 260 340 358 343C340 349 300 344 270 350C200 344 130 350 66 346Z"/>
    ${leaf(26, 20, 70, 'l1')}${leaf(90, 4, 52, 'l2')}<path class="snow1" d="M-10 -10H150C140 24 110 30 86 18C60 40 20 34 -10 30Z"/>
    <g fill="#fff" fill-opacity=".9">${[[120, 120], [230, 60], [330, 130], [470, 90], [640, 60], [720, 180], [560, 260], [400, 310], [180, 300], [690, 290], [280, 420], [520, 520]].map(([x, y], i) => `<circle class="flake" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}"/>`).join('')}</g>`);
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0C-2 -70 8 -120 34 -168L44 -162C24 -110 16 -60 14 0Z" class="bark"/>${[-160, -125, -85, -40, 0, 30].map((a, i) => `<path transform="translate(38 -166) rotate(${a})" d="M0 0C26 -22 62 -20 88 6C60 -4 30 2 0 0Z" class="${i % 2 ? 'l1' : 'l2'}"/>`).join('')}</g>`;
  const hibiscus = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse transform="rotate(${a})" cx="0" cy="-9" rx="7" ry="10" fill="#e5484d"/>`).join('')}<circle r="3.4" fill="#f7d154"/></g>`;
  /* みなみのしま：青緑の海と、ガジュマル */
  const ISLE = wrap(`${cloud(70, 70)}${cloud(300, 40, 0.7)}<rect class="sea1" y="318" width="800" height="60"/><path class="sea3" d="M0 344C200 334 500 350 800 340V470H0Z"/><path class="ripple" d="M90 366h50M260 384h60M420 362h40M180 410h48"/>
    <path class="hill1" d="M0 320C40 290 120 286 176 320Z"/><path class="sandy" d="M0 430C200 412 420 436 800 420V600H0Z"/><path class="foam" d="M0 430C200 412 420 436 800 420"/>${palm(70, 452, 1)}${palm(170, 446, 0.72)}
    <path class="hill2" d="M0 470C180 452 460 476 800 456V600H0Z"/><path class="ground" d="M0 512C220 498 520 520 800 504V600H0Z"/>
    <g class="bark"><path d="M640 600C660 500 644 420 650 330C652 270 640 200 660 120H760C772 260 764 430 800 560V600Z"/><path d="M672 190C560 196 430 206 310 212C304 212 304 222 310 222C440 230 570 236 672 250ZM668 322C560 332 460 338 354 342C348 342 348 352 354 352C460 360 570 372 668 392Z"/>
      <path d="M600 236C598 330 606 420 596 520H604C612 420 606 330 608 236ZM560 236C562 270 556 300 560 334H566C564 300 568 270 566 236ZM628 380C622 440 632 500 620 560H630C640 500 632 440 640 380Z"/></g>
    <path class="crack" d="M690 200C684 300 700 420 684 560M730 220C740 330 726 440 748 580"/>${leaf(560, 100, 66, 'l1')}${leaf(650, 60, 92, 'l1')}${leaf(760, 80, 90, 'l1')}${leaf(470, 132, 46, 'l1')}${leaf(610, 130, 46, 'l2')}${leaf(710, 130, 54, 'l2')}${leaf(520, 80, 40, 'l2')}${leaf(326, 206, 20, 'l2')}${leaf(364, 340, 18, 'l2')}
    ${[[40, 560], [300, 470], [520, 566]].map(([x, y]) => `<path d="M${x} ${y}q-34 -34 -62 -26q30 4 62 26ZM${x} ${y}q-10 -44 -34 -58q22 24 34 58ZM${x} ${y}q14 -44 38 -54q-24 22 -38 54ZM${x} ${y}q34 -30 60 -18q-32 0 -60 18Z" class="l1"/>`).join('')}${hibiscus(26, 536)}${hibiscus(330, 462)}${hibiscus(508, 590)}`);

  const bulbs = Array.from({ length: 11 }, (_, i) => { const x = 40 + i * 72, t = (x % 260) / 260; return [x, 84 + 64 * t * (1 - t)]; });
  /* ことりのへや：窓の外に空が見える。窓は壁の絵にあけた穴 */
  const ROOM = wrap(`${cloud(120, 150, 0.7)}${cloud(300, 200, 0.5)}<path class="hill1" d="M90 300C170 262 260 268 420 290V350H90Z"/><path class="hill2" d="M90 322C200 300 320 306 420 316V350H90Z"/>${leaf(130, 316, 26, 'l1')}${leaf(388, 318, 30, 'l2')}
    <path class="wall" fill-rule="evenodd" d="M0 0H800V450H0ZM110 104V336H400V104Z"/>
    <g class="wall-dot">${Array.from({ length: 40 }, (_, i) => [440 + (i % 8) * 48 + (i >> 3) % 2 * 24, 90 + (i >> 3) * 72]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
    <path d="M110 104H400V336H110ZM255 104V336M110 220H400" class="frame"/>
    <path class="cloth" d="M66 92H142C146 190 128 270 92 330C84 338 70 338 62 332ZM444 92H368C364 190 382 270 418 330C426 338 440 338 448 332Z"/><path class="crack" d="M84 100C86 190 82 260 76 326M112 100C112 180 104 250 88 316M426 100C424 190 428 260 434 326M398 100C398 180 406 250 422 316"/>
    <path class="wood2" d="M50 84H460V94H50Z"/><path class="wood1" d="M76 346H434V360H76Z"/><path class="wood2" d="M76 356H434V362H76Z"/>
    <path d="M84 0V210M426 0V210" stroke="#b99a6a" stroke-width="4"/><path class="wood1" d="M66 208H444V219H66Z"/><path class="wood2" d="M66 215H444V219H66Z"/>
    <path class="wood2" d="M530 238L530 266L548 238ZM744 238V266L726 238Z"/><path class="wood1" d="M500 226H790V238H500Z"/>
    <path d="M758 190H790L784 226H764Z" fill="#c9744f"/><path class="stem" d="M774 192C750 176 744 196 746 240M776 190C790 170 800 200 796 262"/>${[[746, 200], [745, 222], [747, 246], [796, 214], [798, 240], [795, 266], [768, 178], [784, 174]].map(([x, y], i) => leaf(x, y, 9, i % 2 ? 'l1' : 'l2')).join('')}
    <path class="floor" d="M0 440H800V600H0Z"/><path class="crack" d="M0 478H800M0 522H800M0 568H800M150 440V478M420 440V478M690 440V478M60 478V522M560 478V522M250 522V568M720 522V568"/><path class="frame-fill" d="M0 428H800V442H0Z"/>
    <path class="wood2" d="M566 466H586V482H566ZM756 466H776V482H756Z"/><path class="wood1" d="M556 356H786V468H556Z"/><path class="wood2" d="M546 350H796V362H546Z"/><path class="crack" d="M568 372H774V410H568ZM568 418H774V458H568Z"/><circle cx="671" cy="391" r="6" fill="#f0d9a0"/><circle cx="671" cy="438" r="6" fill="#f0d9a0"/>
    <ellipse class="cloth" cx="290" cy="540" rx="270" ry="52"/><ellipse cx="290" cy="540" rx="244" ry="42" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-dasharray="14 10"/>
    <g transform="translate(40 560)"><circle r="20" fill="#f2b33d"/><path d="M-20 0C-8 -8 8 -8 20 0M0 -20C-8 -8 -8 8 0 20" stroke="#fff" stroke-width="4" fill="none"/></g>
    <path d="M0 84${[0, 1, 2, 3].map((k) => `Q${k * 260 + 130} 116 ${k * 260 + 260} 84`).join('')}" stroke="#7d6a58" stroke-width="2.5" fill="none"/>${bulbs.map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y + 7}" r="24"/><circle cx="${x}" cy="${y + 7}" r="6.5" fill="#ffe9a3"/>`).join('')}`);

  const floe = (x, y, w, h = 16) => `<path class="snow2" d="M${x} ${y}L${x + w * 0.1} ${y + h}L${x + w * 0.8} ${y + h * 1.2}L${x + w} ${y + 2}Z"/><path class="snow1" d="M${x} ${y}L${x + w * 0.2} ${y - h * 0.7}L${x + w * 0.7} ${y - h * 0.8}L${x + w} ${y + 2}L${x + w * 0.75} ${y + h * 0.5}L${x + w * 0.2} ${y + h * 0.4}Z"/>`;
  /* きたのうみ：雪をかぶったがけと、流氷の海。夜は灯台がともる */
  const NORTH = wrap(`${cloud(400, 60)}${cloud(120, 90, 0.7)}<path class="rock2" d="M330 332L430 236L486 290L560 214L640 290L700 250L800 330Z"/><path class="snow1" d="M430 236L388 277L414 270L432 286L448 266L466 272ZM560 214L508 266L536 256L556 280L580 256L606 262ZM700 250L664 274L690 270L706 286L722 268L738 278Z"/>
    <rect class="sea1" y="322" width="800" height="120"/><path class="snow1" d="M330 330L380 325L440 331L520 324L600 331L700 325L800 330V336L690 334L560 337L420 334Z"/>${floe(400, 356, 70, 7)}${floe(500, 372, 56, 6)}
    <path class="rock2" d="M0 206C100 206 230 204 334 214C346 250 336 300 350 346C378 350 388 356 390 364C386 400 380 430 374 450H0Z"/><path class="crack" d="M70 236C62 270 78 300 68 338M180 232C172 262 190 300 180 336M280 240C276 270 290 300 284 336M110 376C104 400 114 420 108 444M250 374C244 398 256 420 250 444M340 376C336 400 344 420 340 440"/>
    <path class="snow1" d="M0 198C100 198 240 198 330 210C340 216 336 226 322 222C300 236 280 218 250 228C220 220 190 240 160 226C120 236 90 220 60 230C40 224 20 232 0 226ZM30 344C130 338 290 338 384 350C394 358 386 366 370 360C340 372 310 356 270 364C220 356 180 374 130 362C90 368 50 358 30 360Z"/>
    <path class="rock2" d="M530 450C540 410 536 370 552 336C640 328 720 330 800 326V460Z"/><path class="crack" d="M600 360C594 390 606 410 600 440M690 356C684 390 698 410 690 440M760 352C754 380 766 410 760 440"/><path class="snow1" d="M546 338C640 322 720 326 800 320V346C770 358 740 342 710 350C670 342 640 360 600 348C580 356 556 352 546 338Z"/>
    <circle class="glow" cx="752" cy="140" r="58"/><path d="M732 326L738 162H766L772 326Z" fill="#f4f3ee"/><path d="M737 196H767L768 224H736ZM735 256H769L771 286H733Z" fill="#cf4b3f"/><path d="M734 154H770V164H734ZM738 118L752 104L766 118Z" fill="#8f342c"/><rect x="740" y="118" width="24" height="36" fill="#ffe9a3"/><path d="M752 118V154M740 136H764" stroke="#8f342c" stroke-width="2"/>
    <path class="sea2" d="M0 440C160 428 420 446 800 432V560H0Z"/><path class="foam" d="M0 442C60 432 110 446 170 438C230 432 300 448 376 440M530 446C600 436 690 446 800 436"/>
    ${floe(398, 432, 150, 20)}${floe(570, 470, 90, 12)}${floe(690, 492, 100, 13)}${floe(30, 500, 60, 9)}<path class="ripple" d="M110 470h46M230 496h60M330 470h36M560 512h50"/>
    <path class="snow2" d="M0 520L70 510L180 526L300 514L430 530L560 512L690 522L800 508V600H0Z"/><path class="snow1" d="M0 530L80 520L190 536L310 524L440 540L570 522L700 532L800 518V600H0Z"/><path class="crack" d="M120 532L150 560L130 600M400 536L380 566L410 600M30 566L90 560M600 526L590 552L640 566"/>
    <g fill="#fff" fill-opacity=".9">${[[80, 130], [200, 60], [320, 140], [450, 110], [610, 70], [690, 190], [540, 180], [410, 300], [230, 290], [480, 400], [620, 500]].map(([x, y], i) => `<circle class="flake" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}"/>`).join('')}</g>`);
  const lit = (list) => `<g fill="#fff" fill-opacity=".28">${list.map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="16"/>`).join('')}</g><g class="lit">${list.filter((q, i) => i % 3).map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="16"/>`).join('')}</g>`;
  const rows = (x, y, nx, ny) => Array.from({ length: nx * ny }, (_, i) => [x + (i % nx) * 26, y + Math.floor(i / nx) * 32]);
  const pole = (x) => `<path class="pole" d="M${x - 7} 480L${x - 5} 140H${x + 5}L${x + 7} 480Z"/><path class="pole" d="M${x - 34} 190H${x + 34}V199H${x - 34}ZM${x - 26} 324H${x + 26}V332H${x - 26}Z"/><path d="M${x - 26} 180v10M${x + 26} 180v10M${x - 18} 314v10M${x + 18} 314v10" stroke="#e9eef0" stroke-width="7" stroke-linecap="round"/>`;
  /* まち：ビルと電線、パン屋さん。夜は窓に明かりがつく */
  const TOWN = wrap(`${cloud(90, 60)}${cloud(380, 100, 0.8)}<path class="bld1" d="M0 470V300H50V250H110V320H140V210H176V196H196V210H230V330H262V270H330V340H356V228H430V310H470V260H540V330H570V200H650V290H690V240H760V310H800V470Z"/>
    <path class="bld2" d="M0 470V370H76V336H150V400H200V360H290V410H330V344H420V396H470V366H560V470Z"/>${lit([...rows(150, 226, 3, 3), ...rows(368, 244, 2, 3), ...rows(582, 218, 2, 2), ...rows(18, 384, 2, 2), ...rows(90, 352, 2, 3), ...rows(212, 376, 3, 2), ...rows(342, 360, 3, 3), ...rows(482, 382, 3, 2)])}
    <path class="ground" d="M0 452H800V500H0Z"/>${[[10, 456, 26], [50, 462, 20], [130, 460, 24], [172, 464, 18], [250, 462, 20], [300, 458, 26], [345, 464, 18], [430, 460, 22], [470, 464, 18], [540, 460, 24], [580, 464, 18]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l2' : 'l1')).join('')}
    <path class="wall" d="M624 306H800V486H624Z"/><path class="wood2" d="M616 298H800V310H616Z"/><path class="wood1" d="M616 294H800V302H616Z"/><rect x="642" y="392" width="86" height="58" class="frame-fill"/><rect x="642" y="392" width="86" height="58" class="lit"/>${bread(664, 438, 1.5)}${bread(688, 438, 1.5)}${bread(710, 438, 1.5)}<path class="wood1" d="M636 446H734V454H636ZM748 390H800V486H748Z"/><path d="M756 400H800V440H756Z" class="frame-fill" fill-opacity=".7"/>
    <path class="cloth" d="M616 344H800V372${Array.from({ length: 8 }, (_, i) => `a11.5 11 0 0 1 -23 0`).join('')}Z"/><path d="${[0, 2, 4, 6].map((i) => `M${639 + i * 23} 344h23v28a11.5 11 0 0 1 -23 0Z`).join('')}" fill="#fff" fill-opacity=".75"/><circle cx="708" cy="325" r="16" class="wood2"/>${bread(708, 326, 1.3)}
    ${pole(40)}${pole(610)}<path d="M-20 208Q10 206 40 197Q325 233 610 197Q700 226 820 214M-20 340Q10 338 40 331Q325 367 610 331" class="wire"/><circle class="glow" cx="66" cy="262" r="46"/><path d="M44 246Q62 242 70 252" class="wire" style="stroke-width:5"/><path d="M58 252H80L76 266H62Z" fill="#ffe9a3"/>
    <path class="rock2" d="M0 480H800V492H0Z"/><path class="pave" d="M0 486H800V600H0Z"/><path class="crack" d="M0 520H800M0 560H800M90 486L60 520M230 486L215 520M370 486L368 520M510 486L520 520M650 486L676 520M140 520L112 560M300 520L292 560M460 520L466 560M620 520L640 560M40 560L4 600M200 560L182 600M380 560L380 600M560 560L576 600M730 560L762 600"/>
    <g><path class="wood1" d="M150 436H290V446H150ZM150 451H290V461H150ZM142 470H298V480H142Z"/><path d="M160 436V496M280 436V496" stroke="#4e5a60" stroke-width="6"/></g>${tuft(20, 498)}${tuft(330, 494)}${tuft(590, 496)}`);

  /* のはら：畑のある草原。左に古い塚、右にニレの木 */
  const FIELD = wrap(`<circle class="sun" cx="420" cy="96" r="34"/>${cloud(110, 70)}${cloud(500, 130, 0.7)}<path class="hill1" d="M0 380C120 300 260 320 380 360C520 290 660 300 800 350V600H0Z"/><path class="hill2" d="M0 400C200 372 420 384 800 384V600H0Z"/>
    <path class="ground" d="M0 426C240 408 520 412 800 420V600H0Z"/><path style="fill:var(--sand)" d="M300 420L548 416L640 466L286 474Z"/><g class="stem" style="stroke-width:3.5">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${318 + i * 31} 420L${312 + i * 43} 470"/>`).join('')}</g><path class="hill2" d="M560 414L800 410V444L640 454Z"/><path class="ripple" d="M610 426h60M690 432h70M650 442h50"/>
    <path class="hill2" d="M0 486C16 410 60 378 104 378H226C262 378 306 412 326 486Z"/><path d="M0 486C16 410 60 378 104 378H226C262 378 306 412 326 486" class="tuft" style="stroke-width:3"/><path class="rock2" d="M34 410L38 366Q48 356 58 366L62 410Z"/><path class="rock1" d="M28 408H68V418H28Z"/>${tuft(104, 382)}${tuft(236, 386)}${tuft(170, 440)}
    <path class="wood2" d="M330 410h12v72h-12ZM400 410h12v72h-12ZM470 410h12v72h-12ZM540 410h12v72h-12Z"/><path class="wood1" d="M316 412H566V422H316ZM316 440H566V449H316Z"/>
    <path class="wood2" d="M632 372h7v90h-7ZM604 392h64v6h-64Z"/><path d="M606 388H666L662 426H610Z" fill="#c9654a" fill-opacity=".85"/><circle cx="635" cy="372" r="13" fill="#f3e3c4"/><path d="M612 368Q635 336 658 368Z" fill="#d8b35e"/><path d="M630 372v2M640 372v2M631 379q4 3 8 0" stroke="#4a3a2c" stroke-width="2" fill="none"/>
    <g class="bark"><path d="M728 600C742 480 736 260 744 60H792C790 240 792 460 800 600Z"/><path d="M750 246C680 236 600 232 510 224C505 224 505 233 510 235C600 246 690 264 750 292Z"/><path d="M750 366C700 358 640 354 574 348C569 348 569 357 574 359C640 368 700 382 750 408Z"/></g>
    ${leaf(690, 40, 66, 'l1')}${leaf(780, 20, 90, 'l1')}${leaf(740, 96, 48, 'l2')}${leaf(630, 20, 40, 'l2')}${leaf(796, 130, 44, 'l1')}${leaf(508, 222, 16, 'l2')}${leaf(524, 210, 11, 'l1')}${leaf(572, 346, 14, 'l1')}${leaf(724, 226, 20, 'l2')}${leaf(730, 350, 16, 'l2')}
    ${[[30, 530], [150, 524], [250, 530], [360, 512], [590, 506], [700, 500], [500, 596], [180, 598], [330, 598]].map(([x, y]) => tuft(x, y)).join('')}<g class="flowers">${[[60, 548], [120, 590], [212, 540], [300, 520], [404, 592], [520, 520], [640, 488], [690, 520], [780, 500]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${['#f6c945', '#e58ab8', '#fff'][i % 3]}"/><circle cx="${x}" cy="${y}" r="2.4" fill="${i % 3 === 2 ? '#f6c945' : '#fff'}"/>`).join('')}</g>`);
  const boulder = (x, y, w) => `<path class="rock2" d="M${x - w} ${y + 24}C${x - w} ${y + 4} ${x - w * 0.7} ${y - 3} ${x} ${y - 3}C${x + w * 0.7} ${y - 3} ${x + w} ${y + 4} ${x + w} ${y + 24}Z"/><path class="hill2" d="M${x - w * 0.9} ${y + 6}C${x - w * 0.7} ${y - 6} ${x + w * 0.7} ${y - 6} ${x + w * 0.9} ${y + 6}C${x + w * 0.4} ${y + 12} ${x - w * 0.4} ${y + 2} ${x - w * 0.9} ${y + 6}Z"/><path class="foam" d="M${x - w - 8} ${y + 25}q${w / 2 + 4} 7 ${w + 8} 0t${w + 8} 0"/>`;
  /* たにがわ：滝のある深い谷。夜はホタルが光る */
  const VALLEY = wrap(`${cloud(330, 60, 0.8)}<path class="hill1" d="M0 90C110 80 220 130 300 210L360 300V460H0ZM800 60C690 80 590 130 520 210L460 300V460H800Z"/>${[[60, 110, 50], [150, 130, 44], [230, 176, 40], [560, 180, 42], [640, 130, 48], [730, 96, 54]].map(([x, y, r]) => leaf(x, y, r, 'l2')).join('')}
    <path class="hill2" d="M0 190C120 190 230 220 330 320V460H0ZM800 170C680 180 580 230 480 320V460H800Z"/>${[[70, 300, 40], [170, 306, 36], [250, 330, 32], [560, 270, 36], [650, 236, 42], [750, 210, 46]].map(([x, y, r], i) => leaf(x, y, r, i % 2 ? 'l1' : 'l2')).join('')}
    <path class="rock2" d="M306 460C312 380 322 300 346 246L376 222H438L470 250C492 310 500 390 506 460Z"/><path class="crack" d="M340 290C334 330 344 360 330 410M476 290C484 330 470 370 486 420"/><path class="pond" d="M376 222H438C446 300 452 380 456 456H362C364 380 370 300 376 222Z"/><path d="M388 230C384 300 380 370 378 446M404 226V436M420 230C426 300 430 370 434 446" stroke="#fff" stroke-opacity=".75" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="60 16"/>
    <path class="pond" d="M0 450C200 436 600 436 800 450V570H0Z"/><g fill="#fff" fill-opacity=".7">${[[362, 452, 20], [392, 458, 24], [426, 458, 24], [456, 452, 18]].map(([x, y, r]) => el(x, y, r, r * 0.45, '#fff')).join('')}</g><path class="ripple" d="M40 520h56M180 470h50M320 534h64M470 480h44M610 480h60M690 516h64"/>
    <path class="rock2" d="M540 466C546 410 540 370 556 332C640 326 720 326 800 322V470Z"/><path class="crack" d="M600 356C594 390 606 420 600 450M690 350C684 390 698 420 690 456"/><path class="hill2" d="M548 336C640 322 720 324 800 316V344C770 358 740 340 710 350C670 340 640 358 600 346C580 354 556 350 548 336Z"/>${tuft(570, 332)}${tuft(770, 326)}
    <path class="ground" d="M0 412C30 408 60 412 84 430L100 470H0Z"/><g class="bark"><path d="M20 402H326C342 402 342 432 326 432H20Z"/><path d="M0 0H44C40 160 44 300 56 440H0Z"/><path d="M34 244C130 232 230 226 324 222C330 222 330 232 324 233C230 244 130 262 40 290Z"/></g><ellipse cx="328" cy="417" rx="9" ry="15" class="wood1"/><path class="hill2" d="M90 402H270C262 412 240 406 220 410C190 414 150 406 90 402Z"/><path class="crack" d="M120 420h60M210 424h70"/>
    ${leaf(20, 10, 80, 'l1')}${leaf(110, 6, 50, 'l2')}${leaf(16, 100, 38, 'l2')}${leaf(328, 226, 16, 'l1')}${leaf(316, 214, 11, 'l2')}
    ${boulder(130, 484, 46)}${boulder(262, 510, 48)}${boulder(392, 484, 40)}${boulder(530, 508, 46)}${boulder(700, 490, 34)}
    <path class="ground" d="M0 556C160 540 300 558 430 552C560 540 680 550 800 538V600H0Z"/>${[[30, 562], [330, 566], [510, 560], [770, 556]].map(([x, y]) => tuft(x, y)).join('')}<path d="M190 566q-14 -30 -34 -26M190 566q-2 -34 4 -42M190 566q12 -28 32 -26" class="stem"/>
    <g style="--sun:#e9ff9a">${[[90, 340], [210, 380], [300, 470], [470, 400], [560, 300], [640, 440], [180, 540], [420, 540], [740, 400]].map(([x, y]) => `<circle class="glow" cx="${x}" cy="${y}" r="15"/><circle class="glow" cx="${x}" cy="${y}" r="7"/><circle class="glow" cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`);

  // 足もとの位置 (800×600) と大きさ (幅%)
  const SPOTS = { inuwashi: [700, 336, 18], fukuro: [222, 212, 16], shimaenaga: [280, 226, 12], ruribitaki: [450, 228, 13], tsubame: [560, 238, 13],
    karasu: [240, 208, 16], dobato: [440, 500, 13], kijibato: [500, 366, 13], onaga: [400, 224, 14],
    kawasemi: [92, 345, 13], uguisu: [206, 353, 13], mejiro: [322, 359, 12], shijukara: [436, 363, 13], yamagara: [552, 370, 13],
    tancho: [380, 580, 19], toki: [452, 486, 17], raicho: [400, 500, 13.5], oshidori: [150, 556, 16], suzume: [350, 584, 12.5], sekirei: [456, 580, 13], houou: [742, 206, 15],
    umineko: [330, 384, 14.5], chidori: [180, 500, 10.5], isohiyo: [540, 336, 12], aosagi: [620, 446, 20], umiu: [250, 384, 17], miyakodori: [600, 570, 14], misago: [700, 212, 17], etopirika: [300, 350, 13.5],
    magamo: [180, 510, 15], kaitsuburi: [300, 510, 11.5], yoshikiri: [128, 344, 11.5], ooban: [420, 510, 13.5], ohakucho: [250, 580, 21], kounotori: [560, 446, 20],
    uso: [120, 226, 12], hoshigarasu: [230, 226, 14.5], kikuitadaki: [100, 346, 9.5], ginzanmashiko: [220, 346, 13], kumagera: [300, 346, 16], shirofukuro: [650, 336, 17],
    shirogashira: [360, 216, 12], kinbato: [200, 500, 13], akahige: [420, 346, 11.5], akashobin: [480, 216, 13.5], rurikakesu: [560, 346, 15], yanbarukuina: [330, 580, 15],
    seiei: [560, 336, 15], aosagibi: [360, 580, 21], kankucho: [160, 346, 14], rokku: [250, 500, 25],
    yurikamome: [300, 384, 13], koajisashi: [420, 570, 11], ahoudori: [740, 212, 19], tageri: [500, 446, 13], seitakashigi: [320, 500, 16.5], manazuru: [680, 446, 20],
    iwahibari: [300, 500, 12], benihiwa: [260, 346, 10.5], oowashi: [600, 338, 19], shiroharakuina: [420, 580, 13.5], sankocho: [300, 214, 12.5], kanmuriwashi: [400, 216, 16.5],
    sekisei: [160, 212, 12], buncho: [260, 350, 11.5], jushimatsu: [330, 580, 11], kinkacho: [180, 350, 10.5], kanaria: [340, 212, 11.5], kozakura: [600, 230, 12.5], okame: [240, 212, 15], kyukancho: [700, 356, 15], koganemekishiko: [560, 230, 13], shiroharainko: [300, 350, 13], haiiroeboshi: [650, 356, 17], yomu: [620, 356, 17], kibatan: [700, 230, 18.5], aoitori: [380, 212, 14],
    oosegro: [470, 430, 16.5], hojirogamo: [200, 480, 14.5], shinorigamo: [330, 500, 14], himeu: [110, 216, 15], koorigamo: [440, 500, 14.5], keimafuri: [200, 350, 13], umigarasu: [230, 216, 14], ojirowashi: [630, 338, 19], furi: [300, 580, 25],
    mukudori: [200, 500, 13], hiyodori: [180, 210, 13.5], jobitaki: [300, 349, 12], kawarahiwa: [420, 349, 11.5], wakake: [320, 215, 15], aobazuku: [520, 341, 13.5], chogenbo: [460, 211, 15.5], hayabusa: [700, 298, 17], yatagarasu: [350, 580, 19],
    ootaka: [730, 196, 16.5], konohazuku: [560, 216, 12.5],
    hibari: [140, 383, 12], hoojiro: [360, 416, 12], mozu: [560, 230, 13], tsugumi: [300, 500, 13], kiji: [200, 580, 18], kakkou: [660, 236, 14.5], komimizuku: [440, 416, 15], shimaaoji: [620, 354, 11.5], kinkei: [170, 383, 20],
    kisekirei: [262, 510, 12.5], kawagarasu: [130, 484, 12.5], misosazai: [150, 404, 9.5], ooruri: [300, 223, 12], komadori: [270, 404, 12], yamasemi: [610, 334, 15.5], kumataka: [710, 334, 18.5], shimafukuro: [180, 228, 19], nue: [250, 580, 19] };
  const NESTS = [[556, 590], [656, 590], [752, 590]];

  window.Art = { bird, feeder, feederStage, egg, nest, NUT, SCENES: [SCENE, SEA, MARSH, SNOW, ISLE, ROOM, NORTH, TOWN, FIELD, VALLEY], SPOTS, NESTS };
})();
