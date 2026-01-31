"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import EditUnitForm from "@/app/components/EditUnitForm";
import { Unit } from "@/app/types";

export default function EditUnitDialog({ unit }: { unit: Unit }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-xs text-zinc-400 hover:text-blue-500 transition-colors flex items-center gap-1 group">
          <svg
            className="w-3 h-3 group-hover:scale-110 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
          Edit
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Unit {unit.number}</DialogTitle>
          <DialogDescription>
            Update unit details and ownership information.
          </DialogDescription>
        </DialogHeader>
        <EditUnitForm unit={unit} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
