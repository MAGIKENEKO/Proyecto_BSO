import { useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
  valorInicial?: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ valorInicial = "", onBuscar }: BuscadorProps) {
  const [texto, setTexto] = useState(valorInicial);

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {
    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);
  }

  return (
    <label>
      Buscar:
      <input value={texto} onChange={alEscribir} placeholder= "Canción, película/serie, artista o género…" />
    </label>
  );
}

