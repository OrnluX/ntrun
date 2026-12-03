# Pruebas y quality gates

## Estrategia

Cada funcionalidad nueva o modificada debe incorporar o actualizar sus pruebas unitarias en la misma intervención, desde la primera funcionalidad del producto. Añadir pruebas de integración cuando intervengan otros componentes, procesos o recursos del sistema, y pruebas de regresión ante defectos reproducibles. La cobertura debe verificar el comportamiento de la funcionalidad; un único test nominal no es suficiente si existen otros casos relevantes. Diseñar pruebas de comportamiento, errores, límites y casos negativos; priorizar riesgos reales antes que porcentajes de cobertura. No establecer un umbral de cobertura inicial arbitrario ni elegir todavía una herramienta específica.

Los tests de archivos y procesos deben usar fixtures y recursos aislados, rutas temporales y limpieza controlada. No afectar archivos reales, configuración global, servicios críticos o red ajena. Añadir escenarios de Unicode, quoting, PATH, EOF, redirecciones, códigos de salida y seguridad conforme se implementen. Los bugs reproducibles requieren regresiones cuando sea viable; explicar excepciones.

## Cobertura obligatoria por funcionalidad

- Comprobar el comportamiento esperado, errores, entradas inválidas y límites relevantes según el contrato. Las pruebas unitarias deben ser deterministas y aislar la unidad de comportamiento cuando sea posible.
- Mantener las pruebas junto al código o en el directorio de integración que corresponda a las convenciones del lenguaje. En Rust, utilizar módulos `#[cfg(test)]` para pruebas unitarias y `tests/` para integración cuando sea pertinente. No crear módulos o paquetes solo para satisfacer una estructura anticipada.
- Una funcionalidad cuya naturaleza no permita una prueba unitaria significativa (por ejemplo, una interacción real con el SO o un comportamiento exclusivamente visual) requiere una justificación explícita, pruebas de comportamiento apropiadas y aprobación del mantenedor de la excepción. No inventar tests triviales ni sustituir cobertura relevante por un porcentaje.
- Conservar y ejecutar las pruebas de funcionalidades anteriores. Actualizar expectativas solo cuando cambie un contrato autorizado; no omitir, desactivar ni debilitar pruebas para conseguir PASS.
- El código, sus pruebas y la documentación correspondiente deben formar parte del mismo cambio autorizado. No considerar completa una funcionalidad con cobertura o documentación pendiente.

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

## Gate integral del monorepo

El gate integral de NTRUN es obligatorio para el cierre y publicación ordinaria de cada intervención que incorpore o modifique funcionalidades. Ejecuta todos los gates vigentes y aplicables de shell, website, laboratorio y documentación/configuración, aunque una de esas áreas no haya cambiado. Los gates específicos y las pruebas focalizadas pueden ejecutarse primero para obtener feedback rápido, pero no sustituyen el gate integral.

- Ejecutar las suites completas de pruebas unitarias, integración y regresión vigentes de cada área, además de sus comprobaciones de formato, análisis estático, compilación y otras validaciones obligatorias. Los experimentos reproducibles que formen parte del gate de laboratorio se ejecutarán según su contrato; no ejecutar automáticamente experimentos destructivos, privilegiados, interactivos o benchmarks de coste no acotado. Las mediciones y validaciones especiales serán obligatorias cuando el alcance o su contrato lo requiera.
- Mantener la independencia de los gates y sus toolchains; el orquestador no añade dependencias al ejecutable ni obliga a compartir builds.
- Registrar el resultado de cada etapa y el resultado global. Un FAIL o NO EJECUTADO en una comprobación obligatoria impide declarar PASS y cerrar o publicar la intervención. NO APLICA es válido solo con justificación verificable (por ejemplo, un área que todavía carece de implementación); una herramienta ausente no convierte una prueba aplicable en NO APLICA. No confundir una excepción aprobada con un PASS integral.
- Se automatizará mediante un único punto de entrada cuando existan gates ejecutables, reutilizando sus comandos canónicos y respetando los [contratos de mantenimiento del repositorio](REPOSITORY_COMMANDS.md). Hasta entonces, aplicar manualmente todas las comprobaciones vigentes y registrar las áreas no aplicables. No se crea un script ni un workflow vacío en esta intervención documental.

GitHub Actions será la plataforma CI cuando exista código que validar. No se crean workflows vacíos ni se define una matriz prematura. Evaluar permisos mínimos, dependencias de acciones, aislamiento de contribuciones externas y secretos al diseñar CI. Mantener gates locales y CI coherentes.

## Evidencia y cierre

Registrar commit, entorno, comandos, resultados, alcance y pendientes. PASS significa comprobación ejecutada y satisfactoria; FAIL significa fallo; NO EJECUTADO identifica ausencia de ejecución y NO APLICA una comprobación no pertinente. En F00.8 los gates funcionales no aplican porque aún no hay código ni toolchains verificadas.

## Referencias consultadas

- [Cargo check](https://doc.rust-lang.org/cargo/commands/cargo-check.html), [Cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html), [Cargo CI](https://doc.rust-lang.org/stable/cargo/guide/continuous-integration.html), [Clippy usage](https://doc.rust-lang.org/clippy/usage.html).
- [Nushell AGENTS.md](https://github.com/nushell/nushell/blob/main/AGENTS.md) y [Reedline CONTRIBUTING.md](https://github.com/nushell/reedline/blob/main/CONTRIBUTING.md): referencias de formato, lints y pruebas; no se adoptan sus gates completos ni se asume equivalencia de proyectos.
