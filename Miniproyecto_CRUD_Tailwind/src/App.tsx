import { useEffect, useMemo, useRef, useState } from "react";

import { BadgeGenero } from "./components/BadgeGenero.tsx";
import { Buscador } from "./components/Buscador.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx";
import { BSOCard } from "./components/BsoCard.tsx";
import { BSOForm } from "./components/BsoForm.tsx";
import { BSOTable } from "./components/BsoTable.tsx";
import { Spinner } from "./components/Spinner.tsx";
import { TablaGenerica } from "./components/TablaGenerica.tsx";
import type { Columna } from "./components/TablaGenerica.tsx";

import { api } from "./api.ts";
import type { BSO, NuevaBSO } from "./tipos.ts";

interface ResumenGenero {
  genero: string;
  total: number;
  media: number;
}
// R4 - Textos completos y con tilde / R15 - Género como badge
const COLUMNAS_RESUMEN: Columna<ResumenGenero>[] = [
  { key: "genero", titulo: "Género", render: (fila) => <BadgeGenero genero={fila.genero} /> },
  { key: "total", titulo: "Número de BSO" },
  { key: "media", titulo: "Valoración media", render: (fila) => fila.media > 9 ? fila.media.toFixed(2) : fila.media.toFixed(1) }];

// R4 - Mensajes de error en el lenguaje del usuario, sin textos técnicos
const MENSAJE_CONEXION =
  "No se ha podido conectar con el servidor. Comprueba que está en marcha y vuelve a intentarlo";

