//JMM - Inicio Nuevo con respecto a 15
import type { CSSProperties } from "react";
import type { BSO } from "../tipos.ts";
import { BSORow } from "./BsoRow.tsx";

// Cabecera alineada con las celdas (th va centrado por defecto: descuadra con td)
const TH: CSSProperties = { textAlign: "left", padding: "0.5rem 0.75rem" };

interface PeliculaTableProps {
  bsoS: BSO[];
  onEditar: (bso: BSO) => void;
  onBorrar: (id: number) => void;
}

// Renderizado de listas con key: PeliculaTable — §13.8
export function BSOTable({ bsoS, onEditar, onBorrar }: PeliculaTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Canción</th>
          <th>Película / Serie</th>
          <th>Artista / Compositor</th>
          <th>Año</th>
          <th>Género</th>
          <th>Valoración</th>
          <th>¿Creada para la película?</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {bsoS.map((bso, indice) => (
          <BSORow
            key={bso.id}
            bso={bso}
            indice={indice}
            onEditar={() => onEditar(bso)}
            onBorrar={onBorrar}
          />
        ))}
      </tbody>
    </table>
  );
}

//JMM - Fin Nuevo con respecto a 15
