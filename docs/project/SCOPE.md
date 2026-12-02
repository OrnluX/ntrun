# Alcance

Este documento establece los límites de producto y las capacidades deseadas. No es una especificación de gramática ni garantiza implementación o compatibilidad total.

## Decisiones de alcance aprobadas

- Núcleo en Rust, estable vigente y edición 2024 mientras sea apropiada; versión exacta de toolchain por verificar al inicializar.
- Windows nativo como primera plataforma, sin dependencia obligatoria de PowerShell, .NET, WSL o servicio residente propio. Linux es una posibilidad futura.
- Sintaxis inspirada en Bash, incorporada progresivamente mediante contratos y pruebas; utilidades Unix y gramática de la shell son conceptos distintos.
- Comenzar con un paquete binario Cargo sin dependencias externas, durante las clases, no como parte de la fundación documental.
- Separación de shell, web y laboratorio. La shell funciona en modo usuario mediante interfaces soportadas por el sistema operativo.

## Capacidades objetivo (no implementadas)

| Área | Capacidades deseadas |
|---|---|
| Ejecución | Procesos externos, argumentos, PATH, directorio actual, entorno y códigos de salida. |
| Lenguaje | Lexer, parser, AST, quoting, expansión, variables, funciones, ámbitos, control de flujo y scripting. |
| Pipelines | Texto, bytes y eventualmente datos estructurados; streaming, redirecciones, cancelación y errores. |
| Archivos | Listar, buscar, leer, copiar, mover, eliminar y consultar metadatos de forma segura. |
| Procesos | Enumerar, crear, esperar, cancelar y gestionar trabajos. |
| Windows | Registro, servicios, permisos, red y WMI/CIM según diseño y seguridad. |
| Datos | JSON, CSV, TOML y otros formatos cuando se justifique. |
| Interacción | Prompt, historial, edición de línea, completado, sugerencias, alias y resaltado. |
| Desarrollo | Uso de Git, Cargo, Docker, WSL, SSH, Node.js y otras herramientas externas. |
| Extensibilidad | Funciones, módulos, perfiles y plugins; interoperabilidad y administración remota sujetas a evaluación. |
| Calidad | Pruebas, benchmarks reproducibles, distribución, documentación y auditorías. |

## Límites

La equivalencia funcional con PowerShell es una aspiración gradual, no soporte de `.ps1`, proveedores o módulos .NET. Un puente opcional a `pwsh` es una idea pendiente. No se exige paridad completa con Bash/POSIX, ni se presupone semántica idéntica de procesos, permisos, rutas o señales entre Windows y Linux.

No se requiere un emulador propio, drivers, código arbitrario en modo kernel, GUI, servidor ni base de datos para comenzar. La web puede simular capacidades sin ejecutar el núcleo nativo; cualquier demostración debe identificarse como tal.

## Decisiones técnicas pendientes

- Subconjunto Bash/POSIX, gramática, quoting, expansión, rutas, errores, resolución de comandos y jobs.
- Sintaxis y semántica de pipelines estructurados y su convivencia con pipes tradicionales.
- Dependencias, módulos definitivos, API de extensiones, interoperabilidad, empaquetado, distribución y arquitecturas soportadas.
- Presupuestos de rendimiento y plataforma de referencia tras mediciones comparables.
- Framework web, tokens visuales, tipografía, logotipo final, animaciones y diseño del prompt.

Los roadmaps de [shell](../roadmap/SHELL.md), [aprendizaje](../roadmap/LEARNING.md) y [web](../roadmap/WEBSITE.md) orientan el avance sin convertir estas capacidades en compromisos de una primera release.
