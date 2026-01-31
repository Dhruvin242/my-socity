"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Society, Unit, Expense } from "@/app/types";

export const generateExpenseReceipt = (
  society: Society,
  expense: Expense,
  units: Unit[],
) => {
  const doc = new jsPDF();

  // Calculate share per unit
  const sharePerUnit = units.length > 0 ? expense.amount / units.length : 0;

  // Header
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
  doc.setTextColor(200, 50, 50); // Red color for expense
  doc.text("EXPENSE VOUCHER", 105, 45, { align: "center" });

  // Expense Details
  const startY = 60;
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);

  doc.setFont("helvetica", "bold");
  doc.text("Title:", 20, startY);
  doc.setFont("helvetica", "normal");
  doc.text(expense.title, 50, startY);

  doc.setFont("helvetica", "bold");
  doc.text("Date:", 120, startY);
  doc.setFont("helvetica", "normal");
  doc.text(new Date(expense.date).toLocaleDateString(), 150, startY);

  doc.setFont("helvetica", "bold");
  doc.text("Category:", 20, startY + 10);
  doc.setFont("helvetica", "normal");
  doc.text(expense.category, 50, startY + 10);

  doc.setFont("helvetica", "bold");
  doc.text("Amount:", 120, startY + 10);
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`Rs. ${expense.amount.toLocaleString()}`, 150, startY + 10);

  // Description
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  doc.setFont("helvetica", "bold");
  doc.text("Description:", 20, startY + 25);
  doc.setFont("helvetica", "normal");

  // Handle multi-line description
  const splitDescription = doc.splitTextToSize(
    expense.description || "N/A",
    160,
  );
  doc.text(splitDescription, 20, startY + 32);

  const descHeight = splitDescription.length * 5;
  const distributionY = startY + 45 + descHeight;

  // Distribution Info
  doc.setDrawColor(200, 200, 200);
  doc.line(20, distributionY, 190, distributionY);

  doc.setFontSize(12);
  doc.setTextColor(0, 50, 150);
  doc.text("Unit Share Distribution", 20, distributionY + 10);

  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  doc.text(`Total Units: ${units.length}`, 20, distributionY + 18);
  doc.text(
    `Share Per Unit: Rs. ${sharePerUnit.toFixed(2)}`,
    120,
    distributionY + 18,
  );

  // Table of Units
  const tableData = units.map((unit) => [
    unit.number,
    unit.type,
    unit.ownerName || "-",
    `Rs. ${sharePerUnit.toFixed(2)}`,
  ]);

  autoTable(doc, {
    startY: distributionY + 25,
    head: [["Unit No", "Type", "Owner", "Share Amount"]],
    body: tableData,
    theme: "striped",
    headStyles: { fillColor: [100, 100, 100] },
    styles: { fontSize: 9 },
  });

  doc.save(`Expense_${expense.title}_${expense.date}.pdf`);
};
