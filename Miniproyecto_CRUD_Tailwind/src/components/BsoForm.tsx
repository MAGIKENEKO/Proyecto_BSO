import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { BSO, TipoObra } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface BSOFormProps {
  inicial?: Partial<BSO>;
  guardando?: boolean;
  onCancelar: () => void;
  onGuardar: (datos: Omit<BSO, "id">) => void;
}

type BSOFormValores = {
  cancion: string;
  pelicula: string;
  artista: string;
  tipo: TipoObra | "";
  genero: string;
  puntuacion: string;
  isOriginal: boolean;
  comentario: string;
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

const MAX_COMENTARIO = 300;

const VACIO: BSOFormValores = {
  cancion: "",
  pelicula: "",
  artista: "",
  tipo: "",
  genero: "",
  puntuacion: "",
  isOriginal: false,
  comentario: "",
};

type ErroresForm = Partial<Record<keyof BSOFormValores, string>>;

export function BSOForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: BSOFormProps) {
  const [valores, setValores] = useState<BSOFormValores>(() => ({
    cancion: inicial.cancion ?? "",
    pelicula: inicial.pelicula ?? "",
    artista: inicial.artista ?? "",
    tipo: inicial.tipo ?? "",
    genero:
      GENEROS.find((g) => g.toLowerCase() === (inicial.genero ?? "").toLowerCase()) ??
      (inicial.genero ?? ""),
    puntuacion: inicial.puntuacion !== undefined ? String(inicial.puntuacion) : "",
    isOriginal: inicial.isOriginal ?? false,
    comentario: inicial.comentario ?? "",
  }));
  const [errores, setErrores] = useState<ErroresForm>({});

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
      const marcado = e.target.checked;
      setValores((v) => ({ ...v, [name]: marcado }));
      return;
    }
    setValores((v) => ({ ...v, [name]: value }));
  }

  function validar(v: BSOFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.cancion.trim()) nuevosErrores.cancion = "La canción es obligatoria";
    if (!v.pelicula.trim()) nuevosErrores.pelicula = "La película o serie es obligatoria";
    if (!v.artista.trim()) nuevosErrores.artista = "El artista o compositor es obligatorio";
    if (!v.tipo) nuevosErrores.tipo = "Indica si es una película o una serie";
    if (!v.genero.trim()) nuevosErrores.genero = "Debes seleccionar un género";

    const puntuacion = Number(v.puntuacion);
    if (!v.puntuacion.trim() || Number.isNaN(puntuacion) || puntuacion < 0 || puntuacion > 10) {
      nuevosErrores.puntuacion = "La valoración debe estar entre 0 y 10";
    }

    if (v.comentario.length > MAX_COMENTARIO) {
      nuevosErrores.comentario = `El comentario no puede superar los ${MAX_COMENTARIO} caracteres`;
    }
    return nuevosErrores;
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0 || !valores.tipo) return;

    onGuardar({
      cancion: valores.cancion.trim(),
      pelicula: valores.pelicula.trim(),
      artista: valores.artista.trim(),
      tipo: valores.tipo,
      genero: valores.genero.trim(),
      puntuacion: Number.parseFloat(valores.puntuacion),
      isOriginal: valores.isOriginal,
      comentario: valores.comentario.trim(),
    });

    setValores(VACIO);
    setErrores({});
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Título canción
        <input name="cancion" value={valores.cancion} onChange={handleChange} />
      </label>
      {errores.cancion && <p>{errores.cancion}</p>}
      <label>
        Título película / serie
        <input name="pelicula" value={valores.pelicula} onChange={handleChange} />
      </label>
      {errores.pelicula && <p>{errores.pelicula}</p>}
      <label>
        Artista
        <input name="artista" value={valores.artista} onChange={handleChange} />
      </label>
      {errores.artista && <p>{errores.artista}</p>}
      <fieldset>
        <legend>Tipo de obra</legend>
        <label>
          <input
            type="radio"
            name="tipo"
            value="pelicula"
            checked={valores.tipo === "pelicula"}
            onChange={handleChange}
          />
          Película
        </label>
        <label>
          <input
            type="radio"
            name="tipo"
            value="serie"
            checked={valores.tipo === "serie"}
            onChange={handleChange}
          />
          Serie
        </label>
      </fieldset>
      {errores.tipo && <p>{errores.tipo}</p>}
      <label>
        Género
        <select name="genero" value={valores.genero} onChange={handleChange}>
          <option value="">Selecciona un género...</option>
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
      <label>
        <input
          type="checkbox"
          name="isOriginal"
          checked={valores.isOriginal}
          onChange={handleChange}
        />
        Creada originalmente para la película o serie
      </label>
      <label>
        Comentario (opcional)
        <textarea
          name="comentario"
          rows={3}
          maxLength={MAX_COMENTARIO}
          value={valores.comentario}
          onChange={handleChange}
        />
      </label>
      <p>{valores.comentario.length}/{MAX_COMENTARIO}</p>
      {errores.comentario && <p>{errores.comentario}</p>}
      <div>
        <Boton type="submit" variante="exito" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
        <Boton type="button" variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
      </div>
    </form>
  );
}
