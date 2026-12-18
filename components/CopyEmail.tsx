"use client";

import { useState } from "react";

// Copies the email address to the clipboard. Clipboard access can be refused
// (older browsers, some embedded views), so failure shows a friendly fallback.
export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied to clipboard");
    } catch {
      setMessage("Couldn't copy: select the address and copy it by hand");
    }
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <span className="inline-flex items-center gap-4">
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-rule px-5 py-2 text-sm font-medium transition-colors duration-200 hover:border-ink"
      >
        Copy email
      </button>
      <span role="status" className="label">
        {message}
      </span>
    </span>
  );
}
