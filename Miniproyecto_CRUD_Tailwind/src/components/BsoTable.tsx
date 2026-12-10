import type { BSO } from "../tipos.ts";
import { BSORow } from "./BsoRow.tsx";


interface BSOTableProps {
  bsoS: BSO[];
  onEditar: (bso: BSO) => void;
  onBorrar: (id: number) => void;
}

// R4 - Cabeceras con texto completo / R9 - scope="col"
const CABECERAS = [
  "Nº",
  "Canción",
  "Película / Serie",
  "Artista / Compositor",
  "Tipo",
  "Género",
  "Valoración",
  "Creada para la obra",
  "Comentario",
  "Acciones",
];

export function BSOTable({ bsoS, onEditar, onBorrar }: BSOTableProps) {
  return (
    // R8 - Contenedor con scroll horizontal para que la tabla no se salga en móvil
    <div className="overflow-x-auto rounded-xl bg-superficie shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-violet-50">
          <tr>
            {CABECERAS.map((titulo) => (
              <th key={titulo} scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
                {titulo}
              </th>
            ))}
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
    </div>
  );
}
