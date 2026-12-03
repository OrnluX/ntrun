# Estándares de ingeniería

Decisiones aprobadas por el mantenedor el 2026-12-03 (F00.8). Aplicación progresiva: los estándares existen, pero aún no existen paquete Cargo, frontend, gates ejecutables ni workflows CI.

| Documento | Responsabilidad |
|---|---|
| [Desarrollo](DEVELOPMENT.md) | Entorno, Git, configuración y ciclo de cambios. |
| [Comandos del repositorio](REPOSITORY_COMMANDS.md) | Automatización de sincronización, validación y mantenimiento; catálogo propuesto. |
| [Código](CODING_STANDARDS.md) | Rust idiomático, seguridad, errores y formato. |
| [Pruebas y gates](TESTING.md) | Validaciones por área, regresiones y CI futura. |
| [Rendimiento](PERFORMANCE.md) | Metodología, métricas y herramientas candidatas. |
| [Dependencias](DEPENDENCIES.md) | Evaluación, seguridad y reproducibilidad. |
| [Releases](RELEASE_PROCESS.md) | SemVer, requisitos y distribución futura. |

La autoridad operativa reside en [AGENTS.md](../../AGENTS.md). Las decisiones arquitectónicas están en el [registro ADR](../decisions/README.md). No introducir código, herramientas instaladas, dependencias ni automatizaciones por el mero hecho de definir un estándar.

## Decisiones deliberadamente abiertas

Stack web y toolchain, MSRV, matriz definitiva de SO/arquitecturas, empaquetado e instalador, firma digital, presupuestos de rendimiento, herramientas de cobertura y auditoría de dependencias. Definirlas cuando existan requisitos y evidencia; no son bloqueos para aprender Rust ni crear el primer binario.

El renombrado de la rama principal a `main` está completado y verificado; véase [estado](../project/STATUS.md).
