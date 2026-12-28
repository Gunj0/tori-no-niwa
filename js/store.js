/* 進みぐあいの保存。読めなくなったデータは消さずに残し、1つ前の控えから続ける。
   いくつかのタブで開いたときは、あとから開いたほうだけが保存する */
(function () {
  'use strict';
  const KEY = 'tori-no-niwa', OLD = KEY + '-old', BROKEN = KEY + '-broken', TAB = KEY + '-tab';

  /* ls: localStorage。clean: 文字列から戻した値を調べて直す関数（だめなら null）
     from は 'main'（いつもの） 'old'（控え） 'new'（はじめて、またはどちらも読めない） */
  function open(ls, clean, me) {
    const get = (k) => { try { return ls.getItem(k); } catch (e) { return null; } };
    const put = (k, v) => { try { ls.setItem(k, v); return true; } catch (e) { return false; } }; // 保存できない環境でもゲームは続ける
    const parse = (t) => { try { return t ? clean(JSON.parse(t)) : null; } catch (e) { return null; } };
    const text = get(KEY), main = parse(text), old = main ? null : parse(get(OLD));
    let safe = true;
    if (main) put(OLD, text); // 読めたものだけを控えにする
    else if (text) safe = put(BROKEN, text);
    put(TAB, me);
    const mine = () => { const t = get(TAB); return !t || t === me; };
    return {
      state: main || old, from: main ? 'main' : old ? 'old' : 'new', broken: !main && !!text, mine,
      /* 保存する。ほかのタブに代わっていたら、何もせず false */
      save(s) { if (!mine()) return false; if (safe) put(KEY, JSON.stringify(s)); return true; },
      backup() { const t = get(KEY); if (mine() && parse(t)) put(OLD, t); },
      brokenText: () => get(BROKEN) || '',
      clear() { for (const k of [KEY, OLD, BROKEN]) try { ls.removeItem(k); } catch (e) { /* 何もしない */ } },
    };
  }

  const Store = { KEY, OLD, BROKEN, TAB, open };
  if (typeof module !== 'undefined') module.exports = Store; else window.Store = Store;
})();
