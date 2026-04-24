import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import html2canvas from "html2canvas";

/* 🔥 CORRECT WQI (MATCH DASHBOARD) */
const calculateWQI = (temp, ph, turbidity) => {
  const tempScore = Math.max(0, 100 - Math.abs(temp - 27) * 5);
  const phScore = Math.max(0, 100 - Math.abs(ph - 7.5) * 20);
  const turbScore = Math.max(0, 100 - turbidity * 2);

  return Math.round(tempScore * 0.3 + phScore * 0.3 + turbScore * 0.4);
};

/* 🔥 STATUS */
const getStatus = (wqi) => {
  if (wqi >= 75) return "Good";
  if (wqi >= 50) return "Moderate";
  return "Poor";
};

/* 🔥 SAFE AVG */
const avg = (arr) =>
  arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : 0;

/* 🔥 MAIN FUNCTION */
export const generatePDFReport = async ({
  labels,
  temp,
  turbidity,
  ph,
  range,
  exportRef,
}) => {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageHeight = pdf.internal.pageSize.height;

  const today = new Date().toLocaleString();

  /* ================= HEADER ================= */
  pdf.setFillColor(14, 165, 233);
  pdf.rect(0, 0, 210, 22, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);
  pdf.text("AquaMonitor Water Quality Report", 14, 14);

  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(10);
  pdf.text(`Generated: ${today}`, 14, 30);
  pdf.text(`Range: Last ${range} Days`, 14, 35);

  /* ================= TABLE ================= */
  const tableData = labels.map((label, i) => {
    const t = Number(temp[i].toFixed(1));
    const turb = Number(turbidity[i].toFixed(1));
    const p = Number(ph[i].toFixed(2));

    const wqi = calculateWQI(t, p, turb);
    const status = getStatus(wqi);

    return [label, `${t} °C`, `${p}`, `${turb} NTU`, wqi, status];
  });

  autoTable(pdf, {
    startY: 45,
    head: [["Day", "Temp", "pH", "Turbidity", "WQI", "Status"]],
    body: tableData,
    theme: "grid",

    styles: {
      halign: "center",
      fontSize: 9,
      cellPadding: 2,
    },

    headStyles: {
      fillColor: [14, 165, 233],
      textColor: 255,
      fontStyle: "bold",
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

    margin: { top: 45 },
  });

  /* ================= SUMMARY ================= */
  let y = pdf.lastAutoTable.finalY + 8;

  if (y > pageHeight - 40) {
    pdf.addPage();
    y = 20;
  }

  const avgTemp = avg(temp);
  const avgTurb = avg(turbidity);
  const avgPh = avg(ph);

  const avgWQI = calculateWQI(avgTemp, avgPh, avgTurb);
  const overallStatus = getStatus(avgWQI);

  pdf.setFontSize(12);
  pdf.setTextColor(14, 165, 233);
  pdf.text("Summary", 14, y);

  y += 6;
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);

  pdf.text(`Avg Temperature: ${avgTemp} °C`, 14, y);
  y += 5;
  pdf.text(`Avg Turbidity: ${avgTurb} NTU`, 14, y);
  y += 5;
  pdf.text(`Avg pH: ${avgPh}`, 14, y);
  y += 5;
  pdf.text(`Overall WQI: ${avgWQI} (${overallStatus})`, 14, y);

  y += 10;

  /* ================= GRAPH ================= */
  const canvas = await html2canvas(exportRef.current, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const img = canvas.toDataURL("image/png");

  const imgWidth = 180;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  if (y + imgHeight > pageHeight - 10) {
    pdf.addPage();
    y = 20;
  }

  pdf.setFontSize(12);
  pdf.text("Graphical Analysis", 14, y);

  y += 5;

  pdf.addImage(img, "PNG", 10, y, imgWidth, imgHeight);

  /* ================= FOOTER ================= */
  const pageCount = pdf.internal.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(150);
    pdf.text(`AquaMonitor • Page ${i} of ${pageCount}`, 105, pageHeight - 5, {
      align: "center",
    });
  }

  /* ================= SAVE ================= */
  pdf.save(`AquaMonitor_Report_${range}D.pdf`);
};
