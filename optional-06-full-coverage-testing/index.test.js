import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('sum returns correct result for two positive numbers', () => {
	assert.strictEqual(sum(2, 3), 5);
	assert.strictEqual(sum(0, 5), 5);
	assert.strictEqual(sum(7, 0), 7);
});

test('sum returns 0 if either argument is not a number', () => {
	assert.strictEqual(sum('2', 3), 0);
	assert.strictEqual(sum(2, '3'), 0);
	assert.strictEqual(sum(null, 3), 0);
	assert.strictEqual(sum(2, undefined), 0);
	assert.strictEqual(sum({}, []), 0);
});

test('sum returns 0 if either argument is negative', () => {
	assert.strictEqual(sum(-1, 3), 0);
	assert.strictEqual(sum(2, -3), 0);
	assert.strictEqual(sum(-2, -3), 0);
});

test('sum returns 0 for both arguments zero', () => {
	assert.strictEqual(sum(0, 0), 0);
});
