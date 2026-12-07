
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build, lookup, add, remove } from '../src/indexer.mjs';

test('建索引后能查到', () => {
  assert.deepEqual(lookup(build([{ id: 1, text: 'a b' }]), 'a'), [1]);
});
test('多文档同词', () => {
  assert.equal(lookup(build([{ id: 1, text: 'a' }, { id: 2, text: 'a' }]), 'a').length, 2);
});
test('查不到为空', () => {
  assert.deepEqual(lookup(build([{ id: 1, text: 'a' }]), 'z'), []);
});
test('查询转小写', () => {
  assert.deepEqual(lookup(build([{ id: 1, text: 'Ab' }]), 'ab'), [1]);
});
test('追加后能查到', () => {
  assert.deepEqual(lookup(add(build([]), 5, 'x'), 'x'), [5]);
});
test('重复追加去重', () => {
  assert.equal(lookup(add(add(build([]), 1, 'x'), 1, 'x'), 'x').length, 1);
});
test('删除后查不到', () => {
  assert.deepEqual(lookup(remove(build([{ id: 1, text: 'a' }]), 1), 'a'), []);
});
test('删除不影响其他文档', () => {
  assert.deepEqual(lookup(remove(build([{ id: 1, text: 'a' }, { id: 2, text: 'a' }]), 1), 'a'), [2]);
});
