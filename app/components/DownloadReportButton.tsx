"use client";

import { Society, UnitMaintenanceStatus } from "@/app/types";
import { generateSocietyReport } from "@/app/utils/pdfGenerator";

interface Props {
  society: Society;
  units: UnitMaintenanceStatus[];
  month: number;
  year: number;
  totalCollectedFunds: number;
}

export default function DownloadReportButton({
  society,
  units,
  month,
  year,
  totalCollectedFunds,
}: Props) {
  return (
    <button
      onClick={() =>
        generateSocietyReport(society, units, month, year, totalCollectedFunds)
      }
      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 rounded-lg text-sm font-medium transition-colors shadow-sm"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      Download Report
    </button>
  );
}
