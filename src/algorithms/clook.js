export function clook({ requests = [], head, direction }) {
  let steps = [];
  let totalDistance = 0;
  let current = head;
  let step = 1;

  const left = requests.filter((r) => r < head).sort((a, b) => a - b);
  const right = requests.filter((r) => r >= head).sort((a, b) => a - b);

  let sequence = [];

  if (direction === "RIGHT") {
    sequence = [...right, ...left];
  } else {
    sequence = [...left.reverse(), ...right.reverse()];
  }

  sequence.forEach((next) => {
    const distance = Math.abs(current - next);
    totalDistance += distance;

    steps.push({
      stepNumber: step++,
      currentHead: current,
      nextRequest: next,
      distanceMoved: distance,
      totalDistance,
      explanation: `Head moves from ${current} to ${next}`,
    });

    current = next;
  });

  return {
    sequence,
    steps,
    totalSeek: totalDistance,
    averageSeek: totalDistance / requests.length,
  };
}
