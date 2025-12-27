export default function CalculationPanel({ step }) {
  if (!step) return null;

  const { currentHead, nextRequest, distanceMoved, totalDistance } = step;

  const previousTotal = totalDistance - distanceMoved;

  return (
    <div className="card bg-gray-50">
      <h2 className="section-title">Calculation Process</h2>

      <div className="text-sm space-y-2">
        <p>
          <strong>Current Head Position:</strong> {currentHead}
        </p>

        <p>
          <strong>Next Request:</strong> {nextRequest}
        </p>

        <p>
          <strong>Distance Calculation:</strong>
        </p>

        <div className="ml-4 font-mono">
          | {nextRequest} − {currentHead} | = {distanceMoved}
        </div>

        <p>
          <strong>Running Total Calculation:</strong>
        </p>

        <div className="ml-4 font-mono">
          {previousTotal} + {distanceMoved} = {totalDistance}
        </div>
      </div>
    </div>
  );
}
