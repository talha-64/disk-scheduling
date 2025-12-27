export default function AlgorithmSelector({ selected, onChange }) {
  const algorithms = ["FCFS", "SSTF", "SCAN", "C-SCAN", "LOOK", "C-LOOK"];

  return (
    <div className="card">
      <h2 className="section-title">Select Algorithm</h2>

      <select
        className="border px-3 py-2 rounded w-full"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        {algorithms.map((algo) => (
          <option key={algo} value={algo}>
            {algo}
          </option>
        ))}
      </select>
    </div>
  );
}
