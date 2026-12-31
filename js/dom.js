/* 画面まわりの小物。知らせの窓や、短い文の部品 */
(function () {
  'use strict';
  const { fmt } = window.Core, $ = (id) => document.getElementById(id);
  let toastT;
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
  function float(x, y, m, icon = '') { // icon: 文の前につける絵（SVG）
    const e = document.createElement('span'); e.innerHTML = icon; e.append(m); e.style.left = x + '%'; e.style.top = y + '%';
    $('fx').append(e); setTimeout(() => e.remove(), 1000);
  }
  function dialog(html) { const d = $('dlg'); d.innerHTML = html; if (!d.open) d.showModal(); }
  const close = '<button class="buy wide" data-act="close">とじる</button>';
  const pats = (n) => `<span class="pats${n ? '' : ' none'}" role="img" aria-label="なでた回数 ${fmt(n)}回">♥${fmt(n)}</span>`; // 図鑑の右上に出す、なでた回数
  const starText = (n) => (n ? `<span class="stars-t">★${n}</span>` : '');
  const clock = (t) => { t = Math.ceil(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const set = (el, t) => { if (el.textContent !== t) el.textContent = t; };

  window.Dom = { $, set, toast, float, dialog, close, pats, starText, clock };
})();
