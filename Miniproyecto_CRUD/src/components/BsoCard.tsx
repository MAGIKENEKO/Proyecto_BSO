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
      <p>Película / Serie: {bso.pelicula}</p>
      <span>{bso.artista}</span>
      <span>{bso.anio}</span>
      <span>{bso.genero}</span>
      <span>★ {bso.puntuacion.toFixed(1)}</span>
      <span>{bso.isOriginal ? "Si" : "No"}</span>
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

