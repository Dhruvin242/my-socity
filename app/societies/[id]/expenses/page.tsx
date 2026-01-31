import Link from "next/link";
import {
  getExpenses,
  getSocietyById,
  getUnits,
} from "@/app/services/societyService";
import { notFound } from "next/navigation";
import AddExpenseDialog from "@/app/components/AddExpenseDialog";
import DownloadExpenseButton from "@/app/components/DownloadExpenseButton";
import EditExpenseDialog from "@/app/components/EditExpenseDialog";
import DeleteExpenseButton from "@/app/components/DeleteExpenseButton";

export const dynamic = "force-dynamic";

export default async function ExpensesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const society = await getSocietyById(id);
  const expenses = await getExpenses(id);
  const units = await getUnits(id);

  if (!society) notFound();

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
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
            <p className="text-xs text-zinc-500">Expenses Manager</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-red-500 to-rose-600 text-white p-6 rounded-2xl shadow-lg mb-8">
          <p className="text-white/80 text-sm font-medium uppercase tracking-wider">
            Total Expenses
          </p>
          <p className="text-4xl font-bold mt-1">
            ₹{totalExpenses.toLocaleString()}
          </p>
        </div>

        {/* List Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
              Expense History
            </h2>
            <AddExpenseDialog societyId={id} />
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              {expenses.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 italic">
                  No expenses recorded yet.
                </div>
              ) : (
                <table className="w-full text-sm text-left">
                  <thead className="bg-zinc-50 dark:bg-zinc-950 text-zinc-500 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {expenses.map((expense) => (
                      <tr
                        key={expense.id}
                        className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-zinc-500">
                          {new Date(expense.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 font-medium text-zinc-900 dark:text-white">
                          {expense.title}
                          {expense.description && (
                            <p className="text-xs font-normal text-zinc-500 mt-0.5 truncate max-w-[150px]">
                              {expense.description}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                            {expense.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-red-600 dark:text-red-400">
                          - ₹{expense.amount}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <DownloadExpenseButton
                              society={society}
                              expense={expense}
                              units={units}
                            />
                            <EditExpenseDialog expense={expense} />
                            <DeleteExpenseButton
                              societyId={id}
                              expenseId={expense.id}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
