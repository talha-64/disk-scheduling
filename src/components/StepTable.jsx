export default function StepTable({ steps }) {
  return (
    <div className="card overflow-x-auto">
      <h2 className="section-title">Step-by-Step Execution</h2>

      <table className="w-full border mt-4 text-sm text-center">
        <thead className="bg-gray-100">
          <tr>
            <th>Step</th>
            <th>Current</th>
            <th>Next</th>
            <th>Distance</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {steps.map((s) => (
            <tr key={s.stepNumber}>
              <td>{s.stepNumber}</td>
              <td>{s.currentHead}</td>
              <td>{s.nextRequest}</td>
              <td>{s.distanceMoved}</td>
              <td>{s.totalDistance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
