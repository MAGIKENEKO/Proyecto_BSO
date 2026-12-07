import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Tamano = "sm" | "md" | "lg";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;

  tamano?: Tamano;

}

export function Modal({ abierto, titulo, onCerrar, children, tamano = "md" }: ModalProps) {

  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!abierto) return;
    const overflowAnterior = document.body.style.overflow;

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

  if (!abierto) return null;

  return (
    <div>
      <div
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === overlayRef.current) onCerrar();
        }}
      />
      <div>
        <div>
          <h2 style={{ marginTop: 0 }}>{titulo}</h2>
          <button type="button" onClick={onCerrar} aria-label="Cerrar">
            X
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
