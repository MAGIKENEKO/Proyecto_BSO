import { useEffect, useMemo, useRef, useState } from "react";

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
const COLUMNAS_RESUMEN: Columna<ResumenGenero>[] = [
  { key: "genero", titulo: "Género", render: (fila) => fila.genero.toUpperCase() },
  { key: "total", titulo: "Núm.BSO" },
  { key: "media", titulo: "Valoracion media", render: (fila) => fila.media > 9 ? (
        <span style={{ color: "green" , fontWeight: "bold" }}>{fila.media.toFixed(2)}</span>
      ) : (
        fila.media.toFixed(1)
      )}];

  function App() {
    const [bso, setBso] = useState<BSO[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [recargar, setRecargar] = useState(0);

    const [busqueda, setBusqueda] = useState("");
    const [busquedaDebounced, setBusquedaDebounced] = useState<string>(
      () => localStorage.getItem("busquedaPeliculas") ?? ""
    );
    const timerRef = useRef<number | null>(null);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [enEdicion, setEnEdicion] = useState<BSO | null>(null);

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
            setError(err.message);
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
      localStorage.setItem("busquedaPeliculas", busquedaDebounced);
    }, [busquedaDebounced]);

    const visibles = useMemo(() =>
        bso.filter((p) => {
          const texto = busquedaDebounced.toLowerCase();
          return p.cancion.toLowerCase().includes(texto) || p.genero.toLowerCase().includes(texto);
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
        setError((err as Error).message);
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
        setError((err as Error).message);
      }
    };

    return (
      <main style={{ fontFamily: "sans-serif", padding: "1rem" }}>
        <h1>AppBSO</h1>
        <div>
          <Buscador onBuscar={setBusqueda} />
          <Boton variante="primary" icono="➕" onClick={abrirCrear}>
            Nueva BSO
          </Boton>
          <Boton variante="secondary" onClick={() => setRecargar((n) => n+1)} disabled={cargando}>
            Recargar
          </Boton>
          <Boton variante={vista === "tabla" ? "primary" : "ghost"} icono="☰" onClick={() => setVista("tabla")}>
            &nbsp;Tabla
          </Boton>
          <Boton
            variante={vista === "tarjetas" ? "primary" : "ghost"}
            icono="▦"
            onClick={() => setVista("tarjetas")}
          >
            &nbsp;Tarjetas
          </Boton>
        </div>

        {error && <p>Error: {error}</p>}

        {cargando ? (
          <Spinner />
        ) : visibles.length === 0 ? (
          <p>No hay películas que coincidan con «{busqueda}».</p>
        ) : vista === "tabla" ? (
          <BSOTable bsoS={visibles} onEditar={abrirEditar} onBorrar={borrar} />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1rem",
            }}
          >
            {visibles.map((pelicula) => (
              <BSOCard
                key={pelicula.id}
                bso={pelicula}
                onEditar={abrirEditar}
                onBorrar={borrar}
              />
            ))}
          </div>
        )}

        <h2>Resumen por género</h2>
        <TablaGenerica datos={resumen} columnas={COLUMNAS_RESUMEN} keyExtractor={(fila) => fila.genero} />

        <Modal
          abierto={modalAbierto}
          titulo={enEdicion ? "Editar película" : "Nueva película"}
          onCerrar={cerrarModal}
        >
          <BSOForm
            inicial={enEdicion ?? undefined}
            guardando={guardando}
            onGuardar={guardar}
            onCancelar={cerrarModal}
          />
        </Modal>
      </main>
    );
  }

export default App;
