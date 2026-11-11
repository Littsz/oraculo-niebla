import { useEffect, useState } from "react";

function temaInicial() {
  const guardado = localStorage.getItem("tema");
  return guardado === "claro" ? "claro" : "oscuro";
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("tema", tema);
  }, [tema]);

  function alternar() {
    setTema(tema === "oscuro" ? "claro" : "oscuro");
  }

  return { tema, alternar };
}