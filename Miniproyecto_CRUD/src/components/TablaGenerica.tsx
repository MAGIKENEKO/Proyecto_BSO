import type { CSSProperties, ReactNode } from "react";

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
    return <div >No hay datos disponibles</div>;
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {columnas.map((col) => (
            <th key={String(col.key)}>{col.titulo}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {datos.map((item) => (
          <tr key={keyExtractor(item)}>
            {columnas.map((col) => (
              <td key={String(col.key)}>
                {col.render ? col.render(item) : String(item[col.key as keyof T] ?? "")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

