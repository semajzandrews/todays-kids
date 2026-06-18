"use client";

import { useEffect, useState } from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import Reveal from "./Reveal";
import { STORE, HOURS, openState } from "../lib/store";

export default function Visit() {
  const [state, setState] = useState<{ open: boolean; label: string; detail: string } | null>(null);
  const today = new Date().getDay();

  useEffect(() => setState(openState()), []);

  return (
    <section id="visit" className="paper-grain relative" style={{ background: "var(--paper-2)" }}>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col gap-4">
          <span className="eyebrow">Find Us</span>
          <h2
            className="text-[2rem] leading-none sm:text-[2.9rem]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
          >
            Stop in on South Main
          </h2>
          <Reveal draw className="rule-gold max-w-[280px]" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* details + hours */}
          <div className="flex flex-col">
            <div className="flex flex-col gap-5">
              <a
                href={`https://www.google.com/maps?q=${STORE.mapsQuery}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-[var(--gold-2)]"
              >
                <MapPin size={18} className="mt-0.5 starmark shrink-0" />
                <span className="text-[0.98rem] leading-snug text-[var(--ink-2)]">
                  {STORE.addrLine1}
                  <br />
                  {STORE.addrLine2}
                </span>
              </a>
              <a
                href={STORE.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-[var(--gold-2)]"
              >
                <Phone size={18} className="starmark shrink-0" />
                <span className="text-[0.98rem] text-[var(--ink-2)]">{STORE.phone}</span>
              </a>
            </div>

            {/* status pill */}
            {state && (
              <div
                className="mt-6 flex items-center gap-2.5 self-start rounded-full px-3.5 py-1.5"
                style={{ background: "var(--paper-3)", border: "1px solid var(--line)" }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: state.open ? "var(--sage)" : "var(--blush)" }}
                />
                <span className="text-[0.8rem] font-semibold text-[var(--ink)]">{state.label}</span>
                {state.detail && (
                  <span className="text-[0.8rem] text-[var(--ink-3)]">· {state.detail}</span>
                )}
              </div>
            )}

            {/* hours table */}
            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2 text-[var(--ink-3)]">
                <Clock size={15} />
                <span className="eyebrow !text-[var(--ink-3)]">Store Hours</span>
              </div>
              <ul>
                {HOURS.map((h) => {
                  const isToday = h.day === today;
                  return (
                    <li
                      key={h.day}
                      className="flex items-center justify-between border-b py-2.5 text-[0.92rem]"
                      style={{
                        borderColor: "var(--line)",
                        color: isToday ? "var(--ink)" : "var(--ink-2)",
                        fontWeight: isToday ? 600 : 400,
                      }}
                    >
                      <span className="flex items-center gap-2">
                        {isToday && (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: "var(--gold)" }}
                          />
                        )}
                        {h.label}
                      </span>
                      <span style={{ fontVariantNumeric: "tabular-nums" }}>{h.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <a href={STORE.phoneHref} className="btn-gold mt-7 self-start">
              <Phone size={14} /> Call the store
            </a>
          </div>

          {/* map plate */}
          <Reveal className="plate self-start">
            <div className="map-frame" style={{ height: "clamp(360px, 52vw, 520px)" }}>
              <iframe
                title={`Today's Kids location at ${STORE.address}`}
                src={`https://www.google.com/maps?q=${STORE.mapsQuery}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex items-center justify-between pt-2.5 text-[0.66rem] text-[var(--ink-3)]">
              <span className="eyebrow">The Block</span>
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                South Main &amp; the avenue
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
