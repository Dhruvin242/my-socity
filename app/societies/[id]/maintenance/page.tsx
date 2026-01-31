import Link from "next/link";
import {
  getMaintenanceStats,
  getSocietyById,
  getTotalSocietyCollection,
} from "@/app/services/societyService";
import MaintenanceMonthFilter from "@/app/components/MaintenanceMonthFilter";
import MarkPaidButton from "@/app/components/MarkPaidButton";
import DownloadReceiptButton from "@/app/components/DownloadReceiptButton";
import DownloadReportButton from "@/app/components/DownloadReportButton";
import RevertButton from "@/app/components/RevertButton";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function MaintenancePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ month?: string; year?: string }>;
}) {
  const { id } = await params;
  const { month, year } = await searchParams;

  const currentMonth = month ? parseInt(month) : new Date().getMonth() + 1;
  const currentYear = year ? parseInt(year) : new Date().getFullYear();

  const society = await getSocietyById(id);
  // Important: Pass id, not object
  const unitsStatus = await getMaintenanceStats(id, currentMonth, currentYear);
  const totalSocietyFunds = await getTotalSocietyCollection(id);

  if (!society) notFound();

  // Calculations
  const totalExpected = unitsStatus.reduce(
    (acc, unit) => acc + (unit.maintenanceAmount || 0),
    0,
  );
  const totalCollected = unitsStatus
    .filter((u) => u.paymentStatus === "PAID")
    .reduce((acc, unit) => acc + (unit.maintenanceAmount || 0), 0);
  const pendingCount = unitsStatus.filter(
    (u) => u.paymentStatus === "PENDING",
  ).length;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 pb-20">
      {/* Header with Back Link */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href={`/societies/${id}`}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
            >
              <svg
                className="w-5 h-5 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold">{society.name}</h1>
              <p className="text-xs text-zinc-500">Maintenance Tracker</p>
            </div>
          </div>
          <DownloadReportButton
            society={society}
            units={unitsStatus}
            month={currentMonth}
            year={currentYear}
            totalCollectedFunds={totalSocietyFunds}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Controls & Stats */}
        <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
          <MaintenanceMonthFilter
            currentMonth={currentMonth}
            currentYear={currentYear}
          />

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 uppercase font-semibold">
                Total Collection
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-green-600">
                  ₹{totalCollected}
                </span>
                <span className="text-xs text-zinc-400">
                  / ₹{totalExpected}
                </span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1.5 mt-3 rounded-full overflow-hidden">
                <div
                  className="bg-green-500 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${totalExpected > 0 ? (totalCollected / totalExpected) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 uppercase font-semibold">
                Pending Units
              </p>
              <p className="text-2xl font-bold text-orange-500 mt-1">
                {pendingCount}
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                out of {unitsStatus.length} units
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg
                  className="w-16 h-16 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-xs text-zinc-500 uppercase font-semibold relative z-10">
                Total Society Funds
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1 relative z-10">
                ₹{totalSocietyFunds}
              </p>
              <p className="text-xs text-zinc-400 mt-1 relative z-10">
                Lifetime Collection
              </p>
            </div>
          </div>
        </div>

        {/* Table */}

        {/* Mobile View - Cards */}
        <div className="md:hidden space-y-4">
          {unitsStatus.map((unit) => (
            <div
              key={unit.id}
              className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-white">
                    {unit.number}
                  </h3>
                  <span className="text-xs text-zinc-500">{unit.type}</span>
                </div>
                {unit.paymentStatus === "PAID" ? (
                  <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full text-xs font-medium border border-green-200 dark:border-green-900/50">
                    Paid
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded-full text-xs font-medium border border-orange-200 dark:border-orange-900/50">
                    Pending
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-y-2 text-sm mb-4">
                <div>
                  <p className="text-zinc-500 text-xs uppercase font-medium">
                    Owner
                  </p>
                  <p className="text-zinc-800 dark:text-zinc-200 font-medium">
                    {unit.ownerName || "-"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-zinc-500 text-xs uppercase font-medium">
                    Amount
                  </p>
                  <p className="font-mono text-zinc-800 dark:text-zinc-200 font-medium">
                    ₹{unit.maintenanceAmount}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
                {unit.paymentStatus === "PENDING" ? (
                  <MarkPaidButton
                    societyId={id}
                    unitId={unit.id}
                    month={currentMonth}
                    year={currentYear}
                    amount={unit.maintenanceAmount}
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <RevertButton
                      societyId={id}
                      unitId={unit.id}
                      month={currentMonth}
                      year={currentYear}
                    />
                    <DownloadReceiptButton
                      society={society}
                      unit={unit}
                      month={currentMonth}
                      year={currentYear}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
          {unitsStatus.length === 0 && (
            <div className="text-center py-10 text-zinc-500 italic bg-white dark:bg-zinc-900 rounded-xl border border-dashed border-zinc-200">
              No units found.
            </div>
          )}
        </div>

        {/* Desktop View - Table */}
        <div className="hidden md:block bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-zinc-50 dark:bg-zinc-950 text-zinc-500 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-4">Unit</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {unitsStatus.map((unit) => (
                  <tr
                    key={unit.id}
                    className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-zinc-900 dark:text-white">
                      {unit.number}
                      <span className="block text-xs font-normal text-zinc-500">
                        {unit.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">
                          {unit.ownerName || "-"}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {unit.ownerContact || "-"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono font-medium text-zinc-600 dark:text-zinc-400">
                      ₹{unit.maintenanceAmount}
                    </td>
                    <td className="px-6 py-4">
                      {unit.paymentStatus === "PAID" ? (
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2.5 py-1 rounded-full text-xs font-medium border border-green-200 dark:border-green-900/50">
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            Paid
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2.5 py-1 rounded-full text-xs font-medium border border-orange-200 dark:border-orange-900/50">
                          Pending
                        </span>
                      )}
                      {unit.paidDate && (
                        <div className="text-[10px] text-zinc-400 mt-1">
                          {new Date(unit.paidDate).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end items-center gap-2">
                        {unit.paymentStatus === "PENDING" ? (
                          <MarkPaidButton
                            societyId={id}
                            unitId={unit.id}
                            month={currentMonth}
                            year={currentYear}
                            amount={unit.maintenanceAmount}
                          />
                        ) : (
                          <div className="flex items-center gap-1">
                            <RevertButton
                              societyId={id}
                              unitId={unit.id}
                              month={currentMonth}
                              year={currentYear}
                            />
                            <DownloadReceiptButton
                              society={society}
                              unit={unit}
                              month={currentMonth}
                              year={currentYear}
                            />
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {unitsStatus.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-zinc-500 italic"
                    >
                      No units found in this society.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg
                  className="w-16 h-16 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-xs text-zinc-500 uppercase font-semibold relative z-10">
                Total Society Funds
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1 relative z-10">
                ₹{totalSocietyFunds}
              </p>
              <p className="text-xs text-zinc-400 mt-1 relative z-10">
                Lifetime Collection
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
