import { clasesDeGenero } from "../colorGenero.ts";

interface BadgeGeneroProps {
  genero: string;
}

// R15 - Género como badge redondeado con color propio (tabla, tarjetas y resumen)
export function BadgeGenero({ genero }: BadgeGeneroProps) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2 text-base ${clasesDeGenero(genero)}`}>
      {genero}
    </span>
  );
}
