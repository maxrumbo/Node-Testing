import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum should add two positive numbers', () => {
	assert.strictEqual(sum(2, 3), 5);
});

test('sum should add negative and positive number', () => {
	assert.strictEqual(sum(-2, 3), 1);
});

test('sum should add two negative numbers', () => {
	assert.strictEqual(sum(-2, -3), -5);
});

test('sum should add zero and a number', () => {
	assert.strictEqual(sum(0, 5), 5);
	assert.strictEqual(sum(5, 0), 5);
});
