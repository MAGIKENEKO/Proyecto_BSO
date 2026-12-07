//JMM - Inicio Nuevo con respecto a 15
import type { CSSProperties } from "react";
import type { BSO } from "../tipos.ts";
import { colorDeGenero } from "../colorGenero.ts";
import { Boton } from "./Boton.tsx";

// Celdas alineadas con la cabecera (y separadas con padding)
const TD: CSSProperties = { textAlign: "left", padding: "0.5rem 0.75rem" };
//JMM - Fin Nuevo con respecto a 15

interface BSORowProps {
  bso: BSO;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

// Fila de la tabla — §13.8 (con los botones personalizados de §16.3)
export function BSORow({ bso, indice, onEditar, onBorrar }: BSORowProps) {
  return (
    <tr>
      <td>{indice + 1}</td>
      <td>{bso.cancion}</td>
      <td>{bso.pelicula}</td>
      <td>{bso.artista}</td>
      <td>{bso.anio}</td>
      <td>{bso.genero}</td>
      <td>{bso.puntuacion}</td>
      <td>{bso.isOriginal ? "Sí" : "No"}</td>
      <td>
        {/* JMM - Inicio Nuevo con respecto a 15 */}
        <Boton variante="primary" tamano="sm" onClick={() => onEditar(bso.id)}>
          Editar
        </Boton>{" "}
        <Boton variante="danger" tamano="sm" onClick={() => onBorrar(bso.id)}>
          Borrar
        </Boton>
        {/* JMM - Fin Nuevo con respecto a 15 */}
      </td>
    </tr>
  );
}
