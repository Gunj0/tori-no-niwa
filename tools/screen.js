/* Chrome で実際に動かして、画面と操作を確かめる。鳥や場所を足したとき、画面まわりを直したときに使う。
   使い方: node tools/screen.js 出力フォルダ [3Dで見る鳥のid …]
   Chrome の場所がちがうときは、環境変数 CHROME で指定する */
'use strict';
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
const C = require('../js/core.js'), OUT = process.argv[2], IDS = process.argv.slice(3), PAGE = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', KEY = 'tori-no-niwa';
if (!OUT) { console.error('使い方: node tools/screen.js 出力フォルダ [3Dで見る鳥のid …]'); process.exit(2); }
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), errors = [];
let bad = 0;
const check = (name, ok, more = '') => { if (!ok) bad++; console.log(ok ? '○' : '×', name, more); };

/* 1つのタブを動かす */
async function connect(target) {
  const ws = new WebSocket(target.webSocketDebuggerUrl), wait4 = {}; let n = 0;
  await new Promise((ok, ng) => { ws.onopen = ok; ws.onerror = ng; });
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) wait4[d.id](d); else if (d.method === 'Runtime.exceptionThrown') { const e = d.params.exceptionDetails; errors.push(e.exception?.description || e.text); } };
  const send = (method, params = {}) => new Promise((ok, ng) => { wait4[++n] = (d) => (d.error ? ng(new Error(method + ' ' + d.error.message)) : ok(d.result)); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  return { send, run, shot: async (name, clip) => fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from((await send('Page.captureScreenshot', clip ? { clip: { ...clip, scale: 1 } } : {})).data, 'base64')) };
}

/* すべての鳥がいて、あちこちを確かめやすい保存データ */
function sample() {
  const s = C.newState(Date.now()); s.nuts = 1e13; s.areaSeen = C.AREAS.length; s.swipeTip = C.TIP_MAX; s.sound = s.bgm = 0; s.nests = []; s.cheered = C.AREAS.map((_, a) => C.SPECIES.filter((b) => C.areaOf(b) === a).length); s.fac = { nest: 2 };
  for (const b of C.SPECIES) { s.dex[b.id] = 2; s.birds[b.id] = { lv: 40 }; }
  for (const f of C.FACILITIES) if (f.id.startsWith('feeder')) s.fac[f.id] = 12;
  for (const e of C.EGGS) if (!e.legend && e.area) s.nests.push({ egg: e.id, left: 500, total: 1000 });
  return s;
}

