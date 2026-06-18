"use client";

import { useEffect, useRef } from "react";
import { Phone, MapPin } from "lucide-react";
import { STORE } from "../lib/store";
import { IMG } from "../lib/images";

export default function Hero() {
  const ruleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const t = setTimeout(() => {
      ruleRefs.current.forEach((r, i) => {
        if (r) setTimeout(() => r.classList.add("is-drawn"), 220 + i * 180);
      });
    }, 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="top"
      className="paper-grain relative overflow-hidden"
      style={{ background: "var(--paper)" }}
    >
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 pb-10 pt-24 sm:px-8 sm:pt-32 lg:pt-36">
        {/* masthead line */}
        <div className="mb-6 flex items-center gap-4">
          <span className="eyebrow whitespace-nowrap">Established on South Main</span>
          <div
            ref={(el) => { ruleRefs.current[0] = el; }}
            className="rule-gold rule-draw"
          />
          <span className="folio hidden whitespace-nowrap text-[0.72rem] sm:inline">Seasonal Lookbook</span>
        </div>

        {/* the spread: headline column + framed hero plate */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="flex flex-col justify-center">
            <h1
              className="text-[2.65rem] leading-[0.98] sm:text-[3.6rem] lg:text-[4.3rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
            >
              Dressed for
              <br />
              <span style={{ fontStyle: "italic", color: "var(--gold-2)" }}>
                every little
              </span>{" "}
              today.
            </h1>

            <div
              ref={(el) => { ruleRefs.current[1] = el; }}
              className="rule-thin rule-draw my-6 max-w-[420px]"
            />

            <p
              className="dropcap max-w-[440px] text-[1.02rem] leading-[1.7] text-[var(--ink-2)]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              On South Main Street in the City of Orange, Today&rsquo;s Kids has
              outfitted the neighborhood&rsquo;s children for school mornings,
              Sunday best and the in-between. Everyday play clothes to occasion
              pieces, sized for the littlest ones up through the big kids.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#collections" className="btn-gold">
                Browse the Collections
              </a>
              <a href={STORE.phoneHref} className="btn-ghost">
                <Phone size={14} /> {STORE.phone}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.82rem] text-[var(--ink-3)]">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="starmark" /> {STORE.addrLine1}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="starmark">&#9733;</span> {STORE.rating.toFixed(1)} ·{" "}
                {STORE.reviews} neighbor reviews
              </span>
              <span>Open 7 days</span>
            </div>
          </div>

          {/* framed hero plate */}
          <figure className="plate self-stretch">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.hero.src} alt={IMG.hero.alt} loading="eager" />
            </div>
            <figcaption className="flex items-center justify-between pt-2.5 text-[0.66rem] text-[var(--ink-3)]">
              <span className="eyebrow">Plate I</span>
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                The Sunday wander
              </span>
            </figcaption>
          </figure>
        </div>

        {/* bottom masthead rule */}
        <div
          ref={(el) => { ruleRefs.current[2] = el; }}
          className="rule-gold rule-draw mt-10"
        />
      </div>
    </section>
  );
}
