export function fcfs({ requests, head }) {
  let currentHead = head;
  let totalDistance = 0;
  const steps = [];

  requests.forEach((req, index) => {
    const distance = Math.abs(req - currentHead);
    totalDistance += distance;

    steps.push({
      stepNumber: index + 1,
      currentHead,
      nextRequest: req,
      distanceMoved: distance,
      totalDistance,
      explanation: `Head moves from ${currentHead} to ${req} (FCFS order)`,
    });

    currentHead = req;
  });

  return {
    sequence: [...requests],
    steps,
    totalSeek: totalDistance,
    averageSeek: totalDistance / requests.length,
  };
}
