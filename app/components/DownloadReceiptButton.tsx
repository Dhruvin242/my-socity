"use client";

import { Society, UnitMaintenanceStatus } from "@/app/types";
import { generateUnitReceipt } from "@/app/utils/pdfGenerator";

interface Props {
  society: Society;
  unit: UnitMaintenanceStatus;
  month: number;
  year: number;
}

export default function DownloadReceiptButton({
  society,
  unit,
  month,
  year,
}: Props) {
  return (
    <button
      onClick={() => generateUnitReceipt(society, unit, month, year)}
      className="p-1.5 text-zinc-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
      title="Download Receipt"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    </button>
  );
}
