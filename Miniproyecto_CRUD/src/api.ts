// Cliente api: GET, POST, PUT y DELETE — §15.1.1
import type { BSO, NuevaBSO } from "./tipos.ts";

const URL_BSO = "http://localhost:3000/BSO";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => peticion<BSO[]>(URL_BSO, { signal }),

  crear: (datos: NuevaBSO) =>
    peticion<BSO>(URL_BSO, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: number, datos: NuevaBSO) =>
    peticion<BSO>(`${URL_BSO}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: number) =>
    peticion<unknown>(`${URL_BSO}/${id}`, { method: "DELETE" }),
};

