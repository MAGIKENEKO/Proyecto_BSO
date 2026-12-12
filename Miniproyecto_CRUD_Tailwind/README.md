# AppBSO: CRUD de bandas sonoras

Aplicación Vite + React + TypeScript para gestionar bandas sonoras (BSO) de películas y series: listar, buscar, crear, editar y borrar, contra un backend de prueba con json-server. El diseño está hecho con Tailwind CSS siguiendo las reglas de `usabilidad_eneko.md`.

## Estructura

```
├── datos/
│   └── BSO.json                  Datos de json-server (colección "BSO")
├── scripts/
│   └── start-dev.mjs             Arranca Vite y json-server a la vez
├── src/
│   ├── api.ts                    Cliente fetch: GET, POST, PUT y DELETE
│   ├── components/
│   │   ├── BadgeGenero.tsx       Etiqueta de color de cada género
│   │   ├── Boton.tsx             Botón reutilizable (extends ButtonHTMLAttributes)
│   │   ├── BsoCard.tsx           Ficha de una BSO en vista tarjetas
│   │   ├── BsoForm.tsx           Formulario controlado con validación
│   │   ├── BsoRow.tsx            Fila de la tabla
│   │   ├── BsoTable.tsx          Tabla del listado
│   │   ├── Buscador.tsx          Input controlado + onBuscar
│   │   ├── Modal.tsx             Ventana modal para crear y editar
│   │   ├── Spinner.tsx           Indicador de carga
│   │   └── TablaGenerica.tsx     Tabla genérica <T> (resumen por género)
│   ├── App.tsx                   Composición de la pantalla
│   ├── colorGenero.ts            Clases de Tailwind de cada género
│   ├── index.css                 Tailwind, paleta de colores y foco visible
│   ├── tipos.ts                  BSO, NuevaBSO, FilaMinima, Cambios
│   └── main.tsx                  Punto de entrada
├── index.html
├── package.json
├── tsconfig.json
├── usabilidad_eneko.md           Reglas de usabilidad y diseño
└── vite.config.ts
```

## Ejecutar

Con **un solo comando** se arrancan la app y el backend:

```bash
npm install

# app en http://localhost:5175 y backend en http://localhost:3000/BSO
npm run dev
```
