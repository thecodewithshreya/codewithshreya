"use client";

import { Download } from "lucide-react";

// Opens the browser print dialog, where "Save as PDF" downloads the page.
export function PrintButton({ label = "Download PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="button-primary inline-flex items-center gap-2">
      <Download size={16} /> {label}
    </button>
  );
}
