import html2pdf from "html2pdf.js";

export function exportPDF(elementId, fileName) {
  const element = document.getElementById(elementId);

  // Enable PDF mode
  document.body.classList.add("pdf-mode");

  html2pdf()
    .set({
      margin: 15,
      filename: fileName,
      html2canvas: { scale: 2 },
      jsPDF: { format: "a4", orientation: "portrait" },
    })
    .from(element)
    .save()
    .then(() => {
      // Disable PDF mode after export
      document.body.classList.remove("pdf-mode");
    });
}
