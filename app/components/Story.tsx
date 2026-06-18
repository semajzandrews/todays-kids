"use client";

import Reveal from "./Reveal";
import { IMG } from "../lib/images";
import { STORE } from "../lib/store";

export default function Story() {
  return (
    <section id="story" className="paper-grain relative" style={{ background: "var(--paper)" }}>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* a small editorial trio of plates */}
          <div className="order-2 grid grid-cols-2 gap-4 self-center lg:order-1">
            <Reveal as="figure" className="plate col-span-1">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.lace.src} alt={IMG.lace.alt} loading="lazy" />
              </div>
            </Reveal>
            <Reveal as="figure" delay={120} className="plate col-span-1 mt-7">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.bowtie.src} alt={IMG.bowtie.alt} loading="lazy" />
              </div>
            </Reveal>
            <Reveal as="figure" delay={200} className="plate col-span-2 -mt-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.siblings.src} alt={IMG.siblings.alt} loading="lazy" />
              </div>
            </Reveal>
          </div>

          {/* the narrative column */}
          <div className="order-1 flex flex-col justify-center lg:order-2">
            <span className="eyebrow">The Store</span>
            <Reveal draw className="rule-gold my-5 max-w-[160px]" />
            <h2
              className="text-[2.1rem] leading-[1.05] sm:text-[2.9rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
            >
              A neighborhood shop that
              <span style={{ fontStyle: "italic", color: "var(--gold-2)" }}> grew up </span>
              with its kids.
            </h2>
            <p className="mt-5 max-w-[480px] text-[1rem] leading-[1.74] text-[var(--ink-2)]">
              Today&rsquo;s Kids is a small, well-kept children&rsquo;s store on
              South Main Street. We are the kind of place where a grandparent can
              walk in for a christening outfit and a parent can grab the next size
              up in the same trip, and someone behind the counter actually helps
              with both.
            </p>
            <p className="mt-4 max-w-[480px] text-[1rem] leading-[1.74] text-[var(--ink-2)]">
              No appointment, no membership. Just an honest selection of clothes
              kids grow into and out of, picked by people who do this every day.
            </p>

            {/* quiet stat row */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: "var(--line)" }}>
              {[
                { k: STORE.rating.toFixed(1), v: `${STORE.reviews} reviews` },
                { k: "7", v: "days a week" },
                { k: "0–14", v: "sizes carried" },
              ].map((s) => (
                <div key={s.v}>
                  <div
                    className="text-[1.8rem] leading-none text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                  >
                    {s.k}
                  </div>
                  <div className="mt-1 text-[0.72rem] uppercase tracking-wider text-[var(--ink-3)]">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
