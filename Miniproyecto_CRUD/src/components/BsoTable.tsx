import type { BSO } from "../tipos.ts";
import { BSORow } from "./BsoRow.tsx";


interface BSOTableProps {
  bsoS: BSO[];
  onEditar: (bso: BSO) => void;
  onBorrar: (id: number) => void;
}

export function BSOTable({ bsoS, onEditar, onBorrar }: BSOTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Canción</th>
          <th>Película / Serie</th>
          <th>Artista / Compositor</th>
          <th>Tipo</th>
          <th>Género</th>
          <th>Valoración</th>
          <th>¿Original?</th>
          <th>Comentario</th>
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

