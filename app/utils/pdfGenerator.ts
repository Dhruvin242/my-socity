"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { MaintenanceRecord, Society, UnitMaintenanceStatus } from "@/app/types";

export const generateUnitReceipt = (
  society: Society,
  unit: UnitMaintenanceStatus,
  month: number,
  year: number,
) => {
  const doc = new jsPDF();

  // Branding / Header
  doc.setFontSize(22);
  doc.setTextColor(40, 40, 40);
  doc.text(society.name, 105, 20, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(society.address, 105, 28, { align: "center" });

  // Title
  doc.setDrawColor(200, 200, 200);
  doc.line(20, 35, 190, 35);
  doc.setFontSize(16);
  doc.setTextColor(0, 50, 200);
  doc.text("MAINTENANCE RECEIPT", 105, 45, { align: "center" });

  // Receipt Details Box
  doc.setFillColor(248, 248, 248);
  doc.roundedRect(20, 55, 170, 70, 3, 3, "F");

  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);

  const leftX = 30;
  const rightX = 120;
  let currentY = 70;
  const gap = 12;

  // Row 1
  doc.setFont("helvetica", "bold");
  doc.text("Receipt Date:", leftX, currentY);
  doc.setFont("helvetica", "normal");
  doc.text(new Date().toLocaleDateString(), leftX + 40, currentY);

  doc.setFont("helvetica", "bold");
  doc.text("Period:", rightX, currentY);
  doc.setFont("helvetica", "normal");
  doc.text(
    `${new Date(year, month - 1).toLocaleString("default", { month: "long" })} ${year}`,
    rightX + 25,
    currentY,
  );

  currentY += gap;

  // Row 2
  doc.setFont("helvetica", "bold");
  doc.text("Unit No:", leftX, currentY);
  doc.setFont("helvetica", "normal");
  doc.text(unit.number, leftX + 40, currentY);

  doc.setFont("helvetica", "bold");
  doc.text("Type:", rightX, currentY);
  doc.setFont("helvetica", "normal");
  doc.text(unit.type, rightX + 25, currentY);

  currentY += gap;

  // Row 3
  doc.setFont("helvetica", "bold");
  doc.text("Owner Name:", leftX, currentY);
  doc.setFont("helvetica", "normal");
  doc.text(unit.ownerName || "N/A", leftX + 40, currentY);

  currentY += gap;

  // Row 4
  doc.setFont("helvetica", "bold");
  doc.text("Status:", leftX, currentY);
  doc.setTextColor(0, 150, 0);
  doc.text("PAID", leftX + 40, currentY);
  doc.setTextColor(60, 60, 60);

  // Amount Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Amount Paid:", 130, 115);
  doc.setFontSize(18);
  doc.setTextColor(0, 0, 0);
  doc.text(`Rs. ${unit.maintenanceAmount}`, 180, 115, { align: "right" });

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text(
    "This is a computer generated receipt and does not require a physical signature.",
    105,
    280,
    { align: "center" },
  );

  doc.save(`Receipt_${unit.number}_${month}_${year}.pdf`);
};

export const generateSocietyReport = (
  society: Society,
  units: UnitMaintenanceStatus[],
  month: number,
  year: number,
  totalCollectedFunds: number,
) => {
  const doc = new jsPDF();
  const monthName = new Date(year, month - 1).toLocaleString("default", {
    month: "long",
  });

  // Header
  doc.setFontSize(18);
  doc.text(society.name, 14, 20);
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text("Maintenance Report", 14, 26);
  doc.text(`Period: ${monthName} ${year}`, 14, 32);

  // Summary Stats
  const totalExpected = units.reduce((acc, u) => acc + u.maintenanceAmount, 0);
  const totalCollected = units
    .filter((u) => u.paymentStatus === "PAID")
    .reduce((acc, u) => acc + u.maintenanceAmount, 0);
  const pendingCount = units.filter(
    (u) => u.paymentStatus === "PENDING",
  ).length;

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Total Expected: Rs. ${totalExpected}`, 195, 20, { align: "right" });
  doc.text(`Total Collected (This Month): Rs. ${totalCollected}`, 195, 26, {
    align: "right",
  });
  doc.text(`Pending Units: ${pendingCount}`, 195, 32, { align: "right" });

  doc.setTextColor(0, 80, 200);
  doc.setFontSize(11);
  doc.text(`Lifetime Society Collection: Rs. ${totalCollectedFunds}`, 195, 38, {
    align: "right",
  });

  // Table
  const tableData = units.map((unit) => [
    unit.number,
    unit.ownerName || "-",
    `Rs. ${unit.maintenanceAmount}`,
    unit.paymentStatus,
    unit.paidDate ? new Date(unit.paidDate).toLocaleDateString() : "-",
  ]);

  autoTable(doc, {
    startY: 40,
    head: [["Unit", "Owner", "Amount", "Status", "Paid Date"]],
    body: tableData,
    theme: "grid",
    headStyles: { fillColor: [66, 66, 66] },
    alternateRowStyles: { fillColor: [245, 245, 245] },
    styles: { fontSize: 9 },
    columnStyles: {
      0: { fontStyle: "bold" },
      3: { fontStyle: "bold", textColor: [0, 0, 0] },
    },
    didParseCell: (data) => {
      if (data.section === "body" && data.column.index === 3) {
        if (data.cell.raw === "PAID") {
          data.cell.styles.textColor = [0, 128, 0];
        } else {
          data.cell.styles.textColor = [255, 100, 0];
        }
      }
    },
  });

  doc.save(`Report_${society.name}_${month}_${year}.pdf`);
};
