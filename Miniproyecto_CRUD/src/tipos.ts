// Tipos compartidos de la app de películas (AppCine) — §13.1 y §13.3.2
export interface BSO {
  id: number;  // lo asigna la base de datos (json-server)
  cancion: string;
  pelicula: string;
  artista: string;
  anio: number;
  genero: string;
  puntuacion: number; // 0-10
  isOriginal: boolean
}

// Al crear todavía no hay id: lo asigna json-server.
// Por eso la api trabaja con Pelicula sin id (NuevaPelicula), no con Pelicula
export type NuevaBSO = Omit<BSO, "id">;

// Listado corto: solo título y año
export type FilaMinima = Pick<BSO, "cancion" | "anio">;

// Edición: solo los campos que cambian
export type Cambios = Partial<BSO>;
