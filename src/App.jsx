import Bosque from "./components/Bosque";
import CartaResultado from "./components/CartaResultado";
import Decoracion from "./components/Decoracion";
import Formulario from "./components/Formulario";
import Moneda from "./components/Moneda";
import Sello from "./components/Sello";
import { useFormulario } from "./hooks/useFormulario";
import { useTema } from "./hooks/useTema";

function App() {
  const {
    preguntas,
    respuestas,
    resultado,
    registrada,
    completo,
    responder,
    consultar,
    reiniciar,
  } = useFormulario();
  const { tema, alternar } = useTema();

  const progreso = Object.keys(respuestas).length / preguntas.length;
  const tension = resultado ? 1 : progreso;

  return (
    <>
      <div className="niebla" aria-hidden="true" />
      <div className="luna" aria-hidden="true" />
      <Bosque />
      <Decoracion tension={tension} />

      <main className="contenedor">
        <header className="encabezado">
          <div className="marca">
            <Sello tamano={56} />
            <div>
              <h1 className="titulo">El Oráculo de la Niebla</h1>
              <p className="subtitulo">Responde con sinceridad. La Niebla siempre lo sabe.</p>
            </div>
          </div>

          <div className="acciones">
            <Moneda />
            <button className="btn-tema" onClick={alternar}>
              {tema === "oscuro" ? "☀️ Claro" : "🌙 Oscuro"}
            </button>
          </div>
        </header>

        {resultado ? (
          <CartaResultado resultado={resultado} registrada={registrada} onReiniciar={reiniciar} />
        ) : (
          <Formulario
            preguntas={preguntas}
            respuestas={respuestas}
            completo={completo}
            onResponder={responder}
            onConsultar={consultar}
          />
        )}

        <footer className="pie">
          Proyecto de fans hecho con React. No está afiliado a Behaviour Interactive.
        </footer>
      </main>
    </>
  );
}

export default App;