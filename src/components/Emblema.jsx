const dientes = [0, 45, 90, 135, 180, 225, 270, 315];

const emblemas = {
  trapper: (
    <>
      <path d="M10 40 Q32 6 54 40" />
      <path d="M10 40 L17 31 L24 40 L32 31 L40 40 L47 31 L54 40" />
      <path d="M10 40 Q32 58 54 40" />
    </>
  ),
  wraith: (
    <path d="M20 52 C6 38 12 18 32 14 C52 10 58 30 44 36 C35 40 28 32 35 27" />
  ),
  nurse: (
    <>
      <circle cx="32" cy="32" r="8" />
      <circle cx="32" cy="32" r="17" strokeDasharray="22 8" />
      <circle cx="32" cy="32" r="26" strokeDasharray="10 12" />
    </>
  ),
  ghostface: (
    <>
      <path d="M5 32 Q32 8 59 32 Q32 56 5 32 Z" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </>
  ),
  dwight: (
    <>
      <circle cx="32" cy="32" r="13" />
      <circle cx="32" cy="32" r="4" />
      {dientes.map((grados) => (
        <path key={grados} d="M32 6 V15" transform={`rotate(${grados} 32 32)`} />
      ))}
    </>
  ),
  claudette: (
    <>
      <path d="M32 6 C52 18 52 44 32 58 C12 44 12 18 32 6 Z" />
      <path d="M32 16 V58" />
      <path d="M32 30 L42 22 M32 40 L22 32" />
    </>
  ),
  laurie: (
    <path d="M32 5 C40 20 51 28 47 43 C45 53 37 59 32 59 C24 59 15 53 17 41 C19 33 26 30 28 22 C30 16 30 11 32 5 Z" />
  ),
  ace: (
    <>
      <rect x="10" y="10" width="44" height="44" rx="9" />
      <circle cx="22" cy="22" r="3" fill="currentColor" />
      <circle cx="42" cy="22" r="3" fill="currentColor" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
      <circle cx="22" cy="42" r="3" fill="currentColor" />
      <circle cx="42" cy="42" r="3" fill="currentColor" />
    </>
  ),
};

function Emblema({ id }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {emblemas[id]}
    </svg>
  );
}

export default Emblema;