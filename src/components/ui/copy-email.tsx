"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), 5000);
  }

  return (
    <span className="copy-control">
      <button
        type="button"
        className="icon-button"
        onClick={copy}
        aria-label="Copy email address"
      >
        {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="copy-status" role="status">
        {status === "copied"
          ? "Email copied"
          : status === "error"
            ? "Select the address to copy it."
            : ""}
      </span>
    </span>
  );
}
