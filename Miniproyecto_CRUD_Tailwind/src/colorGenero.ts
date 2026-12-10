// R15 - Un color distinto y con buen contraste para cada género musical.
// Se usan clases completas de Tailwind (no concatenadas) para que Tailwind las detecte.
export const COLORES_GENERO: Record<string, string> = {
  "banda sonora original": "bg-amber-100 text-amber-900",
  pop: "bg-pink-100 text-pink-800",
  rock: "bg-zinc-800 text-white",
  "electrónica": "bg-cyan-100 text-cyan-900",
  "clásica / orquestal": "bg-indigo-100 text-indigo-800",
  "hip-hop / rap": "bg-orange-100 text-orange-900",
  "jazz / soul": "bg-emerald-100 text-emerald-800",
};

const COLOR_POR_DEFECTO = "bg-slate-200 text-slate-800";

export function clasesDeGenero(genero: string): string {
  return COLORES_GENERO[genero.trim().toLowerCase()] ?? COLOR_POR_DEFECTO;
}
