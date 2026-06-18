"use client";

import { Phone } from "lucide-react";
import { STORE } from "../lib/store";

/* Persistent tap-to-call money button.
   On phones it collapses to a ~46px icon circle so it never overflows 375px;
   from sm up it expands to the full number. */
export default function CallPill() {
  return (
    <a
      href={STORE.phoneHref}
      aria-label={`Call Today's Kids at ${STORE.phone}`}
      className="fixed bottom-4 right-4 z-50 flex items-center justify-center gap-2 rounded-full shadow-[0_10px_30px_-10px_rgba(41,34,27,0.7)] transition-transform active:scale-95 sm:bottom-6 sm:right-6"
      style={{
        background: "var(--ink)",
        color: "var(--paper-2)",
        height: "46px",
        border: "1px solid var(--gold-2)",
      }}
    >
      <span className="flex h-[46px] w-[46px] items-center justify-center sm:w-auto sm:pl-4">
        <Phone size={18} />
      </span>
      <span
        className="hidden pr-4 text-[0.82rem] font-semibold tracking-wide sm:inline"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {STORE.phone}
      </span>
    </a>
  );
}
