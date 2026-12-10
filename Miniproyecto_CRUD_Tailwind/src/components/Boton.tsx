import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Spinner } from "./Spinner.tsx";

// R5 - Tres niveles de botón: principal, secundario y peligroso
type Variante = "primary" | "secondary" | "danger";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante;
  icono?: ReactNode;
  cargando?: boolean;
}

// R13 - Espaciado fijo en todos los botones (px-4 py-2)
const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-base " +
  "transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";

// R5 + R11 - Colores de la paleta; el hover solo se aplica si el botón está habilitado
const VARIANTES: Record<Variante, string> = {
  primary: "border-acento bg-acento text-white enabled:hover:border-acento-oscuro enabled:hover:bg-acento-oscuro",
  secondary:
    "border-acento bg-transparent text-acento enabled:hover:bg-violet-50 aria-pressed:bg-violet-100",
  danger: "border-red-600 bg-red-600 text-white enabled:hover:border-red-700 enabled:hover:bg-red-700",
};

export function Boton({
  children,
  variante = "primary",
  icono,
  cargando = false,
  disabled,
  type = "button",
  className = "",
  ...props
}: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      className={`${BASE} ${VARIANTES[variante]} ${className}`}
      {...props}
    >
      {cargando ? <Spinner pequeno /> : icono && <span aria-hidden="true">{icono}</span>}
      {children}
    </button>
  );
}
