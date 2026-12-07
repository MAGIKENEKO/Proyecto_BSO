interface SpinnerProps {
  texto?: string;
}

export function Spinner({ texto = "Cargando..." }: SpinnerProps) {
  return(
  <div role="status">
    <img src="/assets/loading.gif" alt="" aria-hidden="true" width={128} height={96} />
    <span>{texto}</span>
  </div>
  );
}

