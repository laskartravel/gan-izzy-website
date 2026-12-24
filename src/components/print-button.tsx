"use client";

/** Opens the browser's print window for this page. */
export function PrintButton({ label = "Print this schedule" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-navy px-6 py-3.5 text-lg shadow-md">
      {label}
    </button>
  );
}
