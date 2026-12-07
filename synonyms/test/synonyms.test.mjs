
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { expand, expandAll, transitive } from '../src/synonyms.mjs';

test('命中组展开', () => {
  assert.equal(expand('a', [['a', 'b']]).length, 2);
});
test('未命中返回原词', () => {
  assert.deepEqual(expand('z', [['a', 'b']]), ['z']);
});
test('大小写不敏感', () => {
  assert.equal(expand('A', [['a', 'b']]).length, 2);
});
test('多词合并去重', () => {
  assert.equal(expandAll(['a', 'b'], [['a', 'b']]).length, 2);
});
test('不同组分别展开', () => {
  assert.equal(expandAll(['a', 'c'], [['a', 'b'], ['c', 'd']]).length, 4);
});
test('同组传递成一组', () => {
  assert.equal(transitive([['a', 'b']]).length, 1);
});
test('跨组连通合并', () => {
  assert.equal(transitive([['a', 'b'], ['b', 'c']]).length, 1);
});
test('无交集保持两组', () => {
  assert.equal(transitive([['a', 'b'], ['c', 'd']]).length, 2);
});
