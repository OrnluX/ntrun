# AGENTS.md — Shell

Aplicar primero `../AGENTS.md`. Este archivo complementa las reglas generales para el producto nativo de NTRUN.

## 1. Aprendizaje y alcance

El mantenedor tiene experiencia en programación web (principalmente JavaScript y PHP), pero está aprendiendo Rust y programación de sistemas nativa en Windows. No repetir fundamentos generales ya dominados; profundizar en los conceptos nuevos. En `LEARNING`, definir un objetivo pequeño, explicar los mecanismos, plantear un ejercicio, revisar el código escrito por el usuario y ofrecer pistas progresivas. Entregar soluciones completas solo si las solicita. En `IMPLEMENTATION`, respetar el alcance autorizado y explicar las decisiones relevantes.

Relacionar Rust con memoria, compilación, ABI, APIs del sistema operativo, kernel y hardware cuando aporte valor. Distinguir simplificaciones didácticas de garantías del lenguaje y detalles de implementación. No atribuir a una API pública una llamada al kernel ni acceso al hardware sin evidencia.

## 2. Arquitectura y lenguaje

- Comenzar con un paquete Cargo binario mínimo, sin dependencias externas inicialmente; no inicializarlo antes de la etapa educativa autorizada. Usar Rust estable y edición 2024 como punto de partida, verificando toolchain y compatibilidad.
- Introducir módulos, biblioteca interna o workspace solo cuando existan responsabilidades reales y una decisión aprobada. Respetar las convenciones de Cargo (`src/`, `tests/`, `benches/`, `examples/`).
- Separar progresivamente REPL, lexer, parser/AST, expansión, evaluación, ejecución, entorno, pipelines y plataforma, sin tratar la arquitectura objetivo como implementación existente.
- Priorizar Windows nativo en modo usuario. No exigir PowerShell, .NET, WSL ni servicios residentes propios para el núcleo. Mantener la portabilidad futura sin construir abstracciones innecesarias.
- Documentar el subconjunto de Bash soportado y las divergencias de Windows. Distinguir gramática de shell de utilidades externas como `ls`, `grep` y `cat`. No prometer compatibilidad total con Bash, POSIX ni scripts de PowerShell.
- Las extensiones de datos estructurados, plugins y administración remota requieren diseño y aprobación específicos.

## 3. Rust y seguridad

Usar Rust seguro por defecto. Modelar fallos recuperables con `Result` y ausencias con `Option`; no ocultar errores. Evitar `unwrap`, `expect`, panics y accesos potencialmente inválidos en rutas de ejecución que procesan entradas no confiables; justificar excepciones e invariantes. En tests o ejercicios didácticos pueden emplearse de manera explícita y contextual.

Preferir ownership y borrowing comprensibles; no clonar para silenciar al compilador sin analizar el coste y la semántica. No imponer lifetimes, traits, generics o concurrencia donde no se necesitan. Mantener nombres claros, formato rustfmt y comentarios que expliquen decisiones o invariantes, no lo evidente.

`unsafe` está prohibido en el código inicial del producto. Toda excepción o incorporación de FFI necesita justificación, revisión y autorización; encapsular la frontera, documentar precondiciones `SAFETY`, ownership, lifetime, ABI, errores y liberación de recursos. Tratar handles, procesos hijos, buffers, UTF-16, quoting, PATH, rutas, enlaces/reparse points, permisos, tokens y códigos de salida de acuerdo con sus contratos reales. Evitar concatenaciones inseguras y shell secundaria innecesaria. No elevar privilegios automáticamente. Proteger secretos en historial y logs. Probar operaciones destructivas únicamente con fixtures aisladas y autorización.

Conservar stdout y stderr, los códigos de salida y el modo no interactivo. No contaminar salidas redirigidas con decoración ANSI. Diseñar pipelines teniendo en cuenta streaming, backpressure, cancelación y deadlocks cuando corresponda.

## 4. Rendimiento

Medir antes de optimizar. Evaluar arranque frío/caliente, memoria privada frente a working set, CPU en reposo, tamaño del binario, latencia y throughput según el caso. Separar el coste del emulador y el de WSL del proceso de shell. Comparar operaciones equivalentes y registrar hardware, SO, toolchain, flags, commit, metodología, unidades, distribución y limitaciones.

Los objetivos exploratorios del proyecto (arranque en caliente <20 ms, memoria privada en reposo <10 MB, ejecutable base <5 MB, CPU en reposo aproximadamente 0 %, comando interno trivial <1 ms y cero servicios propios obligatorios) no son resultados ni presupuestos definitivos. No publicarlos como mediciones. Evitar polling, trabajo de fondo, copias y asignaciones innecesarias cuando exista evidencia. No introducir `unsafe`, LTO u otras optimizaciones por reflejo.

## 5. Validación

Cuando el paquete exista y la toolchain esté disponible, aplicar el gate inicial aprobado en [TESTING.md](../docs/engineering/TESTING.md), desde `shell/`:

```powershell
cargo fmt --all -- --check
cargo check --all-targets --locked
cargo clippy --all-targets --locked -- -D warnings
cargo test --locked
cargo build --release --locked
```

Estos comandos constituyen el gate inicial aprobado; no ejecutarlos en modo estrictamente read-only si generan archivos o ejecutan código no autorizado. El uso de `--locked` requiere un `Cargo.lock` existente y coherente. No regenerar el lockfile para ocultar fallos. Agregar pruebas específicas de errores, límites, Unicode, quoting, EOF, procesos y compatibilidad conforme se implementen. No desactivar lints ni debilitar tests para obtener PASS. Registrar comandos y resultados reales.

## 6. Referencias

- [Rust std](https://doc.rust-lang.org/std/), [Rustonomicon](https://doc.rust-lang.org/nomicon/), [Cargo package layout](https://doc.rust-lang.org/cargo/guide/project-layout.html).
- [Brush](https://github.com/reubeno/brush), [Nushell](https://github.com/nushell/nushell), [uutils/coreutils](https://github.com/uutils/coreutils), [windows-rs](https://github.com/microsoft/windows-rs).

Son referencias de estudio, no dependencias aprobadas. Consultar el código y la documentación de la versión pertinente.
