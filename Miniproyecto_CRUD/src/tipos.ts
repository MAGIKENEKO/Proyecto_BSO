export interface BSO {
  id: number;
  cancion: string;
  pelicula: string;
  artista: string;
  anio: number;
  genero: string;
  puntuacion: number;
  isOriginal: boolean
}

export type NuevaBSO = Omit<BSO, "id">;

export type FilaMinima = Pick<BSO, "cancion" | "anio">;

export type Cambios = Partial<BSO>;
