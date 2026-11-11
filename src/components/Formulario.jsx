function Formulario({ preguntas, respuestas, completo, onResponder, onConsultar }) {
  const respondidas = Object.keys(respuestas).length;

  function enviar(evento) {
    evento.preventDefault();
    onConsultar();
  }

  return (
    <form onSubmit={enviar}>
      <div className="progreso">
        <p>
          {respondidas} de {preguntas.length} respondidas
        </p>
        <div className="progreso-barra">
          <div
            className="progreso-relleno"
            style={{ width: `${(respondidas / preguntas.length) * 100}%` }}
          />
        </div>
      </div>

      {preguntas.map((pregunta, indice) => (
        <fieldset key={pregunta.id} className="tarjeta pregunta">
          <legend>
            {indice + 1}. {pregunta.texto}
          </legend>

          {pregunta.opciones.map((opcion) => (
            <label key={opcion.id} className="opcion">
              <input
                type="radio"
                name={pregunta.id}
                checked={respuestas[pregunta.id] === opcion.id}
                onChange={() => onResponder(pregunta.id, opcion.id)}
              />
              {opcion.texto}
            </label>
          ))}
        </fieldset>
      ))}

      <button type="submit" disabled={!completo}>
        Consultar a la Niebla
      </button>
    </form>
  );
}

export default Formulario;