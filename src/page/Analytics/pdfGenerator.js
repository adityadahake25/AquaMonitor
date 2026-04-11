import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import html2canvas from "html2canvas";

// 🔥 WQI FUNCTION
const calculateWQI = (t, p, turb) => {
  return Math.round((t + p * 10 + turb / 2) / 3);
};

// 🔥 MAIN FUNCTION
export const generatePDFReport = async ({
  labels,
  temp,
  turbidity,
  ph,
  range,
  exportRef,
}) => {
  const pdf = new jsPDF("p", "mm", "a4");

  const today = new Date().toLocaleString();

  // 🔷 HEADER
  pdf.setFillColor(14, 165, 233);
  pdf.rect(0, 0, 210, 22, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);
  pdf.text("AquaMonitor Water Quality Report", 14, 14);

  // RESET
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(10);
  pdf.text(`Generated: ${today}`, 14, 30);
  pdf.text(`Range: Last ${range} Days`, 14, 35);

  // 🔷 TABLE DATA
  const tableData = labels.map((label, i) => {
    const t = Number(temp[i].toFixed(1));
    const turb = Number(turbidity[i].toFixed(1));
    const p = Number(ph[i].toFixed(1));

    const wqi = calculateWQI(t, p, turb);

    let status = "Good";
    if (wqi < 60) status = "Poor";
    else if (wqi < 75) status = "Moderate";

    return [label, t, p, turb, wqi, status];
  });

  // 🔷 TABLE
  autoTable(pdf, {
    startY: 45,
    head: [["Day", "Temp", "pH", "Turbidity", "WQI", "Status"]],
    body: tableData,
    theme: "grid",
    styles: {
      halign: "center",
      fontSize: 10,
    },
    headStyles: {
      fillColor: [14, 165, 233],
      textColor: 255,
    },
    alternateRowStyles: {
      fillColor: [240, 249, 255],
    },
    didParseCell: (data) => {
      if (data.column.index === 5) {
        if (data.cell.raw === "Good")
          data.cell.styles.textColor = [34, 197, 94];
        else if (data.cell.raw === "Moderate")
          data.cell.styles.textColor = [245, 158, 11];
        else data.cell.styles.textColor = [239, 68, 68];
      }
    },
  });

  // 🔷 SUMMARY
  const avg = (arr) => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2);

  let y = pdf.lastAutoTable.finalY + 10;

  pdf.setFontSize(12);
  pdf.setTextColor(14, 165, 233);
  pdf.text("Summary", 14, y);

  pdf.setTextColor(0, 0, 0);
  y += 6;

  pdf.setFontSize(10);
  pdf.text(`Avg Temp: ${avg(temp)} °C`, 14, y);
  y += 5;
  pdf.text(`Avg Turbidity: ${avg(turbidity)}`, 14, y);

  // 🔷 GRAPH
  const canvas = await html2canvas(exportRef.current, {
    scale: 2,
    backgroundColor: "#ffffff",
  });

  const img = canvas.toDataURL("image/png");

  pdf.addPage();
  pdf.setFontSize(12);
  pdf.text("Graphical Analysis", 14, 15);
  pdf.addImage(img, "PNG", 10, 25, 180, 100);

  pdf.save(`AquaMonitor_Report_${range}D.pdf`);
};
