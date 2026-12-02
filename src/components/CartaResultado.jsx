import { useEffect, useState } from "react";
import Emblema from "./Emblema";
import Estadisticas from "./Estadisticas";

function CartaResultado({ resultado, registrada, onReiniciar }) {
  const [volteada, setVolteada] = useState(false);
  const { personaje, afinidad } = resultado.ganador;

  useEffect(() => {
    const espera = setTimeout(() => setVolteada(true), 700);
    return () => clearTimeout(espera);
  }, []);

  return (
    <section>
      <div className="escena">
        <div
          className={volteada ? "carta volteada" : "carta"}
          style={{ "--color-carta": personaje.color }}
        >
          <div className="cara dorso">
            <span>?</span>
          </div>

          <div className="cara frente">
            <p className="carta-rol">{personaje.rol}</p>
            <div className="carta-emblema">
              <Emblema id={personaje.id} />
            </div>
            <h2>{personaje.nombre}</h2>
            <p className="carta-texto">{personaje.descripcion}</p>
            <div className="barra">
              <div className="barra-relleno" style={{ width: `${afinidad}%` }} />
            </div>
            <p className="carta-afinidad">Afinidad: {afinidad}%</p>
          </div>
        </div>
      </div>

      <div className="tarjeta ranking">
        <h3>Otros que la Niebla vio en ti</h3>
        <ol>
          {resultado.ranking.slice(1, 4).map((item) => (
            <li key={item.personaje.id}>
              {item.personaje.nombre} · {item.afinidad}%
            </li>
          ))}
        </ol>
      </div>

      <Estadisticas listo={registrada} actual={personaje.id} />

      <button onClick={onReiniciar}>Volver a consultar</button>
    </section>
  );
}

export default CartaResultado;