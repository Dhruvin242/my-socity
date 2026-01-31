"use client";

import { useActionState, useEffect } from "react";
import { addSociety } from "@/app/actions";
import { SubmitButton } from "./SubmitButton";
import { ActionState } from "@/app/types";

const initialState: ActionState = {
  status: "idle",
  message: "",
  fieldValues: { name: "", address: "", description: "" },
};

export default function CreateSocietyForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [state, formAction] = useActionState(addSociety, initialState);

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
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium border border-green-200 dark:border-green-800 animate-in fade-in-50 slide-in-from-top-1">
          {state.message}
        </div>
      )}

      {state.status === "error" && state.message && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm font-medium border border-red-200 dark:border-red-800 animate-in fade-in-50 slide-in-from-top-1">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
          >
            Society Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            defaultValue={state.fieldValues?.name}
            placeholder="e.g. Grand Oak Residency"
            className={`w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-black border ${state.errors?.name ? "border-red-500 focus:ring-red-500" : "border-zinc-300 dark:border-zinc-700 focus:ring-blue-500"} focus:ring-2 focus:border-transparent outline-none transition-all placeholder:text-zinc-400`}
            required
          />
          {state.errors?.name && (
            <p className="mt-1 text-sm text-red-500">{state.errors.name[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="address"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
          >
            Address <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="address"
            name="address"
            defaultValue={state.fieldValues?.address}
            placeholder="e.g. 12 Street, Downtown"
            className={`w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-black border ${state.errors?.address ? "border-red-500 focus:ring-red-500" : "border-zinc-300 dark:border-zinc-700 focus:ring-blue-500"} focus:ring-2 focus:border-transparent outline-none transition-all placeholder:text-zinc-400`}
            required
          />
          {state.errors?.address && (
            <p className="mt-1 text-sm text-red-500">
              {state.errors.address[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            defaultValue={state.fieldValues?.description}
            placeholder="Brief description of the society..."
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-zinc-400 resize-none"
          />
        </div>

        <SubmitButton />
      </form>
    </div>
  );
}
