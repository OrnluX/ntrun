# Glosario

Terminología de referencia para el aprendizaje y la documentación. Las definiciones son orientativas, no contratos de NTRUN.

| Término | Significado |
|---|---|
| Shell | Intérprete de comandos y lenguaje de scripting; administra ejecución y entorno. |
| Emulador de terminal | Aplicación que presenta la interfaz de caracteres y gestiona la interacción con sesiones de terminal. |
| REPL | Ciclo de lectura, evaluación e impresión de resultados. |
| Built-in | Comando implementado dentro de la shell. |
| Proceso externo | Programa ejecutado fuera del intérprete como proceso del SO. |
| Lexer / token | Análisis que transforma texto en unidades léxicas. |
| Parser / AST | Análisis sintáctico y representación estructural de una expresión o programa. |
| Quoting | Reglas para interpretar caracteres literales, separadores y expansiones. |
| Expansión | Transformación de expresiones del lenguaje, por ejemplo variables o patrones. |
| Pipeline | Conexión de flujos entre etapas de ejecución. |
| IPC | Comunicación entre procesos. |
| Backpressure | Mecanismo que limita el productor según la capacidad del consumidor. |
| stdin / stdout / stderr | Flujos estándar de entrada, salida y diagnóstico. |
| Código de salida | Estado numérico devuelto por un proceso o comando. |
| Cargo / rustc | Herramienta de paquetes y compilación / compilador de Rust. |
| Crate / paquete / workspace | Unidad de compilación / proyecto descrito por Cargo.toml / conjunto de paquetes administrados conjuntamente. |
| Ownership / borrowing | Modelo de propiedad y préstamo de valores/referencias de Rust. |
| Lifetime | Relación de validez de referencias que Rust verifica según sus reglas de tipos. |
| Stack / heap | Regiones y estrategias de almacenamiento con distintas propiedades de asignación y vida útil. |
| ABI / FFI | Contrato binario de interoperabilidad / interfaz con funciones de otros lenguajes. |
| Handle / file descriptor | Referencias administradas por el SO a recursos, según plataforma. |
| Win32 / POSIX | Familia de interfaces de Windows / estándares de interfaces de sistemas tipo Unix. |
| PE / ELF | Formatos de ejecutables y otros objetos binarios de Windows / sistemas tipo Unix. |
| Kernel / modo usuario | Núcleo privilegiado del SO / contexto de ejecución de aplicaciones con privilegios restringidos. |
| Working set / memoria privada | Páginas residentes de un proceso / memoria comprometida de uso privado; métricas diferentes. |
| ADR | Registro de una decisión arquitectónica y sus motivos. |
| Gate | Conjunto definido de comprobaciones necesarias para aceptar un cambio. |
| Benchmark | Medición bajo una metodología reproducible. |
| Mockup / design system | Representación visual conceptual / conjunto de reglas y componentes reutilizables de diseño. |

Las equivalencias entre sistemas son aproximadas: Win32 no equivale necesariamente a una syscall y los handles no son idénticos a descriptores POSIX. Los términos se ampliarán cuando aparezcan contratos concretos.