async function main(port, page) {
  const { send, run, shot } = page, here = '[...document.querySelectorAll(".land")].findIndex((l) => !l.inert)', open = '[...document.querySelectorAll("dialog[open]")].map((d) => d.innerText).join()';
  const visit = async (url = PAGE) => { await send('Page.navigate', { url: 'about:blank' }); await send('Page.navigate', { url }); await wait(1500); };
  const closeAll = () => run('document.querySelectorAll("dialog[open]").forEach((d) => d.close())');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 780, deviceScaleFactor: 2, mobile: true });
  // はじめに1度だけ、保存データを入れる
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.protocol === 'file:' && !sessionStorage.ready) { sessionStorage.ready = 1; localStorage.setItem('${KEY}', ${JSON.stringify(JSON.stringify(sample()))}); }` });
  await visit(); check('はじめに窓が出ていない', !(await run(open)));

  for (let a = 0; a < C.AREAS.length; a++) {
    if (a) { await run('place.click()'); await run(`document.querySelector('.places [data-id="${a}"]').click()`); await wait(1200); }
    const birds = await run(`document.querySelectorAll('#land${a} .perch svg').length`), all = C.SPECIES.filter((b) => C.areaOf(b) === a).length;
    check(C.AREAS[a], (await run(here)) === a && birds === all, `鳥 ${birds}/${all}`); await shot(`場所${a}_${C.AREAS[a]}`);
  }
  for (const t of ['birds', 'eggs', 'garden', 'dex', 'play']) { await run(`document.getElementById('t-${t}').click()`); await wait(300); check('メニュー ' + t, await run('panel.children.length > 0')); await shot('メニュー_' + t); }

  // 開きなおしても、同じ場所とメニューから始まる
  const spot = `(() => { const s = scene.getBoundingClientRect(), v = [...document.querySelectorAll('.land')].filter((l) => l.offsetParent && Math.abs(l.getBoundingClientRect().x - s.x) < 1); return v.map((l) => l.id) + ' ' + place.textContent + ' ' + document.querySelector('.tabs [aria-selected=true]').dataset.id; })()`;
  await run('place.click()'); await run('document.querySelector(\'.places [data-id="4"]\').click()'); await run("document.getElementById('t-dex').click()"); await wait(400); // 動いているとちゅうで開きなおす
  await visit(); check('開きなおしても、同じ場所とメニュー', (await run(spot)) === `land4 ${C.AREAS[4]} dex`, await run(spot)); await shot('開きなおし');
  await run('go.click()'); await wait(1300); check('そこから、となりへ動ける', (await run(spot)) === `land5 ${C.AREAS[5]} dex`, await run(spot));

  await run('document.querySelector(".gear").click()'); await wait(300); check('設定', (await run(open)).includes('作者')); await run('dlg.scrollTo(0, 9999)'); await shot('設定'); await closeAll();

  // ボタンと操作
  const saved = async (f) => { await run('dispatchEvent(new Event("pagehide"))'); return run(`(${f})(JSON.parse(localStorage['${KEY}']))`); }, press = async (q) => { await run(`document.querySelector(${JSON.stringify(q)}).click()`); await wait(150); };
  await closeAll(); await run('place.click()'); await press('.places [data-id="0"]'); await wait(1200);
  await press('#t-birds'); await press('[data-act="want"][data-id="10"]'); await press('[data-act="feed"][data-id="suzume"]'); check('ごはん×10', (await saved('(s) => s.birds.suzume.lv')) === 50);
  await press('[data-act="auto"]'); check('自動ごはん', await saved('(s) => s.auto')); await press('[data-act="auto"]');
  await press('#t-eggs'); await press('[data-act="egg"][data-id="futsu"]'); check('たまごをむかえる', await saved('(s) => s.nests.some((n) => n.egg === "futsu")'));
  const left = '(s) => s.nests.find((n) => n.egg === "futsu").left', before = await saved(left); await press('#land0 .nests .warm'); await press('#land0 .nests .warm'); check('巣をタップすると、はやまる', before - (await saved(left)) > 2);
  await press('#t-garden'); await press('[data-act="fac"][data-id="bath"]'); check('にわの手入れ', (await saved('(s) => s.fac.bath')) === 1);
  await press('#t-dex'); await run(`(() => { const i = document.querySelector('.find input'); i.value = 'いんこ'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`); check('ずかんの検索', await run(`[...document.querySelectorAll('.dex button')].filter((b) => !b.hidden).every((b) => b.textContent.includes('インコ'))`));
  await press('[data-act="dex"][data-id="suzume"]'); await press('[data-act="listen"]'); check('鳴き声を聞く', (await run(open)).includes('♪')); await closeAll();
  await run(`document.getElementById('t-dex').focus()`); await run(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))`); check('矢印キーでメニューが変わる', (await run('document.activeElement.id')) === 't-play');
  await press('[data-act="play"][data-id="nuts"]'); check('ミニゲームが開く', await run('play.open')); await closeAll();
  await run('scrollTo(0, 0)'); const at = await run(`(() => { const r = [...document.querySelectorAll('#land0 .perch')].map((p) => p.getBoundingClientRect()).find((r) => r.x > 20 && r.right < 370); return [r.x + r.width / 2, r.y + r.height / 2]; })()`), mouse = (type) => send('Input.dispatchMouseEvent', { type, x: at[0], y: at[1], button: 'left', clickCount: 1 });
  await mouse('mousePressed'); await wait(60); await mouse('mouseReleased'); await wait(150); check('鳥をタップすると、木の実がもらえる', await run('fx.children.length > 0 && !pet.open'));
  await wait(1100); await mouse('mousePressed'); await wait(700); await mouse('mouseReleased'); await wait(200); check('長押しで、3Dの鳥が開く', await run('pet.open && !fx.children.length')); await closeAll();
  await press('.gear'); await run('window.keep = null; Object.defineProperty(navigator, "clipboard", { value: { writeText: async (t) => { window.keep = t; } } })'); await press('[data-act="copy"]'); const code = await run('window.keep'); await closeAll();
  await press('#t-garden'); await press('[data-act="fac"][data-id="bath"]'); await press('.gear'); await run(`code.value = ${JSON.stringify(code)}`); await press('[data-act="import"]'); check('コードで、前の進みぐあいに戻る', (await saved('(s) => s.fac.bath')) === 1);
  await press('#t-garden'); await press('[data-act="fac"][data-id="bath"]'); check('戻したあとも、続きが遊べる', (await saved('(s) => s.fac.bath')) === 2 && (await run('panel.innerText')).includes('Lv.2'));

  // 指ではらって、となりへ
  await run('scrollTo(0, 0)'); await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  const from = await run(here), touch = (type, x) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 200 }] });
  await touch('touchStart', 300); for (let x = 280; x >= 120; x -= 20) { await wait(20); await touch('touchMove', x); } await touch('touchEnd'); await wait(1300);
  check('はらうと、となりの場所へ', (await run(here)) === (from + 1) % C.AREAS.length); await closeAll();

  // たまごがかえる場面と、場所の鳥がそろったお祝い。どちらも、どこをタップしても閉じる
  const dialogs = '[...document.querySelectorAll("dialog[open]")].map((d) => d.id).join()', click = async () => { for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: 30, y: 300, button: 'left', clickCount: 1 }); await wait(700); };
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.protocol === 'file:' && sessionStorage.last) { sessionStorage.removeItem('last'); const s = JSON.parse(localStorage['${KEY}']); for (const id of ['hibari']) { delete s.dex[id]; delete s.birds[id]; } s.cheered[8] = 0; s.nests = [{ egg: 'tsukushi', left: 0, total: 9 }]; localStorage['${KEY}'] = JSON.stringify(s); }` });
  await run('sessionStorage.last = 1'); await visit(); await run('window.dice = Math.random, Math.random = () => 0.0001'); /* 必ずヒバリがうまれるように */ await run('place.click()'); await run('document.querySelector(\'.places [data-id="8"]\').click()'); await wait(1200);
  await run('document.querySelector("#land8 .nests button").click()'); await wait(1500); check('うまれた場面', (await run(dialogs)) === 'hatch' && (await run('hatch.innerText')).includes('ヒバリ'), await run('hatch.innerText.split("\\n")[0]')); await shot('うまれた');
  await run('Math.random = window.dice'); await click(); check('どこをタップしても閉じて、お祝いが出る', (await run(dialogs)) === 'party', (await run('party.innerText')).replace(/\s+/g, ' ')); await wait(900); await shot('お祝い1'); await wait(1300); await shot('お祝い2');
  await click(); check('お祝いも、タップで閉じる', !(await run(dialogs)));

  // 3D
  for (const id of IDS.length ? IDS : ['shimaenaga', 'suzume']) {
    await visit(PAGE + '#pet=' + id); const r = await run('(() => { const c = document.querySelector("#pet canvas"); if (!c) return null; const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()');
    check('3D ' + id, !!r); if (r) await shot('3D_' + id, r); await closeAll();
  }

  // ほかのタブで開くと止まる
  await visit(); const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(PAGE)}`, { method: 'PUT' })).json(); await wait(2000);
  check('ほかのタブで開くと止まる', (await run(open)).includes('ほかのタブで開いています')); await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`);
  await run('document.querySelector("[data-act=reload]").click()'); await wait(1500); check('「このタブで遊ぶ」で戻る', !(await run(open)));

  // こわれた保存データ
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.protocol === 'file:' && sessionStorage.cut) { sessionStorage.removeItem('cut'); localStorage['${KEY}'] = localStorage['${KEY}'].slice(0, -3); }` });
  await run('sessionStorage.cut = 1'); await visit(); check('こわれた保存データは、控えから続ける', (await run(open)).includes('控えから続けます')); await closeAll(); await wait(5500);
  check('控えの鳥がそろっている', (await run(`Object.keys(JSON.parse(localStorage['${KEY}']).birds).length`)) === C.SPECIES.length);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tori-')), chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
  chrome.on('error', (e) => { console.error('Chrome を起動できません', e.message); process.exit(2); });
  try {
    const file = path.join(dir, 'DevToolsActivePort'); for (let i = 0; i < 75 && !fs.existsSync(file); i++) await wait(200); await wait(300);
    const port = fs.readFileSync(file, 'utf8').split('\n')[0], list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    await main(port, await connect(list.find((t) => t.type === 'page')));
    check('画面のエラーなし', !errors.length, errors.join('\n'));
  } catch (e) { bad++; console.error(e); } finally {
    await new Promise((r) => { chrome.once('exit', r); chrome.kill(); }); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
  console.log(bad ? `${bad}件の問題があります` : `すべて問題ありません。画像は ${OUT}`); process.exit(bad ? 1 : 0);
})();
