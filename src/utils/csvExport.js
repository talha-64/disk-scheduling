import { saveAs } from "file-saver";

export function exportCSV(filename, rows) {
  const csvContent =
    "data:text/csv;charset=utf-8," + rows.map((r) => r.join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  saveAs(blob, filename);
}
