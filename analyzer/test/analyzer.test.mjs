
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split, uniq, length } from '../src/analyzer.mjs';

test('按非字母切', () => {
  assert.equal(split('a b').length, 2);
});
test('转小写', () => {
  assert.equal(split('AB')[0].term, 'ab');
});
test('中文不切碎', () => {
  assert.equal(split('你好 世界').length, 2);
});
test('记录位置', () => {
  assert.equal(split('ab cd')[1].at, 3);
});
test('空文本为零', () => {
  assert.equal(split('').length, 0);
});
test('去重保留首次', () => {
  assert.equal(uniq(split('a b a')).length, 2);
});
test('去重不改变顺序', () => {
  assert.equal(uniq(split('b a'))[0].term, 'b');
});
test('词数正确', () => {
  assert.equal(length('a b c').n, 3);
});
test('空文本词数为零', () => {
  assert.equal(length('').n, 0);
});
