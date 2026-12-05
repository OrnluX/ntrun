# NTRUN — Website

Sitio público de NTRUN en español, concebido como actividad creativa paralela al desarrollo de la shell. Su dirección visual es Cyberpunk Industrial con influencia Matrix y predominio verde neón.

## Estado

La fundación de diseño está cerrada y la [maqueta HOME-V001](../docs/design/website/pages/home/mockups/home-v001-industrial-green.png) es la referencia visual seleccionada. Todavía no hay framework, frontend de producción implementado ni instrucciones de build o despliegue. El [prototipo navegable de trabajo](prototypes/home/index.html) es una referencia de diseño, independiente del futuro frontend. Abrir localmente en un navegador, sin instalación ni build; mantener el subdirectorio `assets/` junto al HTML. La composición de la home se encuentra aceptada en alcance DESIGN desde el 2026-12-03. Incluye fondos WebP, canvas Matrix, terminal simulada, arquitectura y rendimiento animados, temas globales y diálogos compartidos. Las iteraciones modifican esta misma ruta y se conservan en Git; solo se crean variantes independientes cuando se exploran alternativas sustancialmente diferentes. Consultar el registro de maquetas para procedencia, historial y validación.

Las experiencias previstas incluyen terminal simulada, visualización de arquitectura, laboratorio de rendimiento, temas, documentación y diario de desarrollo. Se pueden explorar como demostraciones del prototipo, no como funcionalidades de producción. Las cifras de la maqueta son ilustrativas; las demostraciones y mediciones reales deberán distinguirse explícitamente.

## Continuidad

Consultar la [documentación de diseño](../docs/design/README.md), el [registro de maquetas](../docs/design/website/pages/home/MOCKUPS.md), el [roadmap web](../docs/roadmap/WEBSITE.md) y [AGENTS.md](AGENTS.md). La continuidad visual puede avanzar con páginas internas elegidas por el mantenedor, reutilizando la home aprobada como base. W01/W02 mantienen pendientes de especificación y validación; consultar el cierre en dirección artística. La selección del stack permanece pendiente.

El sitio no es una dependencia de compilación ni ejecución del núcleo.

## Terminal Playground

Abrir [el prototipo navegable](prototypes/playground/index.html) directamente en el navegador o desde la home. `prototypes/shared/` contiene la única fuente de markup del header/footer y diálogos, estilos y comportamiento compartidos. No mover los archivos de forma aislada: conservan rutas relativas a los assets de home. La simulación usa un sistema de archivos virtual en memoria, sin acceso al host. Pruebas de unidad opcionales con Node instalado: `node website/prototypes/playground/tests/workspace.test.cjs` desde la raíz. No es requisito de apertura ni dependencia de producción. Véase el [registro de diseño](../docs/design/website/pages/playground/MOCKUPS.md).

## Architecture Explorer

Abrir [el prototipo navegable](prototypes/architecture/index.html) directamente o desde la navegación común. Tres modos educativos con inspector contextual y controles de visualización. No ejecuta NTRUN ni el sistema anfitrión. Pruebas de estado: `node website/prototypes/architecture/tests/model.test.cjs`. Véase el [registro de diseño](../docs/design/website/pages/architecture/MOCKUPS.md).

## Performance Lab

Abrir [el prototipo navegable](prototypes/performance/index.html) directamente o desde Rendimiento en el header y Laboratorio de rendimiento en la home. El enlace Ver método abre la vista metodológica. Cuatro vistas, configuración de métricas, escenarios y shells, inspector bajo demanda, ficha de referencia y protocolo reproducible. Todos los resultados están ausentes; las metas exploratorias se distinguen de los datos medidos. El modelo no define aún un contrato de importación ni ejecuta herramientas del sistema. Comparte temas, navegación, header, footer y diálogo de temas; conserva apertura mediante `file://`. La lluvia Matrix se desactiva en esta estación. Pruebas de estado: `node website/prototypes/performance/tests/model.test.cjs`. Véase el [registro de diseño](../docs/design/website/pages/performance/MOCKUPS.md) para alcance, evidencia y pendientes.
