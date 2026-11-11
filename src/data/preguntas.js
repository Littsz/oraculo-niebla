export const preguntas = [
  {
    id: "persecucion",
    texto: "Algo te persigue en la oscuridad. ¿Qué haces?",
    opciones: [
      { id: "a", texto: "Me escondo y contengo la respiración", puntos: { sigilo: 3, instinto: 1 } },
      { id: "b", texto: "Corro hacia donde sé que hay una salida", puntos: { planificacion: 3, instinto: 1 } },
      { id: "c", texto: "Me doy la vuelta y lo enfrento", puntos: { valentia: 3, instinto: 1 } },
      { id: "d", texto: "Elijo un camino al azar y confío en mi suerte", puntos: { suerte: 3, instinto: 1 } },
    ],
  },
  {
    id: "generador",
    texto: "Hay un generador roto y alguien te necesita. ¿Cómo reaccionas?",
    opciones: [
      { id: "a", texto: "Lo reparo con el grupo, cada quien en lo suyo", puntos: { equipo: 3, planificacion: 1 } },
      { id: "b", texto: "Lo hago solo y en silencio", puntos: { sigilo: 3, valentia: 1 } },
      { id: "c", texto: "Primero reviso que no haya peligro cerca", puntos: { planificacion: 3, sigilo: 1 } },
      { id: "d", texto: "Lo intento sin pensarlo, a ver qué pasa", puntos: { suerte: 3, valentia: 1 } },
    ],
  },
  {
    id: "companero",
    texto: "Un compañero está herido. ¿Qué eliges?",
    opciones: [
      { id: "a", texto: "Lo curo aunque me arriesgue", puntos: { equipo: 3, valentia: 1 } },
      { id: "b", texto: "Distraigo al peligro para que escape", puntos: { valentia: 3, equipo: 1 } },
      { id: "c", texto: "Busco un plan para sacarnos a los dos", puntos: { planificacion: 3, equipo: 1 } },
      { id: "d", texto: "Me adelanto: nos vemos en la salida", puntos: { instinto: 2, suerte: 2 } },
    ],
  },
  {
    id: "habilidad",
    texto: "¿Cuál de estas habilidades te gustaría tener?",
    opciones: [
      { id: "a", texto: "Volverme invisible", puntos: { sigilo: 3, instinto: 1 } },
      { id: "b", texto: "Dejar trampas por todo el mapa", puntos: { planificacion: 3, sigilo: 1 } },
      { id: "c", texto: "Aparecer de un salto donde quiera", puntos: { instinto: 3, suerte: 1 } },
      { id: "d", texto: "Aguantar un golpe más que los demás", puntos: { valentia: 3, suerte: 1 } },
    ],
  },
  {
    id: "salida",
    texto: "Falta una sola puerta para escapar. ¿Qué haces?",
    opciones: [
      { id: "a", texto: "Espero a que el resto del grupo llegue", puntos: { equipo: 3, valentia: 1 } },
      { id: "b", texto: "Cruzo ya, el tiempo es oro", puntos: { instinto: 2, suerte: 2 } },
      { id: "c", texto: "Vigilo desde la distancia antes de moverme", puntos: { sigilo: 2, planificacion: 2 } },
      { id: "d", texto: "Abro la puerta y me quedo a cubrir a todos", puntos: { valentia: 3, equipo: 1 } },
    ],
  },
];