"use client";

import { useRouter } from "next/navigation";

export default function MaintenanceMonthFilter({
  currentMonth,
  currentYear,
}: {
  currentMonth: number;
  currentYear: number;
}) {
  const router = useRouter();

  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = e.target.value;
    router.push(`?month=${newMonth}&year=${currentYear}`);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = e.target.value;
    router.push(`?month=${currentMonth}&year=${newYear}`);
  };

  return (
    <div className="flex gap-3 mb-6 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm w-fit">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-zinc-500 uppercase">
          Month
        </label>
        <select
          value={currentMonth}
          onChange={handleMonthChange}
          className="bg-zinc-50 dark:bg-zinc-800 border-none rounded-lg py-1.5 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 cursor-pointer text-zinc-900 dark:text-zinc-100"
        >
          {months.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold text-zinc-500 uppercase">
          Year
        </label>
        <select
          value={currentYear}
          onChange={handleYearChange}
          className="bg-zinc-50 dark:bg-zinc-800 border-none rounded-lg py-1.5 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 cursor-pointer text-zinc-900 dark:text-zinc-100"
        >
          {[2024, 2025, 2026].map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
