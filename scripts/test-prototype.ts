import assert from 'node:assert/strict';
import test from 'node:test';
import { duration, legMs, orderAt } from '../app/prototype/order.ts';

test('the write happens only on arrival and replay starts from the snapshot', () => {
  assert.equal(orderAt(75, 2 * legMs - 1).used, 75);
  assert.equal(orderAt(75, 2 * legMs).used, 76);
  assert.equal(orderAt(75, duration).used, 76);
  assert.equal(orderAt(75, 0).used, 75);
  assert.equal(orderAt(75, duration).used, 76);
});

test('last free block succeeds, already full rejects without changing usage', () => {
  const last = orderAt(99, duration);
  assert.equal(last.used, 100);
  assert.equal(last.rejected, false);
  assert.equal(orderAt(99.9, duration).used, 99.9);
  const full = orderAt(100, duration);
  assert.equal(full.used, 100);
  assert.equal(full.rejected, true);
  assert.match(full.message, /gagal/);
});

test('capacity labels distinguish warning, critical, near-full and full', () => {
  for (const [value, label] of [
    [0, 'Normal'],
    [59, 'Normal'],
    [60, 'Waspada'],
    [84, 'Waspada'],
    [85, 'Kritis'],
    [94, 'Kritis'],
    [95, 'Hampir penuh'],
    [99.9, 'Hampir penuh'],
    [100, 'Penuh'],
  ] as const)
    assert.equal(orderAt(value, 0).status, label);
});
