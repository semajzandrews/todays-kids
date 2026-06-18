"use client";

import Reveal from "./Reveal";
import { IMG } from "../lib/images";

const TIERS = [
  { folio: "i", label: "Little Ones", range: "Newborn – 24 months", note: "Bodysuits, sleepers, first shoes and the soft layers babies live in.", img: IMG.greenDress },
  { folio: "ii", label: "Toddler", range: "2T – 5T", note: "Easy pull-on play clothes built for the years of motion.", img: IMG.hoodie },
  { folio: "iii", label: "Big Kids", range: "Sizes 6 – 14", note: "Real wardrobes for school, sport and the grown-up occasions.", img: IMG.suit },
];

export default function Sizes() {
  return (
    <section id="sizes" className="paper-grain relative" style={{ background: "var(--paper-3)" }}>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col gap-4">
          <div className="flex items-end justify-between gap-6">
            <h2
              className="text-[2rem] leading-none sm:text-[2.7rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
            >
              Every Size, In Stock
            </h2>
            <span className="folio hidden text-[0.78rem] sm:block">Fit guide</span>
          </div>
          <Reveal draw className="rule-gold" />
          <p className="max-w-[540px] text-[0.96rem] leading-[1.7] text-[var(--ink-2)]">
            We carry newborn through size 14 on the floor, so you can hold it up,
            check the fit and walk out with it the same day. Three chapters of
            growing up.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal key={t.label} delay={i * 90} className="group flex flex-col">
              <figure className="plate">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.img.src}
                    alt={t.img.alt}
                    loading="lazy"
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </figure>
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="folio text-[0.8rem] uppercase">{t.folio}</span>
                <h3
                  className="text-[1.4rem] leading-tight text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                >
                  {t.label}
                </h3>
              </div>
              <div className="mt-1 text-[0.8rem] font-semibold uppercase tracking-wider text-[var(--gold-2)]">
                {t.range}
              </div>
              <p className="mt-2 text-[0.92rem] leading-[1.65] text-[var(--ink-2)]">{t.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
