import { useId, useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
  valorInicial?: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ valorInicial = "", onBuscar }: BuscadorProps) {
  const [texto, setTexto] = useState(valorInicial);
  const id = useId();

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {
    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);
  }

  // R6 + R8 - Etiqueta encima del campo; ancho completo en móvil
  return (
    <div className="flex w-full flex-col gap-2 sm:w-80">
      <label htmlFor={id}>Buscar</label>
      <input
        id={id}
        value={texto}
        onChange={alEscribir}
        placeholder="Canción, película/serie, artista o género…"
        className="w-full rounded-lg border border-slate-300 bg-superficie px-4 py-2 text-base"
      />
    </div>
  );
}
