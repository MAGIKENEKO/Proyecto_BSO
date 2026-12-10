export type TipoObra = "pelicula" | "serie";

export interface BSO {
  id: number;
  cancion: string;
  pelicula: string;
  artista: string;
  tipo: TipoObra;
  genero: string;
  puntuacion: number;
  isOriginal: boolean;
  comentario: string;
}

export type NuevaBSO = Omit<BSO, "id">;

export type FilaMinima = Pick<BSO, "cancion" | "pelicula">;

export type Cambios = Partial<BSO>;
