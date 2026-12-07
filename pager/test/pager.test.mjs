
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { offset, slice, pages } from '../src/pager.mjs';

test('第一页偏移为零', () => {
  assert.equal(offset(1, 10).at, 0);
});
test('第二页偏移等于页大小', () => {
  assert.equal(offset(2, 10).at, 10);
});
test('页号小于一归零', () => {
  assert.equal(offset(0, 10).at, 0);
});
test('取第一页', () => {
  assert.equal(slice([1, 2, 3], 1, 2).items.length, 2);
});
test('取第二页', () => {
  assert.deepEqual(slice([1, 2, 3], 2, 2).items, [3]);
});
test('越界返回空', () => {
  assert.equal(slice([1, 2], 9, 2).items.length, 0);
});
test('页数向上取整', () => {
  assert.equal(pages(21, 10).n, 3);
});
test('整除页数', () => {
  assert.equal(pages(20, 10).n, 2);
});
test('空列表也算一页', () => {
  assert.equal(pages(0, 10).n, 1);
});
