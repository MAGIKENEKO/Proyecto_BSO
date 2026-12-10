interface SpinnerProps {
  texto?: string;
  /** Versión pequeña para usar dentro de los botones */
  pequeno?: boolean;
}

// R5 - Spinner animado con role="status" mientras se carga
export function Spinner({ texto = "Cargando…", pequeno = false }: SpinnerProps) {
  if (pequeno) {
    return (
      <span role="status" className="inline-flex items-center">
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
        <span className="sr-only">{texto}</span>
      </span>
    );
  }

  return (
    <div role="status" className="flex flex-col items-center gap-4 p-6">
      <span
        aria-hidden="true"
        className="size-12 animate-spin rounded-full border-4 border-acento border-t-transparent"
      />
      <span className="text-base">{texto}</span>
    </div>
  );
}
