// Dirección del microservicio (oraculo-api en Cloudflare)
const API_URL =
  import.meta.env.VITE_API_URL ?? "https://oraculo-api.israel-reshotel.workers.dev";

// Guarda en el microservicio qué personaje le tocó a la persona.
// Si el servicio falla, el sitio sigue funcionando: solo no se guarda.
export async function registrarConsulta(personajeId, afinidad) {
  try {
    const respuesta = await fetch(`${API_URL}/api/consultas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ personajeId, afinidad }),
    });
    return respuesta.ok;
  } catch {
    return false;
  }
}

// Pide cuántas veces salió cada personaje. Devuelve null si el servicio falla.
export async function obtenerEstadisticas() {
  try {
    const respuesta = await fetch(`${API_URL}/api/estadisticas`);
    if (!respuesta.ok) return null;
    const { data } = await respuesta.json();
    return data;
  } catch {
    return null;
  }
}