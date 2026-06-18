"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { STORE, openState } from "../lib/store";

const LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#story", label: "The Store" },
  { href: "#sizes", label: "Sizes" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    setState(openState());
    const onScroll = () => setSolid(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid ? "nav-solid" : ""
        }`}
      >
        <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Today's Kids home">
            <Logo className="text-[var(--ink)]" />
            <span className="flex flex-col leading-none">
              <span
                className="text-[1.12rem] sm:text-[1.22rem]"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
              >
                Today&rsquo;s Kids
              </span>
              <span className="eyebrow mt-0.5 text-[0.56rem] sm:text-[0.6rem]">
                Orange, New Jersey
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.82rem] font-medium tracking-wide text-[var(--ink-2)] transition-colors hover:text-[var(--gold-2)]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {l.label}
              </a>
            ))}
            {state && (
              <span className="flex items-center gap-1.5 text-[0.72rem] text-[var(--ink-3)]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: state.open ? "var(--sage)" : "var(--blush)" }}
                />
                {state.label}
              </span>
            )}
            <a href={STORE.phoneHref} className="btn-gold !px-4 !py-2.5">
              <Phone size={14} /> Call
            </a>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center text-[var(--ink)] md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* mobile sheet */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-[rgba(41,34,27,0.45)]"
          onClick={() => setOpen(false)}
        />
        <div
          className="paper-grain absolute inset-x-0 top-0 flex flex-col gap-1 px-6 pb-8 pt-24"
          style={{ background: "var(--paper)", borderBottom: "1px solid var(--line)" }}
        >
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="relative z-10 flex items-baseline gap-3 border-b border-[var(--line)] py-3"
            >
              <span className="folio text-[0.7rem]">0{i + 1}</span>
              <span
                className="text-[1.5rem] text-[var(--ink)]"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                {l.label}
              </span>
            </a>
          ))}
          <a href={STORE.phoneHref} className="btn-gold relative z-10 mt-5 justify-center">
            <Phone size={15} /> {STORE.phone}
          </a>
        </div>
      </div>
    </>
  );
}
