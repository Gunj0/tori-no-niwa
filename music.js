/* BGM。録音は使わず、楽譜から合成する。場所ごとに1曲と、ミニゲームの曲 */
(function (root) {
  'use strict';
  /* 楽譜。8分音符ごとに1文字。1〜7 はドレミファソラシ、8〜9・a〜c はその上のドレミファソ、- はのばす、. は休み。
     和音は1小節に1つで、主音から数えた番号。key は主音の高さ（MIDI）。A → A2 → B → A2 とくり返す */
  const TRACKS = {
    0: { name: 'さとやま', bpm: 92, grid: 8, key: 65, lead: 'pluck',
      A: ['15634145', '5-3-5-8- 7-5-9--- 8-6-3-6- 5---..3- 4-6-8-6- 5-3-1-3- 4-6-4-1- 2-----5-'],
      A2: ['15634151', '5-3-5-8- 7-5-9-7- a-8-6-8- 7---5--- 6-8-a-8- 5-8-5-3- 2-5-4-2- 1------.'],
      B: ['45362511', '6--56-8- 7--67-9- 7-5-3-5- 6---8--- 4-6-9-8- 7-5-7-9- 8-5-3-5- 8-----..'] },
    1: { name: 'うみべ', bpm: 76, grid: 8, key: 62, lead: 'flute',
      A: ['16451625', '3---5--3 6---5-3- 4-6-8--- 7---5--- a---9-8- 6---8--- 6-4-2-4- 5------.'],
      A2: ['16454511', '3---5--3 6---8-6- 8-6-4-6- 9---7--- 8---6-4- 5-7-9-7- 8------- ..5-3-5-'],
      B: ['41412345', '6---4-6- 5---3--- 6-8-a-8- 5------- 4-6-9--- 7-5-3--- 4-6-8-6- 5---7---'] },
    2: { name: 'しつげん', bpm: 84, grid: 6, key: 60, lead: 'flute',
      A: ['64156456', '6---8- a---8- 5-8-a- 9----- 8---6- 6-8-6- 5---2- 3-----'],
      A2: ['64156456', '6---8- a-c-a- 8---5- 9-a-9- 8---a- 8---6- 5-6-5- 6-----'],
      B: ['15412645', 'c---a- 9---5- 8-6-8- 5----- 6---9- 8---6- 6-8-a- 9-----'] },
    3: { name: 'ゆきやま', bpm: 96, grid: 6, key: 70, lead: 'box',
      A: ['13414325', '5-8-a- 9-7-5- 6-8-a- 8-5--- 8-6-4- 7-5-3- 4-6-9- 7-----'],
      A2: ['13414511', '5-8-a- 9-7-5- 6-8-a- c-a-8- a-8-6- 9-7-5- 8----- ......'],
      B: ['63416325', 'a---8- 7---5- 8---6- 5---3- 6-8-a- 9---7- 6-4-6- 5-7-9-'] },
    4: { name: 'みなみのしま', bpm: 84, grid: 8, key: 60, lead: 'pluck', // 沖縄の音階（ドミファソシ）
      A: ['11414151', '1-345-4- 5-7-8--- 8-7-5-4- 5-3-1--- 4-5-4-3- 1-3-5--- 7-5-4-5- 3---1---'],
      A2: ['11414151', '8-7-5-7- 8-a-8--- b-a-8-7- 5---3-5- 4-5-8-7- 5-4-3--- 5-7-5-4- 3-1-----'],
      B: ['41454151', '8---b-a- 8-7-5--- 4-5-8--- 7---5--- 8---b-a- c---a-8- 7-5-4-5- 8-------'] },
    5: { name: 'ことりのへや', bpm: 108, grid: 6, key: 63, lead: 'box',
      A: ['16253625', '3---5- 8---7- 6---4- 5----- 7---5- 8---6- 9-8-6- 7-----'],
      A2: ['16254511', '3---5- 8---a- 9-8-6- 7-9--- 8---6- 7-6-5- 8----- ......'],
      B: ['44362511', 'a---8- 6-8--- 9---7- 8----- 6-8-9- b---9- a-9-8- 5-----'] },
    6: { name: 'きたのうみ', bpm: 72, grid: 6, key: 62, lead: 'flute',
      A: ['61416455', '6---7- 8---5- 6-8-b- a----- 8---9- 8---6- 5---3- 2---3-'],
      A2: ['61416451', '6---7- 8---5- 6-8-b- a----- 8-9-a- 8---6- 5-7-9- 8-----'],
      B: ['46152455', 'b---a- a---8- c-a-8- 9----- 6-9-b- a---8- 9---7- 5-----'] },
    7: { name: 'まち', bpm: 104, grid: 8, key: 62, lead: 'pluck',
      A: ['16251625', '5.6.5.3. 8---6-5- 6.9.8.6. 7---5--- 5.6.5.3. a---9-8- 6.8.9.8. 7-----5-'],
      A2: ['16254511', '5.6.5.3. 8---6-5- 6.9.8.6. 7---5--- 6.8.b.a. 9.7.5.7. 8---5-6- 8-------'],
      B: ['44332255', 'b---a-9- 8---6--- a---9-8- 7---5--- 6.9.6.9. b---a-9- 7.9.7.5. 6-7-----'] },
    8: { name: 'のはら', bpm: 92, grid: 6, key: 65, lead: 'flute',
      A: ['14561451', '5-6-8- b---a- 9-7-5- 6---8- a-9-8- 6---8- 9-a-9- 8-----'],
      A2: ['14561451', '5-6-8- b---a- 9-7-5- 6---8- a-9-8- 6-8-b- 9---7- 8-----'],
      B: ['46254655', 'b-a-8- 6---8- 9-8-6- 7---5- b-a-8- a---8- 9-a-9- 7---5-'] },
    9: { name: 'たにがわ', bpm: 84, grid: 8, key: 60, lead: 'box',
      A: ['16251645', '5.8.a.8. a---8.6. 9.6.9.b. a---9--- 8.5.8.a. c---a.8. b.a.8.6. 7-9-----'],
      A2: ['16251451', '5.8.a.8. a---8.6. 9.6.9.b. a---9--- 8.5.8.a. b---8.6. 9.b.9.7. 8-------'],
      B: ['44116255', 'b---8.6. 8---b--- a---8.5. a------- a.8.6.8. 9---b--- 9.7.9.b. a---9---'] },
    play: { name: 'ミニゲーム', bpm: 138, grid: 8, key: 60, lead: 'pluck',
      A: ['11451625', '5.5.8.5. a.9.8.5. 6.6.8.6. 9.8.7.5. 8.5.3.5. 6.8.a.8. 9.6.4.6. 7.7.5...'],
      A2: ['11454511', '5.5.8.5. a.9.8.5. 6.8.a.8. 9.7.5.7. 8.8.6.8. 9.a.9.7. 8.5.8.a. 8.......'],
      B: ['63416345', '6.8.6.3. 5.7.5.3. 4.6.8.6. 5.3.5... a.8.6.8. 9.7.5.7. 8.6.4.6. 7.9.7.5.'] },
  };
  const MAJOR = [0, 2, 4, 5, 7, 9, 11], FORM = ['A', 'A2', 'B', 'A2'], BARS = 32;
  const hz = (key, deg) => 440 * 2 ** ((key + MAJOR[(deg + 7) % 7] + 12 * Math.floor(deg / 7) - 69) / 12); // deg は0から

  /* n 小節目の音。[種類, 何拍目（8分音符）, 長さ, 周波数, 強さ] */
  function bar(id, n) {
    const T = TRACKS[id], [chords, tune] = T[FORM[Math.floor(n / 8) % 4]], i = n % 8, line = tune.split(' ')[i], out = [], root = +chords[i] - 1;
    for (let k = 0; k < line.length; k++) {
      const d = parseInt(line[k], 16); if (!d) continue;
      let len = 1; while (line[k + len] === '-') len++;
      out.push([T.lead, k, len, hz(T.key, d - 1), k % 4 ? 0.8 : 1]);
    }
    const low = root > 3 ? root - 7 : root; // 伴奏が高くなりすぎないように
    out.push(['bass', 0, T.grid / 2 + 0.5, hz(T.key - 24, low + 7), 1]); if (T.grid === 8) out.push(['bass', 4, 3, hz(T.key - 24, low + 7 + (n % 2 ? 4 : 0)), 0.7]);
    const arp = T.grid === 8 ? [[1, 2], [2, 4], [3, 2], [5, 4], [6, 2], [7, 4]] : [[2, 2], [2, 4], [4, 2], [4, 4]];
    for (const [k, step] of arp) out.push(['soft', k, 1.6, hz(T.key - 12, low + step), 0.8 + (k % 4 === 2 ? 0.2 : 0)]);
    return out;
  }

  /* 音色。[波形, 倍音, 大きさ] の重ね合わせ、立ちあがり、消えるまで */
  const TONE = {
    pluck: { mix: [['triangle', 1, 0.8], ['sine', 2, 0.25]], a: 0.006, ring: 0.9, v: 0.5 },
    box: { mix: [['sine', 1, 0.8], ['sine', 4, 0.12], ['sine', 2, 0.15]], a: 0.004, ring: 1.5, v: 0.45 },
    flute: { mix: [['triangle', 1, 0.6], ['sine', 2, 0.12]], a: 0.07, hold: true, v: 0.42 },
    soft: { mix: [['triangle', 1, 0.7]], a: 0.012, ring: 0.7, v: 0.17 },
    bass: { mix: [['sine', 1, 0.8], ['triangle', 2, 0.2]], a: 0.015, ring: 1.3, v: 0.42 },
  };
  function note(ac, out, [kind, , , f, power], t, sec) {
    const T = TONE[kind], g = ac.createGain(), v = T.v * power, end = T.hold ? t + sec + 0.12 : t + Math.max(sec, T.ring);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + T.a);
    if (T.hold) { g.gain.setTargetAtTime(v * 0.7, t + T.a, 0.3); g.gain.setTargetAtTime(0, t + sec * 0.92, 0.04); } else g.gain.setTargetAtTime(0, t + T.a, T.ring / 4);
    g.connect(out);
    for (const [w, x, k] of T.mix) { const o = ac.createOscillator(), m = ac.createGain(); o.type = w; o.frequency.value = f * x; m.gain.value = k; o.connect(m).connect(g); o.start(t); o.stop(end + 0.1); }
  }
  const barSec = (id) => TRACKS[id].grid * 30 / TRACKS[id].bpm;
  function playBar(ac, out, id, n, t) { const e = 30 / TRACKS[id].bpm; for (const q of bar(id, n)) note(ac, out, q, t + q[1] * e, q[2] * e); }

  /* 流す曲を決める。null なら止める。何度よんでもよく、よばれるたびに少し先の音まで用意する。vol は音量の倍率 */
  const VOL = 0.055;
  let now = null;
  function set(ac, id, vol = 1) {
    if (now && (now.id !== id || now.ac !== ac)) { // 前の曲は小さくして止める
      const { out, ac: a } = now, t = a.currentTime; out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(0, t, id === null ? 0.12 : 0.3); setTimeout(() => out.disconnect(), 2500); now = null;
    }
    if (id === null || !ac || ac.state !== 'running') return;
    if (!now) { const out = ac.createGain(); out.gain.value = VOL * vol; out.connect(ac.destination); now = { ac, id, out, vol, n: 0, t: ac.currentTime + 0.5 }; }
    if (now.vol !== vol) { now.vol = vol; now.out.gain.setTargetAtTime(VOL * vol, ac.currentTime, 0.05); }
    if (now.t < ac.currentTime) now.t = ac.currentTime + 0.1; // 画面が止まっていて遅れたとき
    while (now.t < ac.currentTime + 1.5) { playBar(ac, now.out, now.id, now.n, now.t); now.t += barSec(now.id); now.n = (now.n + 1) % BARS; }
  }

  const Music = { TRACKS, BARS, VOL, bar, barSec, playBar, set, playing: () => now && now.id };
  if (typeof module !== 'undefined' && module.exports) module.exports = Music; else root.Music = Music;
})(typeof window !== 'undefined' ? window : globalThis);
