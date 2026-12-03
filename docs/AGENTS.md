# AGENTS.md — Documentación

Aplicar primero `../AGENTS.md`. La documentación es la fuente de verdad humana del proyecto; las instrucciones de agentes describen cómo consultarla y mantenerla, no deben convertirse en una segunda especificación paralela.

## 1. Taxonomía

Crear documentos cuando tengan contenido real. La estructura objetivo, no un inventario de archivos existentes, es:

| Área | Responsabilidad |
|---|---|
| `project/` | Visión, alcance, principios, glosario y estado del proyecto. |
| `architecture/` | Diseño y funcionamiento del sistema, fronteras, seguridad y diagramas. |
| `specifications/` | Contratos y comportamiento esperado: lenguaje, gramática, comandos, pipelines, errores. |
| `decisions/` | ADR y sus relaciones, alternativas y consecuencias. |
| `design/` | Dirección artística, identidad, referencias, design system, shell y sitio web. |
| `engineering/` | Estándares, desarrollo, pruebas, dependencias, rendimiento y releases. |
| `research/` | Investigación y aprendizajes técnicos que no constituyen contratos. |
| `roadmap/` | Planes independientes de aprendizaje, shell y website. |
| `user/` | Guías de uso acordes con las capacidades realmente disponibles. |

Mantener un índice `docs/README.md` cuando se cree. Usar nombres de archivos en inglés y contenido en español. Markdown, Mermaid/SVG y PNG/WebP según corresponda; enlaces relativos internos, rutas verificadas y UTF-8/LF. Evitar copias de la misma especificación en varios lugares: enlazar a su fuente canónica. No crear documentos vacíos por cumplir una estructura.

## 2. Estado y trazabilidad

Distinguir expresamente propuesta, decisión aprobada, implementación y validación. Usar estados y fechas coherentes, con evidencia suficiente y alcance preciso. No confundir un roadmap con un contrato, una maqueta con una pantalla implementada, un objetivo de rendimiento con un benchmark ni una prueba parcial con un gate integral.

Registrar limitaciones, pendientes y riesgos residuales sin ocultarlos. No inventar enlaces, commits, resultados, versiones ni archivos. Verificar referencias cruzadas; cuando una fuente falte, indicarlo. No convertir el documento de estado en un diario exhaustivo de cada iteración. Mantener un registro de continuidad suficiente para que otro colaborador retome el trabajo sin adivinar el estado.

## 3. ADR

Registrar decisiones relevantes con identificadores `ADR-NNNN` asignados según el índice existente, sin colisiones. Estados propuestos: Propuesto, Aceptado, Rechazado, Reemplazado, Obsoleto. Cada ADR incluirá contexto, restricciones, alternativas, decisión, consecuencias, riesgos, validación y referencias cuando procedan. Una decisión no es Aceptada sin aprobación verificable del mantenedor. No reescribir decisiones históricas para ocultar cambios; vincular la decisión nueva con la reemplazada.

Los ajustes menores no necesitan ADR automáticamente; registrar los cambios donde corresponda. Si un ADR y una especificación discrepan, reportar el conflicto y resolverlo con autorización en vez de elegir silenciosamente una versión.

## 4. Diseño e investigación

Conservar procedencia, fecha/versión, estado y licencia conocida de referencias visuales; diferenciar recurso externo, mockup conceptual, variante y diseño aprobado. Las referencias conceptuales originales deben preservarse sin edición destructiva; las variantes conceptuales sustancialmente distintas tendrán identificadores propios. Para prototipos navegables de trabajo, seguir el [criterio de organización y versionado](design/README.md#organización-y-versionado), utilizando Git para las iteraciones ordinarias. No derivar tokens exactos, comportamiento de componentes o permisos de redistribución de una captura sin verificarlos.

En investigación, preferir fuentes oficiales y repositorios primarios; registrar enlaces y versiones o commits cuando sean relevantes. Distinguir cita, paráfrasis, deducción e hipótesis. Las observaciones de experimentos pertenecen a `lab/` y podrán enlazarse desde `research/`, sin duplicar evidencias. No publicar información sensible ni material de terceros sin verificar permisos.

## 5. Cierre documental

Tras cada intervención autorizada, identificar documentos y referencias afectados, actualizar solo los necesarios y comprobar consistencia entre decisiones, contratos, estado real y pruebas. Si un cambio documental queda fuera del permiso de escritura, informar la acción pendiente. No declarar cierre definitivo mientras existan inconsistencias relevantes sin resolver o criterios de aceptación incumplidos. Reportar qué se revisó, qué se actualizó y qué no pudo verificarse.
