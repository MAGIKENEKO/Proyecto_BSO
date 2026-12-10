import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

type Tamano = "sm" | "md" | "lg";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;

  tamano?: Tamano;

}

const ANCHOS: Record<Tamano, string> = {
  sm: "max-w-md",
  md: "max-w-2xl",
  lg: "max-w-4xl",
};

export function Modal({ abierto, titulo, onCerrar, children, tamano = "md" }: ModalProps) {

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contenidoRef = useRef<HTMLDivElement | null>(null);
  const idTitulo = useId();

  // R2 - Bloquea el scroll de la página mientras el modal está abierto
  useEffect(() => {
    if (!abierto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    function teclaEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onCerrar();
    }
    window.addEventListener("keydown", teclaEsc);
    return () => window.removeEventListener("keydown", teclaEsc);
  }, [abierto, onCerrar]);

  // R2 + R9 - Al abrirse, el foco va al primer campo (o al primer botón si no hay campos)
  useEffect(() => {
    if (!abierto) return;
    const contenido = contenidoRef.current;
    if (!contenido) return;
    const primero =
      contenido.querySelector<HTMLElement>("input, select, textarea") ??
      contenido.querySelector<HTMLElement>("button");
    primero?.focus();
  }, [abierto]);

  if (!abierto) return null;

  return (
    // R2 - Fondo oscuro semitransparente que tapa toda la página
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onCerrar();
      }}
    >
      {/* R2 - Ventana centrada con role="dialog" y aria-modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        className={`flex max-h-full w-full ${ANCHOS[tamano]} flex-col gap-4 overflow-y-auto rounded-xl bg-superficie p-6 shadow-xl`}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id={idTitulo} className="text-lg font-bold">{titulo}</h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            title="Cerrar esta ventana sin guardar"
            className="rounded-lg px-4 py-2 text-base text-slate-500 transition-colors hover:bg-slate-100 hover:text-texto"
          >
            ✕
          </button>
        </div>

        <div ref={contenidoRef}>{children}</div>
      </div>
    </div>
  );
}
