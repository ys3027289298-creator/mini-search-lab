
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { count, filter, order } from '../src/facet.mjs';

test('单值计数', () => {
  assert.equal(count([{ c: 'a' }, { c: 'a' }], 'c')[0].n, 2);
});
test('多值分别计', () => {
  assert.equal(count([{ c: ['a', 'b'] }], 'c').length, 2);
});
test('缺字段不计', () => {
  assert.equal(count([{}], 'c').length, 0);
});
test('单条件过滤', () => {
  assert.equal(filter([{ c: 'a' }, { c: 'b' }], { c: 'a' }).length, 1);
});
test('多条件取交集', () => {
  assert.equal(filter([{ c: 'a', d: 1 }], { c: 'a', d: 2 }).length, 0);
});
test('空条件不过滤', () => {
  assert.equal(filter([1, 2, 3], {}).length, 3);
});
test('数组字段包含即命中', () => {
  assert.equal(filter([{ t: ['a', 'b'] }], { t: 'b' }).length, 1);
});
test('计数降序', () => {
  assert.equal(order([{ key: 'a', n: 1 }, { key: 'b', n: 5 }])[0].key, 'b');
});
test('同数按字典序', () => {
  assert.equal(order([{ key: 'b', n: 1 }, { key: 'a', n: 1 }])[0].key, 'a');
});
