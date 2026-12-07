
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { distance, candidates, fix } from '../src/spellfix.mjs';

test('相同距离为零', () => {
  assert.equal(distance('abc', 'abc'), 0);
});
test('替换为一', () => {
  assert.equal(distance('abc', 'abd'), 1);
});
test('插入为一', () => {
  assert.equal(distance('abc', 'abcd'), 1);
});
test('空串等于长度', () => {
  assert.equal(distance('', 'abc'), 3);
});
test('短词只容一个差异', () => {
  assert.equal(candidates('abcd', ['abce', 'abff']).length, 1);
});
test('长词容两个差异', () => {
  assert.equal(candidates('abcdef', ['abcdff']).length, 1);
});
test('原词不进候选', () => {
  assert.equal(candidates('abc', ['abc']).length, 0);
});
test('有候选就纠', () => {
  assert.equal(fix('abce', ['abcd']).corrected, true);
});
test('无候选保原样', () => {
  assert.equal(fix('zzzz', ['abcd']).word, 'zzzz');
});
