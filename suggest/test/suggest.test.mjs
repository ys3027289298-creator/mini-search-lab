
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prefix, order, limit } from '../src/suggest.mjs';

test('前缀命中', () => {
  assert.equal(prefix([{ word: 'abcd' }], 'ab').length, 1);
});
test('前缀不命中', () => {
  assert.equal(prefix([{ word: 'abcd' }], 'zz').length, 0);
});
test('大小写不敏感', () => {
  assert.equal(prefix([{ word: 'Abc' }], 'a').length, 1);
});
test('热度高的在前', () => {
  assert.equal(order([{ word: 'a', count: 1 }, { word: 'b', count: 5 }])[0].word, 'b');
});
test('同热度按字典序', () => {
  assert.equal(order([{ word: 'b', count: 1 }, { word: 'a', count: 1 }])[0].word, 'a');
});
test('限制返回条数', () => {
  assert.equal(limit([1, 2, 3], 2).shown.length, 2);
});
test('剩余条数正确', () => {
  assert.equal(limit([1, 2, 3], 2).more, 1);
});
test('不超上限时剩余为零', () => {
  assert.equal(limit([1], 5).more, 0);
});
