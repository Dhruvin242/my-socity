"use client";

import { useActionState, useEffect } from "react";
import { editExpenseAction } from "@/app/actions";
import { ActionState } from "@/app/types";
import { Button } from "@/app/components/ui/button";

interface Expense {
  id: string;
  societyId: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  description?: string;
}

export default function EditExpenseForm({
  expense,
  onSuccess,
}: {
  expense: Expense;
  onSuccess?: () => void;
}) {
  const initialState: ActionState = {
    status: "idle",
    message: "",
    fieldValues: {
      expenseId: expense.id,
      societyId: expense.societyId,
      title: expense.title,
      amount: expense.amount.toString(),
      date: expense.date,
      category: expense.category,
      description: expense.description || "",
    },
  };

  const [state, action, isPending] = useActionState(
    editExpenseAction,
    initialState,
  );

  useEffect(() => {
    if (state.status === "success" && onSuccess) {
      const timer = setTimeout(() => {
        onSuccess();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [state.status, onSuccess]);

  return (
    <div className="space-y-4">
      {state.status === "success" && (
        <div className="p-3 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg text-sm">
          {state.message}
        </div>
      )}

      {state.status === "error" && (
        <div className="p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm">
          {state.message}
        </div>
      )}

      <form action={action} className="space-y-4">
        <input type="hidden" name="expenseId" value={expense.id} />
        <input type="hidden" name="societyId" value={expense.societyId} />

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              defaultValue={state.fieldValues?.title}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Lift Repair"
            />
            {state.errors?.title && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.title[0]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
                Amount (₹)
              </label>
              <input
                type="number"
                name="amount"
                step="0.01"
                defaultValue={state.fieldValues?.amount}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
              {state.errors?.amount && (
                <p className="text-red-500 text-xs mt-1">
                  {state.errors.amount[0]}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
                Date
              </label>
              <input
                type="date"
                name="date"
                defaultValue={state.fieldValues?.date}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {state.errors?.date && (
                <p className="text-red-500 text-xs mt-1">
                  {state.errors.date[0]}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
              Category
            </label>
            <select
              name="category"
              defaultValue={state.fieldValues?.category}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Maintenance">Maintenance</option>
              <option value="Utilities">Utilities (Water/Electricity)</option>
              <option value="Staff">Staff Salary</option>
              <option value="Repairs">Repairs</option>
              <option value="Events">Events</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={state.fieldValues?.description}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Details..."
            ></textarea>
          </div>
        </div>

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Updating..." : "Update Expense"}
        </Button>
      </form>
    </div>
  );
}
