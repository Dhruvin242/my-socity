"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/app/components/ui/button";

export function SubmitButton({ label = "Save" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <span className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
          Saving...
        </>
      ) : (
        label
      )}
    </Button>
  );
}
