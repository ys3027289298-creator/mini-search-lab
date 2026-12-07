
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drop, ratio, keep } from '../src/stopwords.mjs';

test('去掉停用词', () => {
  assert.equal(drop(['a', 'the'], ['the']).length, 1);
});
test('大小写不敏感', () => {
  assert.equal(drop(['A'], ['a']).length, 0);
});
test('不匹配的保留', () => {
  assert.equal(drop(['a', 'b'], ['c']).length, 2);
});
test('比例按去掉的部分算', () => {
  assert.equal(ratio(['a', 'b'], ['a']).value, 0.5);
});
test('全保留比例为零', () => {
  assert.equal(ratio(['a'], ['a']).value, 0);
});
test('空输入比例为零', () => {
  assert.equal(ratio([], []).value, 0);
});
test('含数字要保留', () => {
  assert.equal(keep('a1').keep, true);
});
test('单字母要保留', () => {
  assert.equal(keep('a').keep, true);
});
test('普通词可当停用词', () => {
  assert.equal(keep('the').keep, false);
});
