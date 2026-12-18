"use client";

// Opens the browser's print dialog, where "Save as PDF" gives a copy of the resume.
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rule px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink print:hidden"
    >
      Print or save as PDF
    </button>
  );
}
