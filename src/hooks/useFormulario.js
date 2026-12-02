import { useState } from "react";
import { preguntas } from "../data/preguntas";
import { calcularResultado } from "../lib/oraculo";
import { registrarConsulta } from "../lib/api";

export function useFormulario() {
  const [respuestas, setRespuestas] = useState({});
  const [resultado, setResultado] = useState(null);
  const [registrada, setRegistrada] = useState(false);

  const completo = preguntas.every((pregunta) => respuestas[pregunta.id]);

  function responder(preguntaId, opcionId) {
    setRespuestas({ ...respuestas, [preguntaId]: opcionId });
  }

  function consultar() {
    if (!completo) return;
    const nuevo = calcularResultado(preguntas, respuestas);
    setResultado(nuevo);
    registrarConsulta(nuevo.ganador.personaje.id, nuevo.ganador.afinidad).then(() =>
      setRegistrada(true),
    );
  }

  function reiniciar() {
    setRespuestas({});
    setResultado(null);
    setRegistrada(false);
  }

  return {
    preguntas,
    respuestas,
    resultado,
    registrada,
    completo,
    responder,
    consultar,
    reiniciar,
  };
}