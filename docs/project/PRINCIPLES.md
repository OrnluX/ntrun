# Principios de ingeniería y aprendizaje

## Ingeniería

1. **Corrección y seguridad antes que velocidad aparente.** Preservar semántica, permisos, privacidad, manejo de errores y recursos. Evitar elevación automática y operaciones ambiguas o destructivas; aislar pruebas. Encapsular `unsafe` y documentar invariantes cuando sea necesario.
2. **Simplicidad y complejidad progresiva.** Comenzar pequeño; incorporar módulos, crates, dependencias, cachés y concurrencia por necesidades demostrables. No crear abstracciones o servicios residentes por anticipación.
3. **Medir antes de afirmar.** Establecer líneas base, perfiles y escenarios equivalentes antes de optimizar; registrar hardware, SO, toolchain, configuración, versión y metodología. Distinguir arranque frío/caliente, memoria privada/working set, proceso anfitrión/intérprete y coste de WSL. Las metas exploratorias del núcleo (no resultados) están en el [roadmap de shell](../roadmap/SHELL.md).
4. **Responsabilidades claras.** Separar interfaz interactiva, lenguaje, ejecución y plataforma cuando las funcionalidades lo requieran. Mantener la web y el laboratorio independientes del binario final.
5. **Validación proporcional.** Formato, análisis estático, tests, compilación y mediciones según etapa. No simular un PASS si la prueba no se realizó. Seguridad, Unicode, quoting, I/O, accesibilidad y regresiones se incorporan según riesgo.
6. **Fuentes y trazabilidad.** Consultar documentación oficial vigente y proyectos comparables, verificar versiones y licencias. Mantener decisiones, especificaciones, evidencia y planes separados; reportar limitaciones.

## Aprendizaje

Aprender antes de abstraer; comprender antes de optimizar. Enseñar desde los conocimientos existentes de programación y web, sin asumir experiencia en Rust, ABI, FFI o internals de Windows. Introducir conceptos al utilizarlos, con explicaciones de qué sucede en las capas inferiores y qué detalles dependen de la plataforma.

Ciclo sugerido: objetivo concreto → conceptos nuevos → investigación → diseño y ejercicio → código del mantenedor → revisión → experimento y validación → conclusiones. Usar pistas progresivas y no resolver automáticamente ejercicios. Los experimentos viven en `lab/` y no introducen dependencias en el producto.

## Diseño y comunicación

Estética Cyberpunk Industrial con acento verde, legibilidad y accesibilidad. Evitar efectos permanentes costosos en la shell, respetar la salida no interactiva y no contaminar pipelines con decoración. En web, preservar contenido aprobado, reducir movimiento cuando corresponda y distinguir simulaciones de características reales. Verificar licencias de recursos externos antes de redistribuirlos.

La autoridad, los modos de colaboración y las reglas de Git se rigen por [AGENTS.md](../../AGENTS.md). La metodología inicial de gates, benchmarks y releases se encuentra en los [estándares de ingeniería](../engineering/README.md).
