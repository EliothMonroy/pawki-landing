export function createDeliverySimulation() {
  const durationMs = 40000;
  let status = 'idle';
  let elapsedMs = 0;
  let intervalStartedAt = 0;
  let elapsedBeforeInterval = 0;

  function tick(now) {
    if (status !== 'running') return;
    elapsedMs = Math.min(durationMs, Math.max(elapsedMs, elapsedBeforeInterval + now - intervalStartedAt));
    if (elapsedMs === durationMs) status = 'delivered';
  }

  function begin(now) {
    intervalStartedAt = now;
    elapsedBeforeInterval = elapsedMs;
    status = 'running';
  }

  return {
    start(now) { if (status === 'idle') begin(now); },
    tick,
    pause(now) {
      if (status !== 'running') return;
      tick(now);
      if (status === 'running') status = 'paused';
    },
    resume(now) { if (status === 'paused') begin(now); },
    restart() {
      status = 'idle';
      elapsedMs = 0;
      elapsedBeforeInterval = 0;
      intervalStartedAt = 0;
    },
    getState: () => ({ status, elapsedMs, remainingMs: durationMs - elapsedMs, progress: elapsedMs / durationMs }),
  };
}
