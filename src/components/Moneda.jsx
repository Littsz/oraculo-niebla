function Moneda({ tamano = 44 }) {
  return (
    <svg className="moneda" width={tamano} height={tamano} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#8a5a00" />
      <circle cx="32" cy="32" r="27" fill="#d9a441" />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="#8a5a00"
        strokeWidth="2"
        strokeDasharray="2 4"
      />
      <path d="M36 16 A16 16 0 1 0 36 48 A21 21 0 0 1 36 16 Z" fill="#8a5a00" />
      <circle cx="44" cy="24" r="2.5" fill="#8a5a00" />
      <circle cx="48" cy="34" r="1.5" fill="#8a5a00" />
    </svg>
  );
}

export default Moneda;