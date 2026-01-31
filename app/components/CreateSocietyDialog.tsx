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
import CreateSocietyForm from "@/app/components/CreateSocietyForm";

export default function CreateSocietyDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full md:w-auto text-base px-8 py-6">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 mr-2 text-sm">
            +
          </span>
          Create New Society
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Society</DialogTitle>
          <DialogDescription>
            Enter the details to register a new residential society.
          </DialogDescription>
        </DialogHeader>
        <CreateSocietyForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
