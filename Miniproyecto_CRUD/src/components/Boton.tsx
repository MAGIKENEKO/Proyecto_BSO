import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

type Variante = "primary" | "secondary" | "danger" | "exito" | "ghost";
type Tamano = "sm" | "md" | "lg";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante;
  tamano?: Tamano;
  icono?: ReactNode;
  cargando?: boolean;
}

export function Boton({children, variante = "primary", tamano = "md", icono, cargando = false, disabled, type = "button", style, ...props}: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      {...props}
    >
      {cargando ? "Cargando…" : icono}
      {children}
    </button>
  );
}

