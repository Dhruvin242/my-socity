"use client";

import { revertPaymentAction } from "@/app/actions";
import { useState } from "react";

interface RevertButtonProps {
  societyId: string;
  unitId: string;
  month: number;
  year: number;
}

export default function RevertButton({
  societyId,
  unitId,
  month,
  year,
}: RevertButtonProps) {
  const [isPending, setIsPending] = useState(false);

  const handleRevert = async () => {
    if (
      !confirm(
        "Are you sure you want to revert this payment status to Pending?",
      )
    )
      return;

    setIsPending(true);
    await revertPaymentAction(societyId, unitId, month, year);
    setIsPending(false);
  };

  return (
    <button
      onClick={handleRevert}
      disabled={isPending}
      className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
      title="Revert to Pending"
    >
      {isPending ? (
        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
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
            d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
          />
        </svg>
      )}
    </button>
  );
}
