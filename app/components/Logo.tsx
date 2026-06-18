/* Custom hand-built logomark for Today's Kids:
   a little folded clothing tag with a string hole and a star tick.
   Not a library icon. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      {/* tag body */}
      <path
        d="M6 12.4 13.2 5.2a3 3 0 0 1 2.1-.9H25a2 2 0 0 1 2 2v9.7a3 3 0 0 1-.9 2.1L18.9 25a2.2 2.2 0 0 1-3.1 0L6 15.3a2.05 2.05 0 0 1 0-2.9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* string hole */}
      <circle cx="21.4" cy="10.5" r="1.7" stroke="currentColor" strokeWidth="1.5" />
      {/* star tick (the catalog registration mark) */}
      <path
        d="M12.6 14.4v3.6M10.8 16.2h3.6"
        stroke="var(--gold-2)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
