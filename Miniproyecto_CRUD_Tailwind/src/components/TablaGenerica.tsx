import type { ReactNode } from "react";

export interface Columna<T> {
  key: keyof T | string;
  titulo: string;
  render?: (item: T) => ReactNode;

}

interface TablaProps<T> {
  datos: T[];
  columnas: Columna<T>[];
  keyExtractor: (item: T) => string | number;

}

export function TablaGenerica<T extends Record<string, any>>({datos,columnas, keyExtractor}: TablaProps<T>) {
  if (datos.length === 0) {
    return <p className="text-sm text-slate-500">No hay datos disponibles</p>;
  }

  // R8 - Scroll horizontal en pantallas estrechas / R11 - Tabla en blanco
  return (
    <div className="overflow-x-auto rounded-xl bg-superficie shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-violet-50">
          <tr>
            {columnas.map((col) => (
              // R9 - scope="col" en las cabeceras
              <th key={String(col.key)} scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
                {col.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {datos.map((item) => (
            <tr key={keyExtractor(item)} className="border-t border-slate-200">
              {columnas.map((col) => (
                <td key={String(col.key)} className="px-4 py-2">
                  {col.render ? col.render(item) : String(item[col.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
