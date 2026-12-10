import type { BSO } from "../tipos.ts";
import { BadgeGenero } from "./BadgeGenero.tsx";
import { Boton } from "./Boton.tsx";

interface BSOCardProps {
  bso: BSO;
  onEditar: (bso: BSO) => void;
  onBorrar: (id: number) => void;
}

export function BSOCard({ bso, onEditar, onBorrar }: BSOCardProps) {
  const destacada = bso.puntuacion > 9;

  return (
    // R11 + R13 - Tarjeta blanca con espaciado de la escala fija
    <article className="flex flex-col gap-2 rounded-xl bg-superficie p-4 shadow-sm">
      {/* R14 - Nombre de la canción grande y en negrita */}
      <h3 className="text-lg font-bold">{bso.cancion}</h3>

      {/* R14 - Película o serie con su icono */}
      <p className="text-base">
        <span aria-hidden="true">{bso.tipo === "serie" ? "📺" : "🎬"}</span>{" "}
        <span className="sr-only">{bso.tipo === "serie" ? "Serie:" : "Película:"} </span>
        {bso.pelicula}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {/* R14 - Puntuación con estrella, en verde si es mayor que 9 */}
        <p className={`text-base ${destacada ? "text-green-700" : ""}`}>
          <span aria-hidden="true">★</span>
          <span className="sr-only">Valoración:</span> {bso.puntuacion.toFixed(1)}
        </p>
        {/* R15 - Género como badge */}
        <BadgeGenero genero={bso.genero} />
      </div>

      {/* R14 - Resto de datos en texto pequeño y gris */}
      <p className="text-sm text-slate-500">Artista: {bso.artista}</p>
      <p className="text-sm text-slate-500">Creada para la obra: {bso.isOriginal ? "Sí" : "No"}</p>
      {bso.comentario && <p className="text-sm text-slate-500">{bso.comentario}</p>}

      {/* R5 + R10 - Botones con nivel, icono y tooltip */}
      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <Boton variante="secondary" icono="✏️" title="Editar esta BSO" onClick={() => onEditar(bso)}>
          Editar
        </Boton>
        <Boton variante="danger" icono="🗑️" title="Borrar esta BSO" onClick={() => onBorrar(bso.id)}>
          Borrar
        </Boton>
      </div>
    </article>
  );
}
