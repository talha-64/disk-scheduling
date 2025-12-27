import algorithmDescriptions from "../data/algorithmDescriptions";

export default function AlgorithmDescription({ algorithm }) {
  const data = algorithmDescriptions[algorithm];

  // SAFETY GUARD (prevents blank page)
  if (!data) {
    return (
      <div className="card">
        <p className="text-red-600">No description available for {algorithm}</p>
      </div>
    );
  }

  const needsDirection = ["SCAN", "C-SCAN", "LOOK", "C-LOOK"].includes(
    algorithm
  );

  return (
    <div className="card">
      <h2 className="section-title">{data.name}</h2>

      <p className="mb-2">
        <strong>Working:</strong> {data.working}
      </p>

      <ul className="list-disc pl-5 mb-2">
        {data.characteristics.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>

      <p>
        <strong>Time Complexity:</strong> {data.complexity}
      </p>

      {needsDirection && (
        <p className="mt-2 text-sm text-blue-600 font-medium">
          ⚠ Direction-based algorithm (LEFT / RIGHT)
        </p>
      )}
    </div>
  );
}
