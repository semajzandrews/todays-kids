/* Verified store facts (Google Places recon, 06-15-2026). 12-hour time only. */
export const STORE = {
  name: "Today's Kids",
  category: "Children's Outfitter",
  address: "258 S Main St, City of Orange, NJ 07050",
  addrLine1: "258 South Main Street",
  addrLine2: "City of Orange, NJ 07050",
  phone: "(973) 678-0910",
  phoneHref: "tel:+19736780910",
  mapsQuery: "258+S+Main+St,+City+of+Orange,+NJ+07050",
  rating: 4.0,
  reviews: 30,
};

/* day index 0=Sun … 6=Sat, open/close in minutes from midnight */
export const HOURS: { day: number; label: string; open: number; close: number; text: string }[] = [
  { day: 1, label: "Monday",    open: 600, close: 1140, text: "10:00 AM – 7:00 PM" },
  { day: 2, label: "Tuesday",   open: 600, close: 1140, text: "10:00 AM – 7:00 PM" },
  { day: 3, label: "Wednesday", open: 600, close: 1140, text: "10:00 AM – 7:00 PM" },
  { day: 4, label: "Thursday",  open: 600, close: 1140, text: "10:00 AM – 7:00 PM" },
  { day: 5, label: "Friday",    open: 600, close: 1170, text: "10:00 AM – 7:30 PM" },
  { day: 6, label: "Saturday",  open: 600, close: 1155, text: "10:00 AM – 7:15 PM" },
  { day: 0, label: "Sunday",    open: 660, close: 1065, text: "11:00 AM – 5:45 PM" },
];

export function openState(now = new Date()) {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const row = HOURS.find((h) => h.day === day);
  if (row && mins >= row.open && mins < row.close) {
    return { open: true, label: "Open now", detail: `Until ${row.text.split("–")[1].trim()}` };
  }
  // find next opening
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const r = HOURS.find((h) => h.day === d);
    if (!r) continue;
    if (i === 0 && mins < r.open) {
      return { open: false, label: "Opening soon", detail: `Today at ${r.text.split("–")[0].trim()}` };
    }
    if (i > 0) {
      return { open: false, label: "Closed now", detail: `${r.label} at ${r.text.split("–")[0].trim()}` };
    }
  }
  return { open: false, label: "Closed now", detail: "" };
}
