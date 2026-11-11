const brasas = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  izquierda: (i * 37) % 100,
  retraso: (i * 1.7) % 12,
  duracion: 9 + (i % 5) * 2,
  tamano: 2 + (i % 3),
}));

const cuervos = [
  { id: 1, arriba: 12, tamano: 34, duracion: 38, retraso: 0 },
  { id: 2, arriba: 20, tamano: 26, duracion: 46, retraso: 12 },
  { id: 3, arriba: 8, tamano: 20, duracion: 54, retraso: 24 },
];

const eslabones = [0, 1, 2, 3, 4, 5, 6, 7];

function Decoracion({ tension }) {
  return (
    <div aria-hidden="true">
      <div className="haz" />

      <svg className="sangre" viewBox="0 0 240 240" fill="currentColor">
        <circle cx="190" cy="170" r="46" />
        <circle cx="140" cy="140" r="18" />
        <circle cx="215" cy="110" r="12" />
        <circle cx="120" cy="190" r="9" />
        <circle cx="170" cy="95" r="6" />
        <circle cx="80" cy="165" r="5" />
        <path d="M190 170 L197 238 L183 238 Z" />
      </svg>

      <svg className="generador" viewBox="0 0 140 90" fill="currentColor">
        <rect x="10" y="40" width="90" height="42" rx="3" />
        <rect x="20" y="28" width="30" height="14" />
        <rect x="60" y="20" width="12" height="22" />
        <circle cx="115" cy="62" r="14" />
        <rect x="0" y="82" width="140" height="8" />
        <circle className="lampara" cx="35" cy="35" r="3" />
      </svg>

      <svg
        className="gancho"
        viewBox="0 0 60 220"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        {eslabones.map((i) => (
          <ellipse key={i} cx="30" cy={10 + i * 14} rx={i % 2 === 0 ? 5 : 2} ry="8" />
        ))}
        <path d="M30 118 V160 C30 200 62 200 62 168 C62 148 44 146 44 160" />
      </svg>

      {cuervos.map((cuervo) => (
        <svg
          key={cuervo.id}
          className="cuervo"
          viewBox="0 0 40 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            top: `${cuervo.arriba}vh`,
            width: cuervo.tamano,
            animationDuration: `${cuervo.duracion}s`,
            animationDelay: `${cuervo.retraso}s`,
          }}
        >
          <path d="M1 12 Q10 0 20 10 Q30 0 39 12" />
        </svg>
      ))}

      {brasas.map((brasa) => (
        <span
          key={brasa.id}
          className="brasa"
          style={{
            left: `${brasa.izquierda}%`,
            width: brasa.tamano,
            height: brasa.tamano,
            animationDuration: `${brasa.duracion}s`,
            animationDelay: `${brasa.retraso}s`,
          }}
        />
      ))}

      <div className="latido" style={{ "--tension": tension }} />
    </div>
  );
}

export default Decoracion;