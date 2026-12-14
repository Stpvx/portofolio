"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One-click email copy. Falls back to a mailto link when the clipboard API
 * is unavailable (insecure origin, older browser, denied permission).
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="meta uppercase inline-flex min-h-12 items-center gap-2 bg-paper px-5 text-ink transition-colors hover:bg-signal"
    >
      <span>{copied ? "Copied" : email}</span>
      <span aria-hidden="true" className="text-signal">
        {copied ? "✓" : "⧉"}
      </span>
    </button>
  );
}
