import type { BSO } from "../tipos.ts";
import { BadgeGenero } from "./BadgeGenero.tsx";
import { Boton } from "./Boton.tsx";


interface BSORowProps {
  bso: BSO;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function BSORow({ bso, indice, onEditar, onBorrar }: BSORowProps) {
  return (
    <tr className="border-t border-slate-200 transition-colors hover:bg-fondo">
      <td className="px-4 py-2">{indice + 1}</td>
      {/* R12 - Negrita solo en el nombre de la canción */}
      <td className="px-4 py-2 font-bold">{bso.cancion}</td>
      <td className="px-4 py-2">{bso.pelicula}</td>
      <td className="px-4 py-2">{bso.artista}</td>
      <td className="whitespace-nowrap px-4 py-2">
        {bso.tipo === "serie" ? "📺 Serie" : "🎬 Película"}
      </td>
      {/* R15 - Género como badge */}
      <td className="px-4 py-2">
        <BadgeGenero genero={bso.genero} />
      </td>
      <td className="whitespace-nowrap px-4 py-2">★ {bso.puntuacion.toFixed(1)}</td>
      <td className="px-4 py-2">{bso.isOriginal ? "Sí" : "No"}</td>
      <td className="min-w-48 px-4 py-2 text-sm text-slate-500">{bso.comentario}</td>
      <td className="px-4 py-2">
        {/* R5 + R10 - Editar secundario, Borrar peligroso; icono y tooltip en ambos */}
        <div className="flex gap-2">
          <Boton variante="secondary" icono="✏️" title="Editar esta BSO" onClick={() => onEditar(bso.id)}>
            Editar
          </Boton>
          <Boton variante="danger" icono="🗑️" title="Borrar esta BSO" onClick={() => onBorrar(bso.id)}>
            Borrar
          </Boton>
        </div>
      </td>
    </tr>
  );
}
