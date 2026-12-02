import { useEffect, useState } from "react";
import { personajes } from "../data/personajes";
import { obtenerEstadisticas } from "../lib/api";

function Estadisticas({ listo, actual }) {
  // undefined = cargando, null = el servicio falló, objeto = datos
  const [datos, setDatos] = useState(undefined);

  useEffect(() => {
    if (!listo) return;

    let activo = true;
    obtenerEstadisticas().then((resultado) => {
      if (activo) setDatos(resultado);
    });

    // Limpieza: si el componente desaparece, se ignora la respuesta
    return () => {
      activo = false;
    };
  }, [listo]);

  // Si el microservicio no responde, el sitio sigue funcionando sin este bloque
  if (datos === null) return null;

  if (datos === undefined) {
    return (
      <div className="tarjeta estadisticas">
        <p className="est-total">La Niebla está contando almas…</p>
      </div>
    );
  }

  return (
    <div className="tarjeta estadisticas">
      <h3>Lo que la Niebla ha visto</h3>
      <p className="est-total">{datos.total} almas consultadas</p>

      {datos.personajes.map((fila) => {
        const personaje = personajes.find((p) => p.id === fila.personajeId);
        if (!personaje) return null;

        const porcentaje = Math.round((fila.total / datos.total) * 100);

        return (
          <div
            key={fila.personajeId}
            className={fila.personajeId === actual ? "est-fila est-actual" : "est-fila"}
          >
            <span className="est-nombre">{personaje.nombre}</span>
            <div className="est-barra">
              <div
                className="est-relleno"
                style={{ width: `${porcentaje}%`, background: personaje.color }}
              />
            </div>
            <span className="est-cifra">{fila.total}</span>
          </div>
        );
      })}
    </div>
  );
}

export default Estadisticas;