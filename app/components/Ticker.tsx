/* A quiet catalog ticker (Magic UI marquee technique, restyled to the brand):
   a running gold rule of categories, like the spine text on a seasonal catalog. */
const ITEMS = [
  "Everyday Play",
  "Sunday Best",
  "Outerwear",
  "Little Ones",
  "Occasion Dresses",
  "Denim",
  "First Shoes",
  "Knits & Layers",
  "School Days",
  "Velvet & Bow Ties",
];

export default function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="tk-marquee relative overflow-hidden border-y py-3.5"
      style={{ background: "var(--ink)", borderColor: "var(--gold-2)" }}
    >
      <div className="tk-track flex w-max items-center gap-0 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span
              className="px-6 text-[0.82rem] uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "var(--paper)" }}
            >
              {t}
            </span>
            <span className="starmark" style={{ color: "var(--gold-3)" }}>&#9733;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
