const arboles = [
  { x: 40, h: 120 },
  { x: 110, h: 170 },
  { x: 190, h: 110 },
  { x: 300, h: 150 },
  { x: 880, h: 140 },
  { x: 960, h: 180 },
  { x: 1050, h: 120 },
  { x: 1130, h: 160 },
];

function Bosque() {
  return (
    <div className="bosque" aria-hidden="true">
      <svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" fill="currentColor">
        {arboles.map(({ x, h }) => {
          const puntos = [
            [x, 200 - h],
            [x - h * 0.28, 200 - h * 0.45],
            [x - h * 0.14, 200 - h * 0.45],
            [x - h * 0.36, 200 - h * 0.12],
            [x + h * 0.36, 200 - h * 0.12],
            [x + h * 0.14, 200 - h * 0.45],
            [x + h * 0.28, 200 - h * 0.45],
          ]
            .map((punto) => punto.join(","))
            .join(" ");

          return (
            <g key={x}>
              <polygon points={puntos} />
              <rect x={x - 4} y={200 - h * 0.12} width="8" height={h * 0.12} />
            </g>
          );
        })}
        <rect x="0" y="194" width="1200" height="6" />
      </svg>
    </div>
  );
}

export default Bosque;