"use client";

import Reveal from "./Reveal";
import { IMG } from "../lib/images";

type Spread = {
  folio: string;
  title: string;
  body: string;
  tags: string[];
  img: { src: string; alt: string };
  caption: string;
  tint: string;
};

const SPREADS: Spread[] = [
  {
    folio: "01",
    title: "Everyday",
    body: "The clothes that survive the playground and still look good at pickup. Soft tees, sturdy denim, layering pieces and the comfortable basics kids actually want to put on themselves.",
    tags: ["Tees & tops", "Denim", "Leggings", "Everyday dresses"],
    img: IMG.denimField,
    caption: "Out in the field",
    tint: "var(--sage)",
  },
  {
    folio: "02",
    title: "Sunday Best",
    body: "For the days that deserve a little ceremony. Occasion dresses, little suits, bow ties and velvet, kept classic and kept comfortable so the photos look as good as the day felt.",
    tags: ["Occasion dresses", "Suits & blazers", "Bow ties", "Velvet"],
    img: IMG.velvet,
    caption: "The good outfit",
    tint: "var(--blush)",
  },
  {
    folio: "03",
    title: "Through the Seasons",
    body: "Warm coats for January, sun hats for July and everything that bridges the two. Outerwear and seasonal pieces chosen to last more than one winter.",
    tags: ["Outerwear", "Sun hats", "Knits", "Rain & snow"],
    img: IMG.orangeHat,
    caption: "Made for the weather",
    tint: "var(--gold)",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="paper-grain relative" style={{ background: "var(--paper-2)" }}>
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        {/* section masthead */}
        <div className="mb-12 flex flex-col gap-4">
          <div className="flex items-end justify-between gap-6">
            <h2
              className="text-[2rem] leading-none sm:text-[2.7rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
            >
              The Collections
            </h2>
            <span className="folio hidden text-[0.78rem] sm:block">A seasonal index</span>
          </div>
          <Reveal draw className="rule-gold" />
          <p className="max-w-[560px] text-[0.96rem] leading-[1.7] text-[var(--ink-2)]">
            We keep the floor stocked the way a neighbor would, the pieces a child
            reaches for first and the ones a parent reaches for on the occasions
            that matter. Three running chapters, restocked with the calendar.
          </p>
        </div>

        <div className="flex flex-col gap-14 sm:gap-20">
          {SPREADS.map((s, i) => (
            <article
              key={s.folio}
              className={`grid grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-14 ${
                i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
              }`}
            >
              <Reveal as="figure" className="plate">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img.src} alt={s.img.alt} loading="lazy" />
                </div>
                <figcaption className="flex items-center justify-between pt-2.5 text-[0.66rem] text-[var(--ink-3)]">
                  <span className="eyebrow">Plate {romans(i + 2)}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                    {s.caption}
                  </span>
                </figcaption>
              </Reveal>

              <Reveal delay={90} className="col-rule lg:col-rule">
                <div className="mb-3 flex items-baseline gap-3">
                  <span className="folio text-[0.92rem]">{s.folio}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: s.tint }}
                    aria-hidden
                  />
                </div>
                <h3
                  className="text-[1.9rem] leading-tight sm:text-[2.3rem]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}
                >
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[440px] text-[0.98rem] leading-[1.72] text-[var(--ink-2)]">
                  {s.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border px-3 py-1 text-[0.74rem] text-[var(--ink-2)]"
                      style={{ borderColor: "var(--line-2)", fontFamily: "var(--font-body)" }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function romans(n: number) {
  const map: Record<number, string> = { 2: "II", 3: "III", 4: "IV", 5: "V" };
  return map[n] ?? String(n);
}