function mensajeDeError(err: unknown, accion: string): string {
  // fetch lanza TypeError ("Failed to fetch") cuando no hay conexión con el servidor
  if (err instanceof TypeError) return MENSAJE_CONEXION;
  return `No se ha podido ${accion}. Vuelve a intentarlo dentro de unos segundos`;
}

  function App() {
    const [bso, setBso] = useState<BSO[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [recargar, setRecargar] = useState(0);

    const [busqueda, setBusqueda] = useState<string>(
      () => localStorage.getItem("busquedaBSO") ?? ""
    );
    const [busquedaDebounced, setBusquedaDebounced] = useState<string>(
      () => localStorage.getItem("busquedaBSO") ?? ""
    );
    const timerRef = useRef<number | null>(null);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [enEdicion, setEnEdicion] = useState<BSO | null>(null);
    const [bsoABorrar, setBsoABorrar] = useState<BSO | null>(null);

    const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");

    useEffect(() => {
      const controller = new AbortController();

      async function cargar() {

        setCargando(true);

        setError(null);
        try {
          const datos = await api.listar(controller.signal);
          setBso(datos);
        } catch (err) {
          if (err instanceof Error && err.name !== "AbortError") {
            setError(mensajeDeError(err, "cargar el listado de BSO"));
          }
        } finally {
          setCargando(false);
        }
      }

      void cargar();
      return () => controller.abort();
    }, [recargar]);

    useEffect(() => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBusquedaDebounced(busqueda), 300);
      return () => {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      };
    }, [busqueda]);

    useEffect(() => {
      localStorage.setItem("busquedaBSO", busquedaDebounced);
    }, [busquedaDebounced]);

    const visibles = useMemo(() =>
        bso.filter((p) => {
          const texto = busquedaDebounced.toLowerCase();
          return (
            p.cancion.toLowerCase().includes(texto) ||
            p.pelicula.toLowerCase().includes(texto) ||
            p.artista.toLowerCase().includes(texto) ||
            p.genero.toLowerCase().includes(texto)
          );
        }),
      [bso, busquedaDebounced]
    );

    const resumen = useMemo<ResumenGenero[]>(() => {
      const porGenero = new Map<string, number[]>();
      for (const p of bso) {
        const notas = porGenero.get(p.genero) ?? [];
        notas.push(p.puntuacion);
        porGenero.set(p.genero, notas);
      }

      return [...porGenero.entries()].map(([genero, notas]) => ({genero,total: notas.length,
        media: notas.reduce((a, b) => a + b, 0) / notas.length,
      }));
    }, [bso]);

    const abrirCrear = () => {
      setEnEdicion(null);
      setModalAbierto(true);
    };
    const abrirEditar = (bso: BSO) => {
      setEnEdicion(bso);
      setModalAbierto(true);
    };
    const cerrarModal = () => {
      setModalAbierto(false);
      setEnEdicion(null);
    };
    const guardar = async (datos: NuevaBSO) => {
      setGuardando(true);
      setError(null);
      try {
        if (enEdicion) {
          await api.actualizar(enEdicion.id, datos);
        } else {
          await api.crear(datos);
        }
        cerrarModal();
        setRecargar((n) => n + 1);
      } catch (err) {
        setError(mensajeDeError(err, "guardar la BSO"));
      } finally {
        setGuardando(false);
      }
    };

    const borrar = async (id: number) => {
      setError(null);
      try {
        await api.eliminar(id);
        setRecargar((n) => n + 1);
      } catch (err) {
        setError(mensajeDeError(err, "borrar la BSO"));
      }
    };

    // R1 - Antes de borrar se pide confirmación con el nombre de la canción
    const pedirBorrado = (id: number) => {
      setBsoABorrar(bso.find((b) => b.id === id) ?? null);
    };
    const cancelarBorrado = () => setBsoABorrar(null);
    const confirmarBorrado = () => {
      if (!bsoABorrar) return;
      const id = bsoABorrar.id;
      setBsoABorrar(null);
      void borrar(id);
    };

    const reintentar = () => setRecargar((n) => n + 1);

    // R3 + R4 - Aviso de error claro, en rojo, anunciado por el lector de pantalla
    const avisoError = (conBotonReintentar: boolean) =>
      error && (
        <div role="alert" className="flex flex-wrap items-center gap-4 rounded-xl bg-red-50 p-4 text-red-700">
          <p className="text-base">{error}</p>
          {conBotonReintentar && error === MENSAJE_CONEXION && (
            <Boton variante="secondary" icono="🔄" title="Volver a intentar la conexión" onClick={reintentar}>
              Reintentar
            </Boton>
          )}
        </div>
      );

    let listado;
    if (cargando) {
      listado = <Spinner />;
    } else if (visibles.length === 0) {
      listado = error ? null : (
        <p className="text-base text-slate-600">
          {busqueda
            ? `No hay BSO que coincidan con «${busqueda}».`
            : "Todavía no hay ninguna BSO. Pulsa «Nueva BSO» para añadir la primera."}
        </p>
      );
    } else if (vista === "tabla") {
      listado = <BSOTable bsoS={visibles} onEditar={abrirEditar} onBorrar={pedirBorrado} />;
    } else {
      // R8 - Rejilla de tarjetas: 1 columna en móvil, 2 en tablet y 3 en escritorio
      listado = (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibles.map((item) => (
            <BSOCard
              key={item.id}
              bso={item}
              onEditar={abrirEditar}
              onBorrar={pedirBorrado}
            />
          ))}
        </div>
      );
    }

    return (
      <>
        {/* R7 - Cabecera fija con el nombre de la aplicación */}
        <header className="sticky top-0 z-10 bg-superficie shadow-sm">
          <div className="mx-auto max-w-6xl p-4">
            <h1 className="text-2xl font-bold text-acento">AppBSO</h1>
          </div>
        </header>

        {/* R13 - Ancho máximo centrado con borde invisible alrededor del contenido */}
        <main className="mx-auto flex max-w-6xl flex-col gap-4 p-4 md:p-6">
          {/* R7 - Zonas separadas con espacio en blanco y encabezado en negrita */}
          <section aria-labelledby="zona-acciones" className="flex flex-col gap-4 py-4">
            <h2 id="zona-acciones" className="text-lg font-bold">Acciones</h2>
            {/* R8 - La barra salta a varias líneas cuando no hay espacio */}
            <div className="flex flex-wrap items-end gap-4">
              <Buscador valorInicial={busqueda} onBuscar={setBusqueda} />
              <div className="flex flex-wrap gap-2">
                {/* R5 + R10 - Principal / secundario, con icono y tooltip */}
                <Boton variante="primary" icono="➕" title="Añadir una BSO nueva" onClick={abrirCrear}>
                  Nueva BSO
                </Boton>
                <Boton
                  variante="secondary"
                  icono="🔄"
                  title="Volver a cargar el listado desde el servidor"
                  onClick={reintentar}
                  disabled={cargando}
                >
                  Recargar
                </Boton>
              </div>
              <div role="group" aria-label="Modo de vista" className="flex flex-wrap gap-2">
                <Boton
                  variante="secondary"
                  icono="☰"
                  title="Ver las BSO en una tabla"
                  aria-pressed={vista === "tabla"}
                  onClick={() => setVista("tabla")}
                >
                  Tabla
                </Boton>
                <Boton
                  variante="secondary"
                  icono="▦"
                  title="Ver las BSO como tarjetas"
                  aria-pressed={vista === "tarjetas"}
                  onClick={() => setVista("tarjetas")}
                >
                  Tarjetas
                </Boton>
              </div>
            </div>
          </section>

          <section aria-labelledby="zona-listado" className="flex flex-col gap-4 py-4">
            <h2 id="zona-listado" className="text-lg font-bold">Listado</h2>
            {!modalAbierto && avisoError(true)}
            {listado}
          </section>

          <section aria-labelledby="zona-resumen" className="flex flex-col gap-4 py-4">
            <h2 id="zona-resumen" className="text-lg font-bold">Resumen por género</h2>
            <TablaGenerica datos={resumen} columnas={COLUMNAS_RESUMEN} keyExtractor={(fila) => fila.genero} />
          </section>
        </main>

        {/* R2 - Formulario en un modal centrado */}
        <Modal
          abierto={modalAbierto}
          titulo={enEdicion ? "Editar BSO" : "Nueva BSO"}
          onCerrar={cerrarModal}
        >
          <div className="flex flex-col gap-4">
            {avisoError(false)}
            <BSOForm
              inicial={enEdicion ?? undefined}
              guardando={guardando}
              onGuardar={guardar}
              onCancelar={cerrarModal}
            />
          </div>
        </Modal>

        {/* R1 - Diálogo de confirmación antes de borrar */}
        <Modal abierto={bsoABorrar !== null} titulo="Borrar BSO" tamano="sm" onCerrar={cancelarBorrado}>
          <div className="flex flex-col gap-4">
            <p className="text-base">
              ¿Seguro que quieres borrar «<span className="font-bold">{bsoABorrar?.cancion}</span>»? No se
              podrá recuperar
            </p>
            <div className="flex flex-wrap justify-end gap-2 pt-4">
              <Boton variante="secondary" icono="✖" title="Volver sin borrar nada" onClick={cancelarBorrado}>
                Cancelar
              </Boton>
              <Boton variante="danger" icono="🗑️" title="Borrar esta BSO definitivamente" onClick={confirmarBorrado}>
                Borrar
              </Boton>
            </div>
          </div>
        </Modal>
      </>
    );
  }

export default App;
