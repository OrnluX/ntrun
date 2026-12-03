# Roadmap de la shell

Plan orientativo, no calendario ni especificación contractual. No hay código de producto verificado al 2026-12-02. La fundación se completa antes de iniciar el paquete Cargo con autorización.

| Etapa | Resultado previsto |
|---|---|
| 00 | Entorno validado, paquete binario mínimo sin dependencias externas y línea base inicial. |
| 01 | REPL con prompt elemental, echo, help y exit; EOF y errores tratados. |
| 02 | Lectura y tratamiento seguro de instrucciones con tipos y propiedad de memoria apropiados. |
| 03 | Comandos de rutas y archivos (pwd, cd, ls, cat, mkdir, cp, mv y otros según alcance). |
| 04 | Ejecución externa, argumentos, PATH, entorno, espera y estados de salida. |
| 05 | Lexer, parser, AST, quoting y expansión de un subconjunto Bash documentado. |
| 06 | Pipelines de texto y bytes, redirecciones, cancelación y diseño progresivo de flujos estructurados. |
| 07 | Scripting: variables, funciones, ámbitos y estructuras de control con semántica testeada. |
| 08 | Integración nativa Windows: comandos y módulos de plataforma con permisos y FFI justificados. |
| 09 | Historial, edición de línea, completado, prompt configurable y temas. |
| 10 | Optimización basada en perfiles, presupuestos de regresión y tamaño del binario. |
| 11 | Extensibilidad, datos estructurados avanzados, seguridad, documentación y distribución. |
| 12 | Evaluación de portabilidad a Linux y pruebas de comportamiento comparables. |

Las etapas pueden solaparse según necesidad; no son una promesa de paridad completa con Bash o PowerShell. No introducir crates o workspaces hasta que existan límites reales. Los criterios detallados de aceptación se definirán antes de cada intervención; las pruebas se incorporarán desde el inicio.

## Metas exploratorias de rendimiento

| Métrica | Objetivo preliminar (no medido) |
|---|---|
| Arranque en caliente | Menos de 20 ms. |
| Memoria privada en reposo | Menos de 10 MB. |
| Ejecutable base optimizado | Menos de 5 MB. |
| CPU en reposo | Aproximadamente 0 %. |
| Comando interno trivial | Menos de 1 ms. |
| Servicios residentes propios obligatorios | 0. |

Estas metas deben revisarse con unidades precisas, hardware real, escenarios comparables y alcance funcional equivalente. Separar emulador, intérprete y costes de WSL; medir distribuciones (p50/p95 y otras pertinentes). No comunicar superioridad frente a PowerShell, CMD, Nushell o Bash sin evidencia reproducible. La [metodología inicial de rendimiento](../engineering/PERFORMANCE.md) está definida; los presupuestos definitivos se establecerán con evidencia.

## Proyectos para estudiar

[Brush](https://github.com/reubeno/brush), [uutils/coreutils](https://github.com/uutils/coreutils), [Rust](https://github.com/rust-lang/rust), [windows-rs](https://github.com/microsoft/windows-rs), [Nushell](https://github.com/nushell/nushell), [Reedline](https://github.com/nushell/reedline), [Crossterm](https://github.com/crossterm-rs/crossterm), [PowerShell](https://github.com/PowerShell/PowerShell) y [Hyperfine](https://github.com/sharkdp/hyperfine). Son referencias de investigación: no dependencias aprobadas ni repositorios auditados en esta intervención.
