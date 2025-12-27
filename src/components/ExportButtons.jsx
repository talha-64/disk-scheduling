import { exportPDF } from "../utils/pdfExport";

export default function ExportButtons({ algorithm, mode }) {
  const name =
    mode === "comparison"
      ? "comparison-report.pdf"
      : `${algorithm}-simulation.pdf`;

  return (
    <div className="card flex justify-end gap-3">
      <button
        onClick={() => exportPDF("report", name)}
        className="px-4 py-2 bg-purple-600 text-white rounded"
      >
        Export PDF
      </button>
    </div>
  );
}
