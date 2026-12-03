# Registro de maquetas — Terminal Playground

## PLAYGROUND-V001 — Industrial Matrix Workstation

- Estado: composición conceptual aprobada por el mantenedor; primer prototipo navegable en exploración DESIGN.
- Fecha: 2026-12-03.
- Referencia original: [playground-v001-industrial-matrix.svg](mockups/playground-v001-industrial-matrix.svg), wireframe vectorial exportado por el mantenedor desde la propuesta de ChatGPT. Nombre original `descarga.svg`, 8959 bytes, viewBox 900 × 560, SHA-256 `871b794ba6edc6822f58e01e8d824031b96aa41a68a221a9ad0e14cebc1c23a8`, blob Git `c0450ebdff8be5463df22606d112be2071ed1a53`. Conservado sin modificaciones.
- La última recreación rasterizada (generación `2805b15e-f751-466d-85c4-3d21afc65c0a`, PNG `terminal_playground_ntrun_en_español.png`) sirve como referencia complementaria de alta fidelidad; incorporación del PNG original pendiente por limitación de transferencia de bytes. No sustituirlo por una recreación.

## Composición aceptada

Estación de trabajo angular de tres columnas: árbol de archivos a la izquierda, terminal central dominante y herramientas a la derecha (comandos, ejemplos, desafíos y sesión). Encabezado compacto, barra de espacio de trabajo y barra de estado. Verde Matrix inicial, cinco temas globales y color personalizado; grilla sutil y superficies oscuras. Reutilizar el header/footer aprobados de la home; no copiar su markup ni rediseñarlos. Adaptación mobile con terminal dominante y paneles secundarios bajo demanda. El alcance progresivo aprobado distingue simulación inicial, escenarios adicionales, desafíos comprobables, pipelines e inspector del intérprete futuros.

## Prototipo de trabajo

Ruta única: [website/prototypes/playground/index.html](../../../../../website/prototypes/playground/index.html). No hay framework ni build. El header/footer, diálogo de temas, navegación, estilos y lógica existente se extraen a `website/prototypes/shared/` con rutas relativas compatibles con apertura directa. El prototipo de home mantiene su composición y assets; el acceso Playground del header y la tarjeta navegan a la página. El tema aplicado viaja en los enlaces entre páginas sin almacenamiento local obligatorio. La maqueta no ejecuta la shell real.

Primera iteración: proyecto Rust ficticio, explorador sincronizado con una única fuente de estado en memoria, visor de archivos, comandos básicos, historial, autocompletado simple, búsqueda, ejemplos insertables, paneles ocultables, diálogo inferior mobile que mueve el mismo panel (sin duplicar estado), reinicio y temas. Las operaciones modifican exclusivamente archivos virtuales; no hay acceso al host ni evaluación de código. Desafíos son conceptuales; múltiples entornos, pipelines, redimensionamiento, inspector, edición avanzada y validación automática quedan pendientes. Los nombres de archivos y contenidos no representan el núcleo real.

Validación: pruebas de comportamiento de la unidad workspace ejecutadas en JavaScript en el entorno de herramientas (19 comprobaciones); comprobación estática del alcance, rutas, extracción de chrome y preservación del SVG por SHA de blob. Se comprobó adicionalmente el código de interacción exacto con un doble de DOM en JavaScript: 19 aserciones de escritorio y 20 mobile (estado de paneles, árbol, comandos, historial, búsqueda, pestañas, visor, cambio de tema y apertura/cierre de paneles). No es un navegador real. El entorno local no dispone de los archivos remotos completos por restricciones de red; smoke visual y de integración en Chrome/Windows pendiente. No hay gate web de producción aprobado. No afirmar aceptación visual o funcional integral hasta verificar ambas páginas.
