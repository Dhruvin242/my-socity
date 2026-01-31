"use client";

import { Expense, Society, Unit } from "@/app/types";
import { generateExpenseReceipt } from "@/app/utils/expensePdfGenerator";

interface Props {
  society: Society;
  expense: Expense;
  units: Unit[];
}

export default function DownloadExpenseButton({
  society,
  expense,
  units,
}: Props) {
  return (
    <button
      onClick={() => generateExpenseReceipt(society, expense, units)}
      className="p-1.5 text-zinc-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
      title="Download Expense Voucher"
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
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
    </button>
  );
}
