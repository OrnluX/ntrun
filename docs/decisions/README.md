# Registro de decisiones arquitectónicas (ADR)

Este registro conserva el contexto, la justificación y las consecuencias de decisiones significativas. No sustituye las especificaciones, los roadmaps ni la evidencia de implementación. Los nueve ADR iniciales fueron ratificados por el mantenedor el 2026-12-02 durante F00.6; su fundamento se encuentra en la [visión](../project/VISION.md), el [alcance](../project/SCOPE.md), los [principios](../project/PRINCIPLES.md) y el contexto de fundación. La fecha de registro no presupone que todas las decisiones se discutieron por primera vez ese día.

## Índice

| ADR | Decisión | Estado |
|---|---|---|
| [ADR-0001](ADR-0001-rust-core-language.md) | Rust como lenguaje del núcleo | Aceptado |
| [ADR-0002](ADR-0002-windows-first.md) | Windows como plataforma prioritaria | Aceptado |
| [ADR-0003](ADR-0003-shell-not-terminal-emulator.md) | Shell independiente del emulador de terminal | Aceptado |
| [ADR-0004](ADR-0004-bash-inspired-language.md) | Sintaxis inspirada en Bash | Aceptado |
| [ADR-0005](ADR-0005-minimal-initial-cargo-package.md) | Paquete Cargo inicial sin dependencias externas | Aceptado |
| [ADR-0006](ADR-0006-monorepo.md) | Organización como monorepo | Aceptado |
| [ADR-0007](ADR-0007-independent-product-website-lab.md) | Independencia técnica entre shell, website y laboratorio | Aceptado |
| [ADR-0008](ADR-0008-evidence-based-performance.md) | Rendimiento basado en evidencia experimental | Aceptado |
| [ADR-0009](ADR-0009-native-user-mode-execution.md) | Ejecución nativa en modo usuario | Aceptado |

## Procedimiento

1. Utilizar la [plantilla](TEMPLATE.md) y el siguiente identificador disponible (ADR-0010 al cierre de F00.6), verificando el índice antes de asignarlo.
2. Registrar contexto, restricciones, alternativas, consecuencias, riesgos, referencias y validación proporcional. Diferenciar análisis razonado de alternativas y evidencia experimental.
3. Marcar como Aceptado solo tras aprobación del mantenedor. La aceptación no implica implementación ni validación técnica.
4. Si cambia una decisión, crear un ADR nuevo y enlazar el anterior y su reemplazo; conservar la justificación histórica. Actualizar índice y documentos afectados.

Estados: Propuesto, Aceptado, Rechazado, Reemplazado y Obsoleto. Las reglas de colaboración y autorización se encuentran en [AGENTS.md](../../AGENTS.md) y [las instrucciones documentales](../AGENTS.md).

La identidad, licencia, gobernanza, convenciones y diseño visual se mantienen en sus fuentes correspondientes; no se abren ADR adicionales para duplicarlas. Las decisiones todavía abiertas se enumeran en [alcance](../project/SCOPE.md).
