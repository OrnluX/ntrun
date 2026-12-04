# Registro de maquetas — Architecture Explorer

## ARCHITECTURE-V001 — Industrial Exploded View

- Fecha: 2026-12-04.
- Estado: referencia conceptual seleccionada por el mantenedor; primer prototipo navegable en iteración DESIGN, no aceptado visualmente todavía.
- Original: [architecture-v001-industrial-exploded.svg](mockups/architecture-v001-industrial-exploded.svg), exportado de la propuesta vectorial de ChatGPT y adjuntado por el mantenedor como `descarga(1).svg`. 16268 bytes; viewBox 1000 × 625; SHA-256 `8ebadf90a885f87c61d1e9f5639b311799e9dd4cafce959211fd0fb825d53afe`; blob Git `f6280905023adbbd9871b771a11e13e8f3389908`. Coincide con el original, preservado sin modificación.

## Composición y alcance

Estación de ingeniería Cyberpunk Industrial con tres modos: Componentes (Parser, Execution, Pipelines, OS Interface), Ejecución (ocho trazas educativas seleccionables) y Sistema (modo usuario, interfaces, kernel y hardware). Selector lateral, visualización central, inspector contextual con resumen, código, conceptos y estado, controles de separación, zoom, etiquetas, Blueprint y expansión. Las placas derivan de la geometría y circuitería vectorial de la home aprobada; se amplían y diferencian con símbolos por módulo. No son componentes físicos, crates ni dependencias definitivas. La perspectiva es isométrica fija; Blueprint es una variante de tratamiento visual simplificado, no un motor 3D ni una especificación técnica de circuitos. La rotación libre y las trazas reales quedan pendientes. Entrada escalonada breve y selección con teclado; reproducción de trazas opcional, con parada al finalizar, cambiar modo, ocultar pestaña o abrir diálogos. Movimiento reducido desactiva las animaciones visuales.

## Prototipo

Ruta única: [website/prototypes/architecture/index.html](../../../../../website/prototypes/architecture/index.html). Comparte header, footer, estilos, temas y diálogos con Home y Playground. Navegación Arquitectura y CTA de home llevan a la página; no se rediseña la home. Paneles mobile bajo demanda mediante diálogo que mueve el panel existente. Los ejemplos Rust y trazas son ilustrativos, no código ni resultados del núcleo. Sin dependencias, servidor, build, acceso al host o cambio del roadmap de shell.

Fuentes: [alcance](../../../../project/SCOPE.md), [roadmap](../../../../roadmap/SHELL.md), [ADR-0003](../../../../decisions/ADR-0003-shell-not-terminal-emulator.md), [ADR-0009](../../../../decisions/ADR-0009-native-user-mode-execution.md), [Rust std::process](https://doc.rust-lang.org/stable/std/process/), [Microsoft: User Mode and Kernel Mode](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode), [Brush](https://github.com/reubeno/brush) como referencia de investigación, no dependencia.

## Validación inicial

- Suite de estado y escenarios de Arquitectura ejecutada sobre los blobs de trabajo en V8: 48 aserciones PASS.
- Suite existente de Playground ejecutada sobre el código remoto: 19 aserciones PASS.
- Código exacto de interacción de Arquitectura sobre un doble de DOM: 28 aserciones desktop y 30 mobile PASS (selección, teclado, hover, separación, zoom, etiquetas, Blueprint, pestañas, trazas, reproducción, temas, expansión y paneles).
- Sintaxis JavaScript, identificadores y referencias a controles: PASS.
- Se corrige un error del runtime compartido (`$('dialog').forEach` frente a `$$('dialog').forEach`) que interrumpía la inicialización del observador y el tema recibido por navegación.
- Validación en navegador real y revisión responsive/visual de las tres páginas: NO EJECUTADO; el entorno de ejecución local no puede descargar el repositorio por DNS. Pendiente smoke visual del mantenedor en Chrome/Windows, incluida navegación entre páginas, temas, cierre de diálogos y encuadre de las placas. Las pruebas de DOM simulado no certifican geometría, renderizado, accesibilidad completa ni foco real.
- Shell y laboratorio: NO APLICA en ausencia de paquetes Cargo verificados. No hay stack ni gate web de producción aprobado. Se entrega una iteración de diseño, no una funcionalidad de producto cerrada ni un PASS integral de producción.
