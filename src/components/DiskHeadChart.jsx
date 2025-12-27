import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function DiskHeadChart({ steps, currentStep }) {
  const data = steps
    .map((s, i) => ({
      step: i + 1,
      head: s.nextRequest,
    }))
    .slice(0, currentStep + 1);

  return (
    <div className="card">
      <h2 className="section-title">Disk Head Movement</h2>

      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="step"
          label={{ value: "Step", position: "insideBottom" }}
        />
        <YAxis label={{ value: "Track", angle: -90, position: "insideLeft" }} />
        <Tooltip />
        <Line type="monotone" dataKey="head" stroke="#2563eb" />
      </LineChart>
    </div>
  );
}
