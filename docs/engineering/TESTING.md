# Pruebas y quality gates

## Estrategia

Incorporar pruebas unitarias, integración y regresiones desde que exista código susceptible de validación. Diseñar pruebas de comportamiento, errores, límites y casos negativos; priorizar riesgos reales antes que porcentajes de cobertura. No establecer un umbral de cobertura inicial arbitrario ni elegir todavía una herramienta específica.

Los tests de archivos y procesos deben usar fixtures y recursos aislados, rutas temporales y limpieza controlada. No afectar archivos reales, configuración global, servicios críticos o red ajena. Añadir escenarios de Unicode, quoting, PATH, EOF, redirecciones, códigos de salida y seguridad conforme se implementen. Los bugs reproducibles requieren regresiones cuando sea viable; explicar excepciones.

## Gate inicial aprobado de la shell

Aplicable desde shell/ una vez exista el paquete, Cargo.lock y toolchain verificada:

```powershell
cargo fmt --all -- --check
cargo check --all-targets --locked
cargo clippy --all-targets --locked -- -D warnings
cargo test --locked
cargo build --release --locked
```

Ejecutar en orden y comprobar el código de salida de cada comando. Ante fallo, no declarar PASS ni publicar automáticamente; resolver o escalar. Los comandos pueden generar target/ y ejecutar código de compilación/pruebas, de modo que no son operaciones estrictamente read-only. No regenerar el lockfile para ocultar fallos. El gate no certifica todos los escenarios ni rendimiento: incorporar smoke tests, pruebas específicas y benchmarks pertinentes conforme exista producto.

Cargo test sin selección adicional no ejecuta todos los benchmarks; las pruebas específicas y la matriz de features/targets se definirán cuando existan. No asumir que un check en Linux o WSL equivale a validación nativa Windows.

## Gates independientes

- Shell: gate Rust anterior, más pruebas del alcance modificado.
- Website: formato, lint, typecheck cuando aplique, tests, build y validación visual/accesibilidad cuando el stack se apruebe.
- Lab: comprobaciones del experimento y su paquete independiente; reproducibilidad, no criterios de producción artificiales.
- Documentación/configuración: referencias existentes, consistencia, codificación, alcance del diff y reglas de Git aplicables.

GitHub Actions será la plataforma CI cuando exista código que validar. No se crean workflows vacíos ni se define una matriz prematura. Evaluar permisos mínimos, dependencias de acciones, aislamiento de contribuciones externas y secretos al diseñar CI. Mantener gates locales y CI coherentes.

## Evidencia y cierre

Registrar commit, entorno, comandos, resultados, alcance y pendientes. PASS significa comprobación ejecutada y satisfactoria; FAIL significa fallo; NO EJECUTADO identifica ausencia de ejecución y NO APLICA una comprobación no pertinente. En F00.8 los gates funcionales no aplican porque aún no hay código ni toolchains verificadas.

## Referencias consultadas

- [Cargo check](https://doc.rust-lang.org/cargo/commands/cargo-check.html), [Cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html), [Cargo CI](https://doc.rust-lang.org/stable/cargo/guide/continuous-integration.html), [Clippy usage](https://doc.rust-lang.org/clippy/usage.html).
- [Nushell AGENTS.md](https://github.com/nushell/nushell/blob/main/AGENTS.md) y [Reedline CONTRIBUTING.md](https://github.com/nushell/reedline/blob/main/CONTRIBUTING.md): referencias de formato, lints y pruebas; no se adoptan sus gates completos ni se asume equivalencia de proyectos.
