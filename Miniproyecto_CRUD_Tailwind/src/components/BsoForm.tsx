import { useId, useState } from "react";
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
  const id = useId();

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

  // R3 - Atributos de accesibilidad para un campo con (o sin) error
  const ariaError = (campo: keyof BSOFormValores) =>
    errores[campo]
      ? { "aria-invalid": true, "aria-describedby": `${id}-${campo}-error` }
      : {};

  return (
    // R6 - Rejilla de 1 columna en móvil y 2 en escritorio
    <form onSubmit={enviar} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* R6 - Etiqueta encima del campo, alineada a la izquierda */}
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-cancion`}>Título canción</label>
        <input
          id={`${id}-cancion`}
          name="cancion"
          value={valores.cancion}
          onChange={handleChange}
          className={claseCampo(errores.cancion)}
          {...ariaError("cancion")}
        />
        <MensajeError id={`${id}-cancion-error`} texto={errores.cancion} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-pelicula`}>Título película / serie</label>
        <input
          id={`${id}-pelicula`}
          name="pelicula"
          value={valores.pelicula}
          onChange={handleChange}
          className={claseCampo(errores.pelicula)}
          {...ariaError("pelicula")}
        />
        <MensajeError id={`${id}-pelicula-error`} texto={errores.pelicula} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-artista`}>Artista</label>
        <input
          id={`${id}-artista`}
          name="artista"
          value={valores.artista}
          onChange={handleChange}
          className={claseCampo(errores.artista)}
          {...ariaError("artista")}
        />
        <MensajeError id={`${id}-artista-error`} texto={errores.artista} />
      </div>

      <fieldset
        className="flex flex-col gap-2"
        aria-describedby={errores.tipo ? `${id}-tipo-error` : undefined}
      >
        <legend className="pb-2">Tipo de obra</legend>
        <div
          className={`flex flex-wrap gap-4 rounded-lg border px-4 py-2 ${
            errores.tipo ? "border-red-600" : "border-slate-300"
          }`}
        >
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="tipo"
              value="pelicula"
              checked={valores.tipo === "pelicula"}
              onChange={handleChange}
              className="size-4 accent-acento"
            />
            Película
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="tipo"
              value="serie"
              checked={valores.tipo === "serie"}
              onChange={handleChange}
              className="size-4 accent-acento"
            />
            Serie
          </label>
        </div>
        <MensajeError id={`${id}-tipo-error`} texto={errores.tipo} />
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-genero`}>Género</label>
        <select
          id={`${id}-genero`}
          name="genero"
          value={valores.genero}
          onChange={handleChange}
          className={claseCampo(errores.genero)}
          {...ariaError("genero")}
        >
          <option value="">Selecciona un género...</option>
          {GENEROS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <MensajeError id={`${id}-genero-error`} texto={errores.genero} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-puntuacion`}>Puntuación (0-10)</label>
        <input
          id={`${id}-puntuacion`}
          name="puntuacion"
          type="number"
          step="0.1"
          value={valores.puntuacion}
          onChange={handleChange}
          className={claseCampo(errores.puntuacion)}
          {...ariaError("puntuacion")}
        />
        <MensajeError id={`${id}-puntuacion-error`} texto={errores.puntuacion} />
      </div>

      <label className="inline-flex items-center gap-2 md:col-span-2">
        <input
          type="checkbox"
          name="isOriginal"
          checked={valores.isOriginal}
          onChange={handleChange}
          className="size-4 accent-acento"
        />
        Creada originalmente para la película o serie
      </label>

      <div className="flex flex-col gap-2 md:col-span-2">
        <label htmlFor={`${id}-comentario`}>Comentario (opcional)</label>
        <textarea
          id={`${id}-comentario`}
          name="comentario"
          rows={3}
          maxLength={MAX_COMENTARIO}
          value={valores.comentario}
          onChange={handleChange}
          className={claseCampo(errores.comentario)}
          {...ariaError("comentario")}
        />
        <p className="self-end text-sm text-slate-500">
          {valores.comentario.length}/{MAX_COMENTARIO}
        </p>
        <MensajeError id={`${id}-comentario-error`} texto={errores.comentario} />
      </div>

      {/* R6 + R5 + R10 - Botones agrupados abajo a la derecha, separados de los campos */}
      <div className="flex flex-wrap justify-end gap-2 pt-4 md:col-span-2">
        <Boton
          type="button"
          variante="secondary"
          icono="✖"
          title="Cerrar el formulario sin guardar"
          onClick={onCancelar}
          disabled={guardando}
        >
          Cancelar
        </Boton>
        <Boton type="submit" variante="primary" icono="💾" title="Guardar esta BSO" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
      </div>
    </form>
  );
}

// R13 - Espaciado fijo en los campos / R3 - Borde rojo si el campo tiene error
function claseCampo(error?: string): string {
  return `w-full rounded-lg border bg-superficie px-4 py-2 text-base ${
    error ? "border-red-600" : "border-slate-300"
  }`;
}

// R3 - Mensaje de validación en rojo, pequeño, debajo del campo y anunciado por el lector
function MensajeError({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} role="alert" className="text-sm text-red-700">
      {texto}
    </p>
  );
}
