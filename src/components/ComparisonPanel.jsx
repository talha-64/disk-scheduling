export default function ComparisonPanel({ results }) {
  if (!results.length) return null;

  const best = Math.min(...results.map((r) => r.totalSeek));

  return (
    <div className="card bg-gray-50">
      <h2 className="section-title">Algorithm Comparison</h2>

      <table className="w-full border text-center">
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Total Seek</th>
            <th>Average Seek</th>
            <th>Best</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr
              className={r.totalSeek === best ? "bg-green-50" : ""}
              key={r.name}
            >
              <td>{r.name}</td>
              <td>{r.totalSeek}</td>
              <td>{r.averageSeek.toFixed(2)}</td>
              <td>{r.totalSeek === best ? "✔" : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
