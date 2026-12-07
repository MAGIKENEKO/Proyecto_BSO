import type { BSO } from "../tipos.ts";
import { Boton } from "./Boton.tsx";


interface BSORowProps {
  bso: BSO;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function BSORow({ bso, indice, onEditar, onBorrar }: BSORowProps) {
  return (
    <tr>
      <td>{indice + 1}</td>
      <td>{bso.cancion}</td>
      <td>{bso.pelicula}</td>
      <td>{bso.artista}</td>
      <td>{bso.tipo === "serie" ? "Serie" : "Película"}</td>
      <td>{bso.genero}</td>
      <td>{bso.puntuacion}</td>
      <td>{bso.isOriginal ? "Sí" : "No"}</td>
      <td>{bso.comentario}</td>
      <td>
        <Boton variante="primary" tamano="sm" onClick={() => onEditar(bso.id)}>
          Editar
        </Boton>{" "}
        <Boton variante="danger" tamano="sm" onClick={() => onBorrar(bso.id)}>
          Borrar
        </Boton>
      </td>
    </tr>
  );
}
