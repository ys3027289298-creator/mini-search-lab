
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tf, idf, score, rank } from '../src/ranker.mjs';

test('词频按比例', () => {
  assert.equal(tf('a b', 'a').value, 0.5);
});
test('没出现为零', () => {
  assert.equal(tf('a b', 'z').hits, 0);
});
test('空文档为零', () => {
  assert.equal(tf('', 'a').value, 0);
});
test('df 为零时 idf 为零', () => {
  assert.equal(idf(10, 0).value, 0);
});
test('df 小则 idf 大', () => {
  assert.ok(idf(100, 1).value > idf(100, 50).value);
});
test('综合分正数', () => {
  assert.ok(score('a a b', 'a', 100, 10).value > 0);
});
test('排序按分降序', () => {
  assert.equal(rank([{ score: 1 }, { score: 3 }])[0].score, 3);
});
test('同分保持原序', () => {
  assert.deepEqual(rank([{ id: 'a', score: 1 }, { id: 'b', score: 1 }]).map((x) => x.id), ['a', 'b']);
});
test('输出不带下标', () => {
  assert.equal('i' in rank([{ score: 1 }])[0], false);
});
