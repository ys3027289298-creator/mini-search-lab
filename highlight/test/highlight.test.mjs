
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spans, merge, pieces } from '../src/highlight.mjs';

test('找到一个命中', () => {
  assert.equal(spans('abc', ['b']).length, 1);
});
test('同一词多次命中', () => {
  assert.equal(spans('abab', ['ab']).length, 2);
});
test('多个词分别定位', () => {
  assert.equal(spans('abcd', ['a', 'c']).length, 2);
});
test('空词忽略', () => {
  assert.equal(spans('abc', ['']).length, 0);
});
test('重叠合并', () => {
  assert.equal(merge([{ from: 0, to: 3 }, { from: 2, to: 5 }]).length, 1);
});
test('相邻合并', () => {
  assert.equal(merge([{ from: 0, to: 2 }, { from: 2, to: 4 }]).length, 1);
});
test('不相邻不合并', () => {
  assert.equal(merge([{ from: 0, to: 1 }, { from: 3, to: 4 }]).length, 2);
});
test('切段覆盖全文', () => {
  const p = pieces('abcd', [{ from: 1, to: 2 }]);
  assert.equal(p.map((x) => x.text).join(''), 'abcd');
});
test('命中段标记正确', () => {
  const p = pieces('abcd', [{ from: 1, to: 2 }]);
  assert.equal(p.filter((x) => x.hit).length, 1);
});
