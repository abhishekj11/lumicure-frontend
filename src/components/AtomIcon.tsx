export default function AtomIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Orbit 1 — horizontal ellipse */}
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke="currentColor" strokeWidth="5" />
      {/* Orbit 2 — tilted 60° */}
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke="currentColor" strokeWidth="5" transform="rotate(60 50 50)" />
      {/* Orbit 3 — tilted 120° */}
      <ellipse cx="50" cy="50" rx="46" ry="18" stroke="currentColor" strokeWidth="5" transform="rotate(120 50 50)" />
      {/* Nucleus */}
      <circle cx="50" cy="50" r="9" fill="currentColor" />
    </svg>
  );
}
