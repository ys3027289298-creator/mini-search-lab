
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { find, cut, ellipsis } from '../src/snippet.mjs';

test('找得到命中点', () => {
  assert.equal(find('abcdef', 'cd').at, 2);
});
test('找不到为负', () => {
  assert.equal(find('abcdef', 'zz').found, false);
});
test('大小写不敏感', () => {
  assert.equal(find('AbC', 'abc').at, 0);
});
test('以命中点为中心截', () => {
  const r = cut('x'.repeat(30) + 'hit' + 'y'.repeat(30), 31, 10);
  assert.ok(r.text.includes('hit'));
});
test('开头不补省略号', () => {
  assert.equal(cut('abcdef', -1, 4).clipped, true);
});
test('短文本不截断', () => {
  assert.equal(cut('abc', 0, 10).clipped, false);
});
test('截断时加省略号', () => {
  assert.ok(ellipsis({ text: 'a', clipped: true }).startsWith('…'));
});
test('不截断不加省略号', () => {
  assert.equal(ellipsis({ text: 'abc', clipped: false }), 'abc');
});
