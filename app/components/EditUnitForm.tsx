"use client";

import { useActionState, useEffect } from "react";
import { editUnitAction } from "@/app/actions";
import { SubmitButton } from "@/app/components/SubmitButton";
import { ActionState, Unit } from "@/app/types";

export default function EditUnitForm({
  unit,
  onSuccess,
}: {
  unit: Unit;
  onSuccess?: () => void;
}) {
  const initialState: ActionState = {
    status: "idle",
    message: "",
    fieldValues: {
      unitId: unit.id,
      societyId: unit.societyId,
      number: unit.number,
      floor: unit.floor.toString(),
      type: unit.type,
      ownerName: unit.ownerName || "",
      ownerContact: unit.ownerContact || "",
      maintenanceAmount: unit.maintenanceAmount
        ? unit.maintenanceAmount.toString()
        : "",
    },
  };

  const [state, formAction] = useActionState(editUnitAction, initialState);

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
        <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium animate-in fade-in">
          {state.message}
        </div>
      )}

      {state.status === "error" && state.message && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm font-medium animate-in fade-in">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="unitId" value={unit.id} />
        <input type="hidden" name="societyId" value={unit.societyId} />

        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
            Unit Number
          </label>
          <input
            type="text"
            name="number"
            defaultValue={state.fieldValues?.number}
            placeholder="e.g. A-101"
            className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-400 text-sm"
          />
          {state.errors?.number && (
            <p className="text-xs text-red-500 mt-1">
              {state.errors.number[0]}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
              Floor
            </label>
            <input
              type="number"
              name="floor"
              defaultValue={state.fieldValues?.floor}
              placeholder="e.g. 1"
              className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-400 text-sm"
            />
            {state.errors?.floor && (
              <p className="text-xs text-red-500 mt-1">
                {state.errors.floor[0]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
              Type
            </label>
            <select
              name="type"
              defaultValue={state.fieldValues?.type}
              className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm appearance-none"
            >
              <option value="">Select...</option>
              <option value="1BHK">1 BHK</option>
              <option value="2BHK">2 BHK</option>
              <option value="3BHK">3 BHK</option>
              <option value="Penthouse">Penthouse</option>
            </select>
            {state.errors?.type && (
              <p className="text-xs text-red-500 mt-1">
                {state.errors.type[0]}
              </p>
            )}
          </div>
        </div>

        {/* Owner Info Section */}
        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <p className="text-xs font-semibold text-zinc-400 mb-3 uppercase">
            Owner Details
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
                Owner Name
              </label>
              <input
                type="text"
                name="ownerName"
                defaultValue={state.fieldValues?.ownerName}
                placeholder="e.g. John Doe"
                className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-400 text-sm"
              />
              {state.errors?.ownerName && (
                <p className="text-xs text-red-500 mt-1">
                  {state.errors.ownerName[0]}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
                Contact
              </label>
              <input
                type="text"
                name="ownerContact"
                defaultValue={state.fieldValues?.ownerContact}
                placeholder="e.g. +1 234 567 890"
                className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-400 text-sm"
              />
              {state.errors?.ownerContact && (
                <p className="text-xs text-red-500 mt-1">
                  {state.errors.ownerContact[0]}
                </p>
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-zinc-500 mb-1">
            Maintenance Amount (₹)
          </label>
          <input
            type="number"
            name="maintenanceAmount"
            min="0"
            defaultValue={state.fieldValues?.maintenanceAmount}
            placeholder="e.g. 1500"
            className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-400 text-sm"
          />
          {state.errors?.maintenanceAmount && (
            <p className="text-xs text-red-500 mt-1">
              {state.errors.maintenanceAmount[0]}
            </p>
          )}
        </div>

        <div className="pt-2">
          <SubmitButton label="Update Unit" />
        </div>
      </form>
    </div>
  );
}
