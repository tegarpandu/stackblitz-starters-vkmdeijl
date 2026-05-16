import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum(2, 3) harus mengembalikan 5', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum(5, -3) harus mengembalikan 2', () => {
  assert.strictEqual(sum(5, -3), 2);
});

test('sum(-4, -6) harus mengembalikan -10', () => {
  assert.strictEqual(sum(-4, -6), -10);
});

test('sum(0, 10) harus mengembalikan 10', () => {
  assert.strictEqual(sum(0, 10), 10);
});