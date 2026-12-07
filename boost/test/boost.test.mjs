
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { field, decay, combine, normalize } from '../src/boost.mjs';

test('单字段加权', () => {
  assert.equal(field({ a: 2 }, { a: 3 }).value, 6);
});
test('多字段累加', () => {
  assert.equal(field({ a: 1, b: 1 }, { a: 2, b: 3 }).value, 5);
});
test('缺字段按零', () => {
  assert.equal(field({}, { a: 5 }).value, 0);
});
test('零龄衰减为一', () => {
  assert.equal(decay(0, 100).value, 1);
});
test('半衰期衰减到一半', () => {
  assert.equal(decay(100, 100).value, 0.5);
});
test('半衰期为零不衰减', () => {
  assert.equal(decay(999, 0).value, 1);
});
test('合并后分数下降', () => {
  assert.ok(combine(10, 100, 100).value < 10);
});
test('归一后最大是一', () => {
  assert.equal(normalize([{ score: 4 }, { score: 2 }])[0].score, 1);
});
test('全零保持零', () => {
  assert.equal(normalize([{ score: 0 }])[0].score, 0);
});
