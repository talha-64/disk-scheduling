export function scan({ requests, head, diskSize, direction }) {
  let currentHead = head;
  let totalDistance = 0;
  const steps = [];

  const left = requests.filter((r) => r < head).sort((a, b) => b - a);
  const right = requests.filter((r) => r >= head).sort((a, b) => a - b);

  const order =
    direction === "LEFT"
      ? [...left, 0, ...right]
      : [...right, diskSize - 1, ...left];

  order.forEach((req, index) => {
    const distance = Math.abs(req - currentHead);
    totalDistance += distance;

    steps.push({
      stepNumber: index + 1,
      currentHead,
      nextRequest: req,
      distanceMoved: distance,
      totalDistance,
      explanation: `SCAN moves head from ${currentHead} to ${req}`,
    });

    currentHead = req;
  });

  return {
    sequence: order,
    steps,
    totalSeek: totalDistance,
    averageSeek: totalDistance / requests.length,
  };
}
