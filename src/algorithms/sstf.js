export function sstf({ requests, head }) {
  let pending = [...requests];
  let currentHead = head;
  let totalDistance = 0;
  const steps = [];

  let step = 1;

  while (pending.length > 0) {
    pending.sort(
      (a, b) => Math.abs(a - currentHead) - Math.abs(b - currentHead)
    );

    const next = pending.shift();
    const distance = Math.abs(next - currentHead);
    totalDistance += distance;

    steps.push({
      stepNumber: step++,
      currentHead,
      nextRequest: next,
      distanceMoved: distance,
      totalDistance,
      explanation: `Nearest request to ${currentHead} is ${next}`,
    });

    currentHead = next;
  }

  return {
    sequence: steps.map((s) => s.nextRequest),
    steps,
    totalSeek: totalDistance,
    averageSeek: totalDistance / requests.length,
  };
}
