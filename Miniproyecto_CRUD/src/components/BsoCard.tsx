//JMM - Inicio Nuevo con respecto a 15
import type { CSSProperties } from "react";
import type { BSO } from "../tipos.ts";
import { colorDeGenero } from "../colorGenero.ts";
import { Boton } from "./Boton.tsx";

const CAJA: CSSProperties = {
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  padding: "0.75rem 1rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.35rem",
};

interface BSOCardProps {
  bso: BSO;
  onEditar: (pelicula: BSO) => void;
  onBorrar: (id: number) => void;
}

// Tarjeta de película: la misma ficha que la tabla, pero apilada — §16.6
export function BSOCard({ bso, onEditar, onBorrar }: BSOCardProps) {
  return (
    <article style={CAJA}>
      <h3>{bso.cancion}</h3>
      <p>Pelicula / Serie : {bso.pelicula}</p>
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

//JMM - Fin Nuevo con respecto a 15
