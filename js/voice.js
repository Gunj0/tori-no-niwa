/* 鳥の鳴き声。録音は使わず、音の高さ・長さ・ふるえを並べて合成する */
(function (root) {
  'use strict';
  /* 1音 = [長さ(秒), つぎまでの間(秒), 高さの道すじ(kHz), 音色]
     音色 w: 波形（なければ澄んだ音） am: ザラつき・ふるえ(回/秒) fm: [回/秒, 高さの幅kHz] のトリル v: 大きさ */
  const rep = (n, ...notes) => Array.from({ length: n }, () => notes).flat();
  const RAW = { w: 'sawtooth' }, REED = { w: 'square' }, SOFT = { w: 'triangle' };
  const raw = (o) => ({ ...RAW, ...o }), reed = (o) => ({ ...REED, ...o }), soft = (o) => ({ ...SOFT, ...o });

  /* それぞれの鳥の声。データは areas/ にある。call: 短い地鳴き。song: さえずり・長い声。[カナ, 音の並び] */
  const LIST = root.Areas || require('./areas/index.js');
  const VOICES = Object.fromEntries(LIST.flatMap((a) => Object.entries(a.birds)).map(([id, b]) => [id, b.voice({ rep, raw, reed, soft })]));

  /* ひなの声。高さは鳥ごとに少しちがう */
  const CHICK = { call: [['ピヨ', [[0.11, 0, [3.4, 4.3, 3]]]], ['ピヨピヨ', rep(2, [0.09, 0.07, [3.4, 4.3, 3]])], ['ピィ', [[0.17, 0, [3.7, 4.1, 3.8]]]]],
    song: [['ピヨピヨピィ', [...rep(2, [0.09, 0.06, [3.4, 4.3, 3]]), [0.2, 0, [3.6, 4.4, 3.9]]]]] };
  const step = (id) => [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 7, before = {};

  /* 鳴き方を1つ選ぶ。同じ鳴き方が続かないようにする。mood: call | song | chip（ひと声だけ） */
  function pick(id, mood, stage = 2, rnd = Math.random) {
    const V = stage ? VOICES[id] : CHICK, list = V[mood === 'song' ? 'song' : 'call'], key = id + mood + !stage;
    let i = Math.floor(rnd() * list.length); if (list.length > 1 && i === before[key]) i = (i + 1) % list.length; before[key] = i;
    const [name, notes] = list[i], tone = (stage ? 1 : 0.88 + step(id) * 0.05) * (stage === 1 ? 1.1 : 1) * (0.97 + rnd() * 0.06);
    return { name, tone, notes: mood === 'chip' ? notes.slice(0, 1) : notes };
  }
  const length = (notes) => notes.reduce((a, n) => a + n[0] + n[1], 0);

  /* 音をならす。前の声が残っていれば止める */
  let live = null;
  function play(ac, { notes, tone }, vol = 0.06) {
    const out = ac.createGain(); out.gain.value = vol; out.connect(ac.destination);
    if (live && live.ac === ac) { const g = live.out.gain; g.cancelScheduledValues(ac.currentTime); g.setTargetAtTime(0, ac.currentTime, 0.012); }
    live = { ac, out };
    let t = ac.currentTime + 0.01;
    for (const [d, gap, path, o = {}] of notes) {
      const osc = ac.createOscillator(), g = ac.createGain(), hz = path.map((k) => k * 1000 * tone), top = Math.max(...hz), end = t + d + 0.03;
      osc.type = o.w || 'sine'; osc.frequency.setValueAtTime(hz[0], t);
      hz.slice(1).forEach((f, i) => osc.frequency.exponentialRampToValueAtTime(f, t + d * (i + 1) / (hz.length - 1)));
      // 低い声は聞こえにくいので大きめに、ギザギザの波は耳につくので小さめに
      const v = (o.v || 1) * (top < 700 ? 1.9 : top < 1700 ? 1.35 : 1) * (o.w === 'sawtooth' ? 0.75 : o.w === 'square' ? 0.55 : 1), a = Math.min(0.02, d * 0.25);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + d * 0.6); g.gain.linearRampToValueAtTime(0, t + d);
      let node = osc;
      if (o.w && o.w !== 'triangle') { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.min(7000, top * 3.2); f.Q.value = 0.8; node.connect(f); node = f; }
      if (o.am) { const m = ac.createGain(), l = ac.createOscillator(), k = ac.createGain(); m.gain.value = 0.55; k.gain.value = 0.45; l.frequency.value = o.am; l.connect(k).connect(m.gain); l.start(t); l.stop(end); node.connect(m); node = m; }
      if (o.fm) { const l = ac.createOscillator(), k = ac.createGain(); l.frequency.value = o.fm[0]; k.gain.value = o.fm[1] * 1000 * tone; l.connect(k).connect(osc.frequency); l.start(t); l.stop(end); }
      node.connect(g).connect(out); osc.start(t); osc.stop(end); t += d + gap;
    }
  }

  const Voice = { VOICES, CHICK, pick, play, length };
  if (typeof module !== 'undefined' && module.exports) module.exports = Voice; else root.Voice = Voice;
})(typeof window !== 'undefined' ? window : globalThis);
