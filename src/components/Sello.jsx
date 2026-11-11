function Sello({ tamano = 56 }) {
  return (
    <svg
      className="sello"
      width={tamano}
      height={tamano}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" />
      <circle cx="32" cy="32" r="24" strokeDasharray="3 5" />
      <path d="M38 14 A18 18 0 1 0 38 50 A24 24 0 0 1 38 14 Z" fill="currentColor" stroke="none" />
      <path d="M38 25 Q43 21 48 25 T56 25" />
      <path d="M38 33 Q43 29 48 33 T56 33" />
      <path d="M38 41 Q43 37 48 41 T56 41" />
    </svg>
  );
}

export default Sello;