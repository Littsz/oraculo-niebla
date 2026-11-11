import { useState } from "react";
import { preguntas } from "../data/preguntas";
import { calcularResultado } from "../lib/oraculo";

export function useFormulario() {
  const [respuestas, setRespuestas] = useState({});
  const [resultado, setResultado] = useState(null);

  const completo = preguntas.every((pregunta) => respuestas[pregunta.id]);

  function responder(preguntaId, opcionId) {
    setRespuestas({ ...respuestas, [preguntaId]: opcionId });
  }

  function consultar() {
    if (!completo) return;
    setResultado(calcularResultado(preguntas, respuestas));
  }

  function reiniciar() {
    setRespuestas({});
    setResultado(null);
  }

  return { preguntas, respuestas, resultado, completo, responder, consultar, reiniciar };
}