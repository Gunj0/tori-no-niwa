const test = require('node:test'), assert = require('node:assert');
const St = require('../js/store.js'), C = require('../js/core.js');
const mem = (o = {}) => ({ o, getItem: (k) => (k in o ? o[k] : null), setItem(k, v) { o[k] = String(v); }, removeItem(k) { delete o[k]; } });
const clean = (r) => C.sanitize(r, 0), good = (nuts) => JSON.stringify({ ...C.newState(0), nuts });

test('保存して、また読める。読めたデータは控えになる', () => {
  const ls = mem(); let a = St.open(ls, clean, 'a'); assert.equal(a.from, 'new'); assert.equal(a.broken, false);
  const s = C.newState(0); s.nuts = 77; assert.ok(a.save(s));
  a = St.open(ls, clean, 'b'); assert.equal(a.from, 'main'); assert.equal(a.state.nuts, 77); assert.equal(clean(JSON.parse(ls.o[St.OLD])).nuts, 77);
});
test('こわれたデータは残しておき、控えから続ける', () => {
  const bad = good(9).slice(0, -3), ls = mem({ [St.KEY]: bad, [St.OLD]: good(5) }), a = St.open(ls, clean, 'a');
  assert.deepEqual([a.from, a.broken, a.state.nuts], ['old', true, 5]); a.save(a.state); assert.equal(ls.o[St.BROKEN], bad); assert.equal(a.brokenText(), bad);
  const n = mem({ [St.KEY]: bad }), b = St.open(n, clean, 'a'); assert.deepEqual([b.from, b.state], ['new', null]); b.save(C.newState(0)); assert.equal(n.o[St.BROKEN], bad);
});
test('こわれたデータを残せないときは、上書きしない', () => {
  const ls = mem({ [St.KEY]: '{' }), put = ls.setItem; ls.setItem = (k, v) => { if (k === St.BROKEN) throw Error('いっぱい'); put.call(ls, k, v); };
  const a = St.open(ls, clean, 'a'); a.save(C.newState(0)); assert.equal(ls.o[St.KEY], '{');
});
test('あとから開いたタブだけが保存する', () => {
  const ls = mem({ [St.KEY]: good(1) }), a = St.open(ls, clean, 'a'), b = St.open(ls, clean, 'b'); b.state.nuts = 50; assert.ok(b.save(b.state));
  assert.equal(a.mine(), false); assert.equal(a.save(a.state), false); assert.equal(JSON.parse(ls.o[St.KEY]).nuts, 50);
});
test('保存できない環境でも止まらない', () => {
  const no = () => { throw Error('使えない'); }, a = St.open({ getItem: no, setItem: no, removeItem: no }, clean, 'a'); assert.equal(a.from, 'new'); assert.ok(a.save(C.newState(0))); a.clear();
});
