# Roadmap de aprendizaje

Guía flexible para un desarrollador que conoce programación y tecnologías web y está iniciando Rust y sistemas nativos. No es un curso obligatorio previo a programar ni una lista de etapas ya completadas. Estado al 2026-12-02: estudio inicial, sin evidencia suficiente para certificar una etapa completa.

| Etapa | Aprendizaje | Evidencia orientativa |
|---|---|---|
| 00 | Toolchain, Cargo, rustc, MIR/LLVM, linker, PE/ELF, loader, ABI, CPU. | Primer binario inspeccionado y experimento reproducible. |
| 01 | Tipos, mutabilidad, funciones, bucles, stdin/stdout, buffering y errores. | REPL elemental explicado y probado. |
| 02 | Stack/heap, ownership, borrowing, lifetimes, String/&str, Option y Result. | Experimentos y manejo de entradas sin asignaciones innecesarias justificadas. |
| 03 | Rutas, NTFS, handles, metadatos, I/O, buffers y caché. | Operaciones sobre archivos en fixtures aislados. |
| 04 | PID, hilos, scheduler, entorno, argumentos, códigos de salida, CreateProcessW frente a execve. | Ejecución y observación de procesos hijos. |
| 05 | Tokens, enums, pattern matching, gramática, AST, quoting y expansión. | Parser de un subconjunto formalizado. |
| 06 | Pipes, streams, concurrencia, backpressure, deadlocks y redirecciones. | Experimentos IPC y cancelación. |
| 07 | Ámbitos, funciones, operadores, control de flujo y errores del intérprete. | Scripts y pruebas de semántica. |
| 08 | FFI, ABI, unsafe, UTF-16, tokens de acceso, ACL, registro y servicios. | Experimentos Win32 con invariantes y permisos explícitos. |
| 09 | ANSI/VT, Unicode, anchos, eventos, historial, completado y prompt. | Interacción observada en emulador existente. |
| 10 | Profiling, cachés CPU, localidad, asignaciones, ensamblador, LTO, tamaño y memoria. | Hipótesis contrastadas con mediciones. |
| 11 | Contratos de extensiones, datos estructurados, seguridad, distribución. | Diseño y validación incremental. |
| 12 | POSIX, compilación condicional, permisos, señales e interfaces Linux. | Experimentos comparativos Windows/Linux. |

Cada experimento en `lab/` tendrá un objetivo, hipótesis, procedimiento, entorno, código, resultados observados y conclusiones cuando corresponda. No confundir ejercicios con implementaciones listas para el producto. Seguridad y pruebas acompañan todas las etapas.

## Referencias de estudio

Consultar la versión pertinente al abordar cada tema; estos enlaces son puntos de partida, no afirmaciones de revisión actual ni dependencias elegidas.

- [Rust Book](https://doc.rust-lang.org/book/), [Rust Reference](https://doc.rust-lang.org/reference/), [std](https://doc.rust-lang.org/std/), [Cargo Book](https://doc.rust-lang.org/cargo/), [Rustonomicon](https://doc.rust-lang.org/nomicon/).
- [Microsoft Win32](https://learn.microsoft.com/en-us/windows/win32/), [Sysinternals](https://learn.microsoft.com/en-us/sysinternals/), [GNU Bash Reference Manual](https://www.gnu.org/software/bash/manual/), [Linux man-pages](https://man7.org/linux/man-pages/).
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) y [Compiler Explorer](https://godbolt.org/).

Herramientas candidatas: rustup, rustc, Cargo, rustfmt, Clippy, rust-analyzer, Miri cuando sea compatible; Process Monitor, Process Explorer, VMMap, WinDbg, WPR/WPA; strace, readelf, objdump, perf y Hyperfine según plataforma. No asumir disponibilidad de contadores de hardware en WSL.
