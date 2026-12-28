/* 音をならす。鳥の声、BGM、知らせやたまごの場面の音。大きさは S.sound と S.bgm（0〜100） */
(function () {
  'use strict';
  const C = window.Core;

  /* S: 進みぐあい。onWake: はじめて画面にさわって、音が出せるようになったとき */
  function create(S, onWake) {
    let ac;
    function audio() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); return ac; }
    /* 鳥の声。mood: call（短い声） song（さえずり） chip（ひと声）。鳴き声のカナを返す */
    function voice(id, mood = 'call', vol = 0.06, stage = S.birds[id] ? C.stage(S.birds[id].lv) : 2) {
      const v = window.Voice.pick(id, mood, stage);
      if (S.sound) try { window.Voice.play(audio(), v, vol * S.sound / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ }
      return v.name;
    }
    /* BGM。ブラウザの決まりで、画面に一度さわるまでは音を出せない */
    let woke = false;
    function bgm(track) { // track: 曲の番号か 'play'。null なら止める
      if (!woke) return;
      const on = S.bgm && track !== null;
      try { if (on) audio(); window.Music.set(ac, on ? track : null, S.bgm / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ }
    }
    for (const t of ['pointerup', 'keydown']) document.addEventListener(t, () => { if (!woke) { woke = true; onWake(); } }, true);
    /* 知らせの音 */
    function chirp(seed, n = 2, vol = 0.05) {
      if (!S.sound) return; vol *= S.sound / C.VOLUME;
      try {
        audio();
        for (let i = 0; i < n; i++) {
          const t = ac.currentTime + i * 0.11, o = ac.createOscillator(), g = ac.createGain(), f = 1500 + (seed * 397) % 1700;
          o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (1.25 + (seed % 3) * 0.12), t + 0.04); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.09);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.11);
        }
      } catch (e) { /* 音が出せなくても問題ない */ }
    }

    /* たまごがかえる場面の音。ひびのたびに高くなり、割れるとレア度に応じた和音が鳴る */
    function tones(list, vol) { // [何秒後, 高さHz, 長さ秒, すべらせる先Hz]
      if (!S.sound) return; vol *= S.sound / C.VOLUME;
      try {
        audio();
        for (const [at, f, len, to] of list) {
          const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle';
          o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
        }
      } catch (e) { /* 音が出せなくても問題ない */ }
    }
    const NOTE = [523, 659, 784, 1047, 1319, 1568, 2093], FANFARE = [[0, 2], [0, 1, 2], [0, 1, 2, 3], [0, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]];
    function hatchSound(kind, r) {
      if (kind === 'beat') tones([[0, NOTE[r], 0.16], [0.07, NOTE[r + 1], 0.22]], 0.045);
      else if (kind === 'hold') tones([[0, 196, r === 4 ? 1.1 : 0.8, r === 4 ? 1047 : 784]], 0.035);
      else tones([...FANFARE[r].map((n, i) => [i * 0.08, NOTE[n], 0.35 + r * 0.08]), ...(r > 2 ? [0, 2, 3, 4].map((n) => [FANFARE[r].length * 0.08 + 0.06, NOTE[n], 1.1 + (r - 3) * 0.6]) : [])], r > 2 ? 0.032 : 0.04);
    }

    /* クラッカーの「パン」。短い雑音 */
    function crackle() {
      if (!S.sound) return;
      try {
        audio();
        const n = ac.sampleRate * 0.16 | 0, buf = ac.createBuffer(1, n, ac.sampleRate), x = buf.getChannelData(0), src = ac.createBufferSource(), g = ac.createGain();
        for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9);
        src.buffer = buf; g.gain.value = 0.12 * S.sound / C.VOLUME; src.connect(g).connect(ac.destination); src.start();
      } catch (e) { /* 音が出せなくても問題ない */ }
    }

    /* 図鑑で鳴き声を聞く */
    function listen(notes) { if (S.sound) try { window.Voice.play(audio(), { notes, tone: 1 }, 0.08 * S.sound / C.VOLUME); } catch (e) { /* 音が出せなくても問題ない */ } }

    return { voice, bgm, chirp, hatchSound, crackle, listen };
  }

  window.Sound = { create };
})();
