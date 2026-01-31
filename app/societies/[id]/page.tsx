import { notFound } from "next/navigation";
import Link from "next/link";
import { getSocietyById, getUnits } from "@/app/services/societyService";
import AddUnitDialog from "@/app/components/AddUnitDialog";
import EditUnitDialog from "@/app/components/EditUnitDialog";

// Force dynamic since we use mock data in memory
export const dynamic = "force-dynamic";

export default async function SocietyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const society = await getSocietyById(id);
  const units = await getUnits(id);

  if (!society) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 pb-20">
      {/* Breadcrumb / Header */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-4 inline-block"
          >
            &larr; Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {society.name}
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 mt-2 flex items-center gap-2">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {society.address}
              </p>
            </div>
            {/* Desktop Actions */}
            <div className="hidden md:flex gap-3 items-center">
              <Link
                href={`/societies/${society.id}/maintenance`}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-lg text-sm font-semibold transition-colors shadow-lg hover:shadow-xl flex items-center gap-2"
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Track Maintenance
              </Link>
              <Link
                href={`/societies/${society.id}/expenses`}
                className="px-4 py-2 bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-semibold transition-colors shadow-sm hover:shadow flex items-center gap-2"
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
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Manage Expenses
              </Link>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden gap-3 items-center mt-4">
            <Link
              href={`/societies/${society.id}/maintenance`}
              className="flex-1 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-lg text-sm font-semibold transition-colors shadow-lg text-center"
            >
              Maintenance
            </Link>
            <Link
              href={`/societies/${society.id}/expenses`}
              className="flex-1 px-4 py-2 bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-semibold transition-colors shadow-sm text-center"
            >
              Expenses
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Main Content: Units List */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold flex items-center justify-between">
              Unit Directory
              <span className="ml-3 px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs rounded-full border border-zinc-200 dark:border-zinc-700">
                {units.length} Units
              </span>
            </h2>
            <AddUnitDialog societyId={society.id} />
          </div>

          {units.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {units.map((unit) => (
                <div
                  key={unit.id}
                  className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
                        {unit.number}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border border-zinc-200 dark:border-zinc-700">
                        {unit.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <EditUnitDialog unit={unit} />
                      <span
                        className={`inline-flex h-2.5 w-2.5 rounded-full ${unit.status === "occupied" ? "bg-red-500" : "bg-green-500"}`}
                      ></span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">
                      Floor {unit.floor}
                    </div>
                    {unit.ownerName && (
                      <div className="pt-3 mt-3 border-t border-zinc-100 dark:border-zinc-800">
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1">
                          Owner
                        </p>
                        <p className="text-sm font-medium text-zinc-900 dark:text-white">
                          {unit.ownerName}
                        </p>
                        <p className="text-sm text-zinc-500">
                          {unit.ownerContact}
                        </p>
                      </div>
                    )}
                    {unit.maintenanceAmount && (
                      <div className="pt-2 mt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
                        <span className="text-xs font-semibold text-zinc-400 uppercase">
                          Maintenance
                        </span>
                        <span className="text-sm font-bold text-green-600 dark:text-green-400">
                          ₹{unit.maintenanceAmount}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-zinc-100/50 dark:bg-zinc-900/30 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-800">
              <p className="text-zinc-500 font-medium">
                No units registered yet.
              </p>
              <p className="text-sm text-zinc-400 mt-1">
                Use the button above to add units to this society.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
