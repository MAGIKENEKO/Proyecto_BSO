# Notas del análisis de AppBSO (versión sin diseño)

Análisis hecho probando la app en el navegador con las heurísticas de Nielsen (Tema 1-1) y las pautas de diseño (Tema 1-2).

## Preguntas

1. ¿Me avisa antes de borrar? (Nielsen 4 - Prevención de errores)
❌ Al pulsar Borrar la canción se elimina al instante, sin pedir confirmación. Si me equivoco de fila, la pierdo.

2. Al abrir "Nueva BSO", ¿se distingue el modal del resto de la página? (Pauta 4.2 - Ventanas modales)
❌ El "modal" no es una ventana: aparece al final de la página, debajo del resumen por género, fuera de la pantalla. Al pulsar el botón parece que no pasa nada, hay que bajar con la rueda para encontrarlo. Tampoco tapa el resto de la página.

3. Cuando el formulario tiene errores, ¿se ven claros y llaman la atención? (Pauta 5.3 - Color y contraste)
❌ Los mensajes salen en texto negro normal, igual que el resto. No se distinguen de las etiquetas ni se ve a qué campo pertenecen. Además, el lector de pantalla no los anuncia.

4. ¿Hay alguna palabra técnica que un usuario normal no entendería? (Nielsen 5 - Lenguaje del usuario)
⚠️ En general se entiende, pero hay detalles: la columna "#", "Núm.BSO" (abreviatura), "Valoracion media" sin tilde y "¿Original?" en la tabla, que no explica qué significa. Si la API falla sale "Error: Failed to fetch", en inglés y técnico.

5. ¿Se ve claro cuál es el botón más importante? (Pauta 1.1 - Jerarquía)
❌ Todos los botones son iguales (gris del navegador): "Nueva BSO", "Recargar", "Tabla", "Tarjetas", "Editar" y "Borrar" tienen el mismo aspecto. "Borrar" no parece peligroso y "Nueva BSO" no destaca.

6. ¿Los campos del formulario están ordenados y alineados? (Pauta 6.2 - Alineación)
❌ Las etiquetas y los campos van seguidos en la misma línea, cada uno de un ancho distinto, sin un eje común. Cuesta leerlo de arriba a abajo.

7. ¿Se distinguen las zonas de la pantalla: botones, listado y resumen? (Pauta 6.3 - Separación de grupos)
❌ Todo va pegado: el buscador, los botones y la tabla no tienen separación. Solo el título "Resumen por género" separa algo. No hay cabecera que diga dónde estoy.

8. Si apago la API y pulso Recargar, ¿el mensaje me ayuda? (Nielsen 9 - Recuperación de errores)
❌ Sale "Error: Failed to fetch": no dice qué ha pasado ni qué hacer, y empieza por "Error". No hay botón de reintentar junto al mensaje.

9. Con F12 → vista de móvil, ¿la tabla cabe en la pantalla? (Responsive)
❌ No cabe. Se ven solo las primeras columnas; Género, Valoración, Original, Comentario y los botones Editar/Borrar se salen por la derecha. Los textos se parten en muchas líneas.

10. ¿Puedo usar la app solo con el teclado (Tab y Enter)? (Pauta 7 - Accesibilidad)
⚠️ Sí se puede navegar con Tab y el modal se cierra con Esc, pero el contorno del foco es muy fino y casi no se ve. Al abrir el modal el foco no entra en el formulario: se queda en el botón "Nueva BSO". El lector de pantalla no avisa de que se ha abierto una ventana.

## Otros problemas que he visto

- Tipografía (Pauta 5.1): la letra es Times New Roman, que es serif. Los apuntes recomiendan sans-serif en pantalla.
- Iconografía (Pauta 2.1): solo algunos botones tienen icono (➕ ☰ ▦); "Editar", "Borrar" y "Recargar" no.
- Ayuda (Nielsen 10): no hay ningún tooltip.
- Botones de acción (Pauta 6.11): "Guardar" y "Cancelar" quedan a la izquierda, pegados a los campos.

## Lo que ya está bien (hay que mantenerlo)

- ✅ Validación antes de guardar (Nielsen 4): no deja guardar datos incorrectos y dice qué falta.
- ✅ Botón Cancelar y cierre con Esc y X (Nielsen 2 y Pauta 1.4): siempre puedo salir del formulario.
- ✅ Título del modal "Nueva BSO" / "Editar BSO" (Pauta 1.4): sé si estoy creando o editando.
- ✅ Indicador de carga y botón "Guardando…" (Nielsen 1): informa del estado.
- ✅ Todos los campos tienen etiqueta y el comentario tiene contador (Nielsen 6).
- ✅ Mensajes de validación en positivo, sin la palabra "error" (Pauta 5.4).
