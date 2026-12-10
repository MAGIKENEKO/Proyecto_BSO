- Aplica etiquetas de diseño al proyecto de esta carpeta mediante la última versión de TailWindCSS.
Aplica las siguientes reglas de usabilidad y pautas de diseño:

## A) Problemas detectados en el análisis

- R1 (Nielsen 4 - Prevención de errores / Pauta 4.3 - Diálogos positivos): RECHAZA borrar una BSO al instante, en su lugar IMPÓN un diálogo de confirmación con el nombre de la canción: "¿Seguro que quieres borrar «nombre»? No se podrá recuperar", con los botones "Cancelar" y "Borrar".

- R2 (Pauta 4.2 - Ventanas modales / Pauta 1.4 - Navegabilidad / Pauta 7 - Accesibilidad): RECHAZA que el formulario aparezca al final de la página, en su lugar IMPÓN un modal centrado en pantalla, sobre un fondo oscuro semitransparente que tape la página, con su título ("Nueva BSO" o "Editar BSO") bien visible arriba, con role="dialog" y aria-modal, y con el foco puesto en el primer campo al abrirse.

- R3 (Pauta 5.3 - Color y contraste / Nielsen 9 / Pauta 7 - Accesibilidad): RECHAZA mensajes de validación en texto normal, en su lugar IMPÓN mensajes en rojo, en tamaño pequeño, justo debajo del campo al que pertenecen, con borde rojo en ese campo y role="alert" para que el lector de pantalla los anuncie. Mantén el texto actual de los mensajes, porque ya está redactado en positivo.

- R4 (Nielsen 5 - Lenguaje del usuario / Nielsen 9 - Recuperación de errores / Pauta 5.4 - Redacción): RECHAZA abreviaturas, símbolos sueltos, textos sin tilde y mensajes técnicos como "Error: Failed to fetch", en su lugar IMPÓN textos completos y correctos ("Nº" en vez de "#", "Número de BSO" en vez de "Núm.BSO", "Valoración media" con tilde, "Creada para la obra" en vez de "¿Original?") y, si falla la conexión, un aviso claro como "No se ha podido conectar con el servidor. Comprueba que está en marcha y vuelve a intentarlo", con un botón "Reintentar" al lado.

- R5 (Pauta 1.1 - Jerarquía / Pauta 6.10 - Semántica de botones / Nielsen 1 - Visibilidad del estado): RECHAZA que todos los botones tengan el mismo aspecto, en su lugar IMPÓN tres niveles: principal ("Nueva BSO" y "Guardar") en color de acento y relleno; secundario ("Recargar", "Cancelar", "Tabla", "Tarjetas", "Editar") con borde y fondo transparente; peligroso ("Borrar") en rojo. Todos con hover, transición de color y aspecto atenuado cuando estén deshabilitados, y un spinner animado con role="status" mientras se carga.

- R6 (Pauta 6.2 - Alineación / Pauta 1.3 - Relación entre elementos / Pauta 6.11 - Botones de acción): RECHAZA etiquetas y campos seguidos en la misma línea, en su lugar IMPÓN cada etiqueta encima de su campo, alineada a la izquierda, todos los campos del mismo ancho en una rejilla de 1 columna en móvil y 2 en escritorio, y los botones "Guardar" y "Cancelar" agrupados abajo a la derecha, separados de los campos.

- R7 (Pauta 6.3 - Separación de grupos / Pauta 1.4 - Navegabilidad): RECHAZA que buscador, botones, listado y resumen vayan pegados, en su lugar IMPÓN una cabecera fija con el nombre "AppBSO", y debajo zonas separadas con espaciado y un encabezado en negrita: barra de acciones, listado y resumen por género. Usa espacio en blanco para separar, no marcos con bordes.

- R8 (Responsive): RECHAZA que la tabla se salga de la pantalla en móvil y que las tarjetas vayan siempre en una columna, en su lugar IMPÓN un contenedor con scroll horizontal para la tabla, una barra de acciones que salte a varias líneas cuando no haya espacio y una rejilla de tarjetas de 1 columna en móvil, 2 en tablet y 3 en escritorio.

- R9 (Pauta 7 - Accesibilidad / Pauta 6.8 - Orden de tabulación): RECHAZA un foco de teclado casi invisible, en su lugar IMPÓN un contorno grueso del color de acento al navegar con Tab y scope="col" en las cabeceras de las tablas.

- R10 (Pauta 2.1 - Iconografía / Nielsen 2 / Nielsen 10 - Ayuda): RECHAZA botones con icono y otros sin él, y botones sin ninguna explicación, en su lugar IMPÓN un icono simple en todos los botones de acción (➕ Nueva BSO, 🔄 Recargar, ✏️ Editar, 🗑️ Borrar) y un tooltip (atributo title) en cada uno que describa lo que hace, por ejemplo "Borrar esta BSO".

## B) Decisiones de diseño

- R11 (Pauta 5.6 - Psicología del color / Consistencia): RECHAZA colores sueltos distintos en cada componente, en su lugar IMPÓN una paleta de color clave: fondo #F8FAFC, tarjetas y tablas #FFFFFF, texto #1E293B y acento morado #7C3AED, que transmite música y creatividad. Úsala en toda la aplicación.

- R12 (Pauta 5.1, 5.2 y 5.3 - Tipografía y negritas): RECHAZA la fuente Times New Roman (serif), muchos tamaños de letra y negritas por todas partes, en su lugar IMPÓN una única fuente sans-serif con solo tres tamaños (título de la app, encabezados de zona y texto normal) y negrita solo en títulos y en el nombre de la canción.

- R13 (Pauta 6.5 y 6.6 - Bordes y separación de controles): RECHAZA márgenes y separaciones al azar, en su lugar IMPÓN una escala fija de espaciado de Tailwind (gap-2, gap-4, p-4, p-6) y un borde invisible alrededor del contenido con un ancho máximo centrado.

- R14 (Pauta 1.1 - Jerarquía / Nielsen 5 - Mundo real / dominio BSO): RECHAZA tarjetas donde todo pesa igual, en su lugar IMPÓN en cada tarjeta el nombre de la canción grande y en negrita, debajo la película o serie con un icono 🎬 si es película o 📺 si es serie, la puntuación con una estrella ★ y en verde cuando sea mayor que 9, y el resto de datos en texto pequeño y gris.

- R15 (Pauta 5.6 - Color / dominio BSO): RECHAZA el género como texto plano, en su lugar IMPÓN un badge redondeado con un color distinto para cada género y buen contraste, tanto en la tabla como en las tarjetas.

## C) Lo que hay que mantener

- R16 (Funcionalidad): RECHAZA cambiar la lógica, los datos, la API o la validación, en su lugar IMPÓN solo cambios visuales y de accesibilidad: el CRUD, el buscador, localStorage y la validación tienen que seguir funcionando igual.
