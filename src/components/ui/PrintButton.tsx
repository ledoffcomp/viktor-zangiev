"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="editorial-btn editorial-btn--solid"
    >
      <Printer size={15} strokeWidth={1.6} />
      <span>{label}</span>
    </button>
  );
}
