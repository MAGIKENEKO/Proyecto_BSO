# AppBSO: CRUD de bandas sonoras

Aplicación Vite + React + TypeScript para gestionar bandas sonoras (BSO) de películas y series: listar, buscar, crear, editar y borrar, contra un backend de prueba con json-server.

## Estructura

```
├── BSO.json                      Datos de json-server (colección "BSO")
├── src/
│   ├── api.ts                    Cliente fetch: GET, POST, PUT y DELETE
│   ├── components/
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
│   ├── tipos.ts                  BSO, NuevaBSO, FilaMinima, Cambios
│   └── main.tsx                  Punto de entrada
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Ejecutar

Hacen falta **dos terminales**:

```bash
npm install

# terminal 1: backend en http://localhost:3000/BSO
npm run api

# terminal 2: app en http://localhost:5175
npm run dev
```
