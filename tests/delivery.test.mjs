import test from 'node:test';
import assert from 'node:assert/strict';
import { createDeliverySimulation } from '../dist/demos/delivery/simulation.js';

test('delivery progress comes from elapsed time and not the number of frames', () => {
  const delivery = createDeliverySimulation();
  delivery.start(1000);
  delivery.tick(6000);
  assert.equal(delivery.getState().elapsedMs, 5000);
  assert.equal(delivery.getState().progress, 0.125);
  delivery.tick(21000);
  assert.equal(delivery.getState().progress, 0.5);
  assert.equal(delivery.getState().remainingMs, 20000);
});

test('pause accounts for the current interval and excludes time spent paused', () => {
  const delivery = createDeliverySimulation();
  delivery.start(1000);
  delivery.pause(11000);
  delivery.tick(31000);
  assert.equal(delivery.getState().status, 'paused');
  assert.equal(delivery.getState().elapsedMs, 10000);
  delivery.resume(51000);
  delivery.tick(56000);
  assert.equal(delivery.getState().status, 'running');
  assert.equal(delivery.getState().elapsedMs, 15000);
  assert.equal(delivery.getState().remainingMs, 25000);
});

test('completed deliveries clamp at the destination and cannot keep running', () => {
  const delivery = createDeliverySimulation();
  delivery.start(500);
  delivery.tick(60500);
  assert.deepEqual(delivery.getState(), {
    status: 'delivered', elapsedMs: 40000, remainingMs: 0, progress: 1,
  });
  delivery.resume(70000);
  delivery.start(75000);
  delivery.tick(80000);
  assert.equal(delivery.getState().status, 'delivered');
  assert.equal(delivery.getState().elapsedMs, 40000);
});

test('restart clears progress from running, paused, and completed deliveries', () => {
  for (const stopAt of [5000, 20000, 50000]) {
    const delivery = createDeliverySimulation();
    delivery.start(0);
    delivery.tick(stopAt);
    if (stopAt === 20000) delivery.pause(stopAt);
    delivery.restart();
    assert.deepEqual(delivery.getState(), {
      status: 'idle', elapsedMs: 0, remainingMs: 40000, progress: 0,
    });
    delivery.tick(60000);
    assert.equal(delivery.getState().progress, 0);
    delivery.start(65000);
    delivery.tick(75000);
    assert.equal(delivery.getState().progress, 0.25);
  }
});

test('repeated commands do not reset a running or paused interval', () => {
  const delivery = createDeliverySimulation();
  delivery.start(1000);
  delivery.start(2000);
  delivery.resume(3000);
  delivery.pause(11000);
  delivery.pause(21000);
  delivery.resume(31000);
  delivery.resume(36000);
  delivery.tick(41000);
  assert.equal(delivery.getState().elapsedMs, 20000);
});

test('elapsed time does not move backward and snapshots cannot mutate the delivery', () => {
  const delivery = createDeliverySimulation();
  delivery.start(1000);
  delivery.tick(11000);
  delivery.tick(6000);
  const state = delivery.getState();
  assert.equal(state.elapsedMs, 10000);
  state.status = 'idle';
  state.elapsedMs = 0;
  assert.equal(delivery.getState().status, 'running');
  assert.equal(delivery.getState().progress, 0.25);
});
