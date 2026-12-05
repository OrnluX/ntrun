# Roadmap del sitio web

Actividad recreativa paralela al aprendizaje. No requiere que el núcleo de la shell esté implementado. Estado al 2026-12-03: composición principal de la home navegable aceptada en modo DESIGN; sin frontend de producción ni framework seleccionados.

## Dirección aprobada

Sitio en español, estética Cyberpunk Industrial con influencia Matrix, predominio verde neón sobre superficies oscuras. Conservar la maqueta seleccionada como referencia principal, sin tratarla como especificación de tokens, textos finales, animaciones o rendimiento. La [fundación de diseño](../design/README.md) contiene la dirección artística y el registro visual; W00 está cerrada en alcance de fundación visual: el PNG original fue incorporado y su integridad Git verificada.

## Plan propuesto

| Etapa | Entregable orientativo |
|---|---|
| W00 | Fundación de diseño: registrar maqueta seleccionada, referencias y procedencia; definir criterios visuales. |
| W01 | Identidad, tipografía, paleta, tokens, estructura y componentes base; decisiones pendientes de aprobación. |
| W02 | Especificación de home, responsive, interacción y accesibilidad; prototipos. |
| W03 | Selección justificada del stack e implementación independiente del núcleo. |
| W04 | Playground de terminal simulada y Theme Playground. |
| W05 | Visualización de arquitectura y Performance Lab con metodología y mediciones reales cuando estén disponibles. |
| W06 | Documentación pública, roadmap, diario de desarrollo y preguntas frecuentes. |
| W07 | Distribución/descargas, releases y publicación cuando exista un producto verificable. |
| W08 | Validación de rendimiento web, accesibilidad, regresiones y mantenimiento continuo. |

La numeración W es una propuesta de organización, no etapas ya aprobadas como secuencia rígida. La terminal interactiva, Matrix rain ambiental, arquitectura interactiva, Performance Lab, Theme Playground y Dev Log fueron aceptados como ideas de producto web y cuentan con demostraciones en la maqueta, no implementaciones de producción. El contenido público puede distinguir entre disponible, experimental y planificado; no inventar cifras, comandos soportados ni enlaces de descarga.

## Continuidad de diseño

La iteración creativa de la home queda cerrada en alcance de prototipo, con aceptación del mantenedor. Consultar el [cierre de dirección artística](../design/ART_DIRECTION.md#cierre-de-la-iteración-de-home--2026-12-03). W01 y W02 continúan abiertos para sistematización de tokens/componentes, especificaciones y validación responsive y de accesibilidad. Se puede avanzar en el diseño de páginas internas a partir de esta base, empezando por la que el mantenedor elija; no implica adelantar su implementación de producción ni seleccionar stack. Mantener el desarrollo de la shell independiente.

Al 2026-12-05, la exploración DESIGN incorpora cuatro prototipos navegables: Home (composición aceptada), [Terminal Playground](../design/website/pages/playground/MOCKUPS.md), [Architecture Explorer](../design/website/pages/architecture/MOCKUPS.md) y [Performance Lab](../design/website/pages/performance/MOCKUPS.md). Las páginas internas mantienen pendiente la aceptación visual de sus iteraciones. Performance Lab no contiene mediciones: espera la línea base de la shell y no adelanta contratos de importación ni implementación de producción.

## Referencias aportadas

Consultar el [registro canónico de referencias visuales](../design/REFERENCES.md). No son dependencias ni autorizaciones de reutilización.

Preservar independencia de builds y evitar introducir dependencias web en la shell. Las páginas de arquitectura y rendimiento deben consumir datos reales o declarar explícitamente su carácter ilustrativo. La web debe reflejar la filosofía de ligereza del producto sin prometer métricas aún no medidas.
