import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { BSO } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface BSOFormProps {
  inicial?: Partial<BSO>;
//JMM - Nuevo con respecto a 15 — ya sin modo: el padre decide (botón siempre "Guardar")
  //modo: "crear" | "editar";
//JMM - Fin Nuevo con respecto a 15 ------------------------------------------------------
  guardando?: boolean;
  onCancelar: () => void;
  onGuardar: (datos: Omit<BSO, "id">) => void;
}

// El estado del formulario es un objeto: los campos numéricos se guardan como
// string (para poder escribir en el input) y se convierten al enviar.
type BSOFormValores = {
  cancion: string;
  pelicula: string;
  artista: string;
  anio: string;
  genero: string;
  puntuacion: string;
  isOriginal: "true" | "false";
};

const GENEROS = [
  "Banda sonora original",
  "Pop",
  "Rock",
  "Electrónica",
  "Clásica / Orquestal",
  "Hip-Hop / Rap",
  "Jazz / Soul",
];

type ErroresForm = Partial<Record<keyof BSOFormValores, string>>;

// PeliculaForm controlado con validación — §15.6, §16.1.2 y §16.3
export function BSOForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: BSOFormProps) {
  const [valores, setValores] = useState<BSOFormValores>(() => ({
    cancion: inicial.cancion ?? "",
    pelicula: inicial.pelicula ?? "",
    artista: inicial.artista ?? "",
    anio: inicial.anio !== undefined ? String(inicial.anio) : "",
    genero:
      GENEROS.find((g) => g.toLowerCase() === (inicial.genero ?? "").toLowerCase()) ??
      (inicial.genero ?? ""),
    puntuacion: inicial.puntuacion !== undefined ? String(inicial.puntuacion) : "",
    isOriginal: inicial.isOriginal ? "true" : "false",
  }));
  const [errores, setErrores] = useState<ErroresForm>({});

  // Un solo handler para todos los campos: el `name` del control identifica el campo
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores(v => ({ ...v, [name]: value }));
  }

    function validar(v: BSOFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.cancion.trim()) nuevosErrores.cancion = "La canción es obligatoria";
    if (!v.pelicula.trim()) {
      nuevosErrores.pelicula = "La película o serie es obligatoria";
    }
    if (!v.artista.trim()) nuevosErrores.artista = "El artista o compositor es obligatorio";

    const anio = Number(v.anio);
    if (!v.anio.trim() || Number.isNaN(anio) || !Number.isInteger(anio) || anio < 1888) {
      nuevosErrores.anio = "Año no válido (entero >= 1888)";
    }

    if (!v.genero.trim()) nuevosErrores.genero = "Debes seleccionar un género";

    const puntuacion = Number(v.puntuacion);
    if (!v.puntuacion.trim() || Number.isNaN(puntuacion) || puntuacion < 0 || puntuacion > 10) {
      nuevosErrores.puntuacion = "La valoración debe estar entre 0 y 10";
    }
    return nuevosErrores;
  }
  
  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    onGuardar({
      cancion: valores.cancion.trim(),
      pelicula: valores.pelicula.trim(),
      artista: valores.artista.trim(),
      anio: Number.parseInt(valores.anio, 10),
      genero: valores.genero.trim(),
      puntuacion: Number.parseFloat(valores.puntuacion),
      isOriginal: valores.isOriginal === "true",
    });

    //JMM - Nuevo con respecto a 15 — reinicio del formulario al enviar
    setValores({ cancion: "", pelicula: "", artista: "", anio: "",genero: "", puntuacion: "", isOriginal: "false" });
    setErrores({});
    //JMM - Fin Nuevo con respecto a 15----------------------------------------
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Título canción
        <input name="cancion" value={valores.cancion} onChange={handleChange} />
      </label>
      {errores.cancion && <p>{errores.cancion}</p>}
      <label>
        Título pelicula / serie
        <input name="pelicula" value={valores.pelicula} onChange={handleChange} />
      </label>
      {errores.pelicula && <p>{errores.pelicula}</p>}
      <label>
        Artista
        <input name="artista" value={valores.artista} onChange={handleChange} />
      </label>
      {errores.artista && <p>{errores.artista}</p>}
      <label>
        Año
        <input name="anio" value={valores.anio} onChange={handleChange} />
      </label>
      {errores.anio && <p>{errores.anio}</p>}
      <label>
        Género
        <select name="genero" value={valores.genero} onChange={handleChange}>
          
          {/* JMM - Nuevo con respecto a 15 — opción vacía*/}
          <option value="">Selecciona un género...</option>
          {/* JMM - Fin Nuevo con respecto a 15 */}
          
          {GENEROS.map((g) => (
            <option key={g} value={g}>
              {g.toUpperCase()}
            </option>
          ))}
        </select>
      </label>
      {errores.genero && <p>{errores.genero}</p>}
      <label>
        Puntuación (0-10)
        <input name="puntuacion" type="number" step="0.1" value={valores.puntuacion} onChange={handleChange} />
      </label>
      {errores.puntuacion && <p>{errores.puntuacion}</p>}
      <fieldset>
        <legend>¿Creada para la película?</legend>
        <label>
          <input
            type="radio"
            name="isOriginal"
            value="true"
            checked={valores.isOriginal === "true"}
            onChange={handleChange}
          />
          Sí
        </label>
        <label>
          <input
            type="radio"
            name="isOriginal"
            value="false"
            checked={valores.isOriginal === "false"}
            onChange={handleChange}
          />
          No
        </label>
      </fieldset>
      {/* JMM - Inicio Nuevo con respecto a 15 ------------------------------------*/}
      <div>
        <Boton type="submit" variante="exito" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
        <Boton type="button" variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
      </div>
      {/* JMM - Fin Nuevo con respecto a 15 -----------------------------------------*/}
    </form>
  );
}
