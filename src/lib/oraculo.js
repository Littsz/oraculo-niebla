import { personajes } from "../data/personajes";

const RASGOS = ["sigilo", "planificacion", "valentia", "equipo", "instinto", "suerte"];

// Suma los puntos de las opciones elegidas.
// respuestas tiene esta forma: { persecucion: "a", generador: "c", ... }
export function sumarPuntos(preguntas, respuestas) {
  const total = { sigilo: 0, planificacion: 0, valentia: 0, equipo: 0, instinto: 0, suerte: 0 };

  for (const pregunta of preguntas) {
    const opcion = pregunta.opciones.find((o) => o.id === respuestas[pregunta.id]);
    if (!opcion) continue; // pregunta sin responder

    for (const [rasgo, puntos] of Object.entries(opcion.puntos)) {
      total[rasgo] += puntos;
    }
  }

  return total;
}

// Qué tan parecidos son dos perfiles (0 = nada, 1 = idénticos).
function similitud(a, b) {
  let producto = 0;
  let normaA = 0;
  let normaB = 0;

  for (const rasgo of RASGOS) {
    producto += a[rasgo] * b[rasgo];
    normaA += a[rasgo] ** 2;
    normaB += b[rasgo] ** 2;
  }

  if (normaA === 0 || normaB === 0) return 0;
  return producto / (Math.sqrt(normaA) * Math.sqrt(normaB));
}

// Devuelve tus puntos, el ranking completo y el personaje ganador.
export function calcularResultado(preguntas, respuestas) {
  const puntos = sumarPuntos(preguntas, respuestas);

  const ranking = personajes
    .map((personaje) => ({
      personaje,
      afinidad: Math.round(similitud(puntos, personaje.perfil) * 100),
    }))
    .sort((a, b) => b.afinidad - a.afinidad);

  return { puntos, ranking, ganador: ranking[0] };
}