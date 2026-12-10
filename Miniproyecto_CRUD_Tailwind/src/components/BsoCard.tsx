import type { BSO } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface BSOCardProps {
  bso: BSO;
  onEditar: (bso: BSO) => void;
  onBorrar: (id: number) => void;
}

export function BSOCard({ bso, onEditar, onBorrar }: BSOCardProps) {
  return (
    <article>
      <h3>{bso.cancion}</h3>
      <p>{bso.tipo === "serie" ? "Serie" : "Película"}: {bso.pelicula}</p>
      <p>Artista: {bso.artista}</p>
      <p>Género: {bso.genero}</p>
      <p>★ {bso.puntuacion.toFixed(1)}</p>
      <p>Original: {bso.isOriginal ? "Sí" : "No"}</p>
      {bso.comentario && <p>{bso.comentario}</p>}
      <div>
        <Boton variante="primary" tamano="sm" onClick={() => onEditar(bso)}>
          Editar
        </Boton>
        <Boton variante="danger" tamano="sm" onClick={() => onBorrar(bso.id)}>
          Borrar
        </Boton>
      </div>
    </article>
  );
}

