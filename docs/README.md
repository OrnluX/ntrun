# Documentación de NTRUN

Este índice organiza las fuentes de verdad del proyecto. La documentación se escribe en español; las rutas, identificadores de código y nombres de archivos se mantienen en inglés.

## Documentos disponibles

| Documento | Responsabilidad |
|---|---|
| [Visión](project/VISION.md) | Propósito, objetivos y público del proyecto. |
| [Alcance](project/SCOPE.md) | Capacidades objetivo, exclusiones y decisiones abiertas. |
| [Principios](project/PRINCIPLES.md) | Criterios transversales de ingeniería y aprendizaje. |
| [Glosario](project/GLOSSARY.md) | Terminología común. |
| [Estado](project/STATUS.md) | Continuidad, fundación y pendientes reales. |
| [Revisión de fundación](project/FOUNDATION_REVIEW.md) | Evidencia de F00.9, hallazgos y cierre. |
| [Registro de decisiones (ADR)](decisions/README.md) | Justificación, consecuencias y trazabilidad de decisiones arquitectónicas. |
| [Diseño](design/README.md) | Dirección artística, identidad, referencias y registro de maquetas. |
| [Ingeniería](engineering/README.md) | Desarrollo, código, pruebas, rendimiento, dependencias y releases. |
| [Roadmap de aprendizaje](roadmap/LEARNING.md) | Conocimientos, experimentos y evidencias educativas. |
| [Roadmap de shell](roadmap/SHELL.md) | Evolución funcional y técnica del producto. |
| [Roadmap web](roadmap/WEBSITE.md) | Evolución del diseño y sitio público. |

Las instrucciones operativas están en [AGENTS.md raíz](../AGENTS.md) y [AGENTS.md de documentación](AGENTS.md). No son una segunda especificación del producto.

## Taxonomía objetivo

| Área | Fuente canónica |
|---|---|
| `project/` | Visión, alcance, principios, vocabulario y estado. |
| `architecture/` | Estructura y fronteras del sistema; seguridad y diagramas. |
| `specifications/` | Contratos observables y comportamiento esperado. |
| `decisions/` | ADR y justificación histórica de decisiones significativas. |
| `design/` | Identidad, referencias, tokens, componentes y maquetas. |
| `engineering/` | Procedimientos de desarrollo, validación, rendimiento, dependencias y releases. |
| `research/` | Investigaciones e hipótesis; enlaces a experimentos de `lab/`. |
| `roadmap/` | Planificación independiente de aprendizaje, shell y web. |
| `user/` | Guías de uso de capacidades disponibles. |

Las áreas todavía no materializadas son previstas, no documentos existentes. No se crean archivos vacíos ni se publican enlaces internos inexistentes. La raíz del repositorio presenta el proyecto; `shell/`, `website/` y `lab/` contienen sus trabajos respectivos, sin dependencias obligatorias entre ellos.

## Estados y evidencia

- **Propuesto:** alternativa o capacidad aún no aprobada.
- **Aprobado:** decisión aceptada por el mantenedor; no implica implementación.
- **Implementado:** existe código o artefacto identificable.
- **Validado:** comprobación realizada, con método, alcance y resultado registrados.
- **Pendiente / bloqueado:** trabajo no realizado o impedido por una causa explícita.

Un roadmap no es un contrato; una maqueta no es una interfaz implementada; una meta numérica no es una medición. Los [ADR](decisions/README.md) justifican decisiones significativas sin duplicar contratos. Las discrepancias entre documentos y código se investigan y resuelven con autorización, no cambiando silenciosamente la fuente.

## Mantenimiento

Actualizar la fuente correspondiente al cambio y enlazarla desde otras áreas en lugar de duplicarla. Registrar evidencias de validación en su contexto, con commit y entorno cuando corresponda. Mantener el índice y el estado de continuidad actualizados; evitar reproducir aquí un historial exhaustivo. Usar Markdown UTF-8/LF, enlaces relativos, Mermaid/SVG y PNG/WebP según corresponda.
