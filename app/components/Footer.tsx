"use client";

import { Phone } from "lucide-react";
import Logo from "./Logo";
import { STORE, HOURS } from "../lib/store";

export default function Footer() {
  return (
    <footer className="paper-grain relative" style={{ background: "var(--ink)" }}>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
        {/* top gold rule */}
        <div
          className="mb-10 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold) 20%, var(--gold-3) 50%, var(--gold) 80%, transparent)",
          }}
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="text-[var(--paper)]" />
              <span
                className="text-[1.3rem] text-[var(--paper)]"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                Today&rsquo;s Kids
              </span>
            </div>
            <p
              className="mt-4 max-w-[320px] text-[0.9rem] leading-[1.7]"
              style={{ color: "rgba(248,242,231,0.62)" }}
            >
              A neighborhood children&rsquo;s outfitter on South Main Street in the
              City of Orange. Everyday to Sunday best, dressed for every season.
            </p>
            <a
              href={STORE.phoneHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-semibold tracking-wide transition-transform active:scale-95"
              style={{ background: "var(--gold)", color: "var(--ink)" }}
            >
              <Phone size={14} /> {STORE.phone}
            </a>
          </div>

          {/* visit */}
          <div>
            <span className="eyebrow !text-[var(--gold-3)]">Visit</span>
            <address className="mt-4 not-italic text-[0.9rem] leading-[1.8]" style={{ color: "rgba(248,242,231,0.72)" }}>
              {STORE.addrLine1}
              <br />
              {STORE.addrLine2}
            </address>
            <a
              href={`https://www.google.com/maps?q=${STORE.mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-[0.82rem] underline decoration-[var(--gold)] underline-offset-4 transition-colors hover:text-[var(--gold-3)]"
              style={{ color: "rgba(248,242,231,0.72)" }}
            >
              Get directions
            </a>
          </div>

          {/* hours */}
          <div>
            <span className="eyebrow !text-[var(--gold-3)]">Hours</span>
            <ul className="mt-4 space-y-1.5">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between gap-4 text-[0.82rem]"
                  style={{ color: "rgba(248,242,231,0.66)" }}
                >
                  <span>{h.label.slice(0, 3)}</span>
                  <span style={{ fontVariantNumeric: "tabular-nums" }}>{h.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* baseline + bespoke bysemaj credit */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: "rgba(248,242,231,0.14)" }}
        >
          <p className="text-[0.76rem]" style={{ color: "rgba(248,242,231,0.5)" }}>
            &copy; {new Date().getFullYear()} Today&rsquo;s Kids · City of Orange, New Jersey
          </p>

          {/* the maker's mark — a folio-style press credit unique to this site */}
          <a
            href="https://bysemaj.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2.5 text-[0.74rem] transition-colors"
            style={{ color: "rgba(248,242,231,0.5)" }}
          >
            <span className="folio !text-[var(--gold-3)] text-[0.7rem]">№</span>
            <span className="h-px w-7 transition-all group-hover:w-10" style={{ background: "var(--gold)" }} />
            <span className="tracking-wide group-hover:text-[var(--gold-3)]">
              Set &amp; printed by{" "}
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>bysemaj.com</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
