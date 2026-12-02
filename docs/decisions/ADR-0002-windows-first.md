# ADR-0002 — Windows como plataforma prioritaria

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Plataforma.
- Decisiones relacionadas: [ADR-0004](ADR-0004-bash-inspired-language.md), [ADR-0009](ADR-0009-native-user-mode-execution.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

El entorno principal de uso es Windows y se pretende reemplazar progresivamente a PowerShell en tareas habituales, conservando una sintaxis familiar para quien aprende Linux.

## Restricciones

Windows nativo es prioritario; Linux es una posibilidad futura, no una plataforma ya soportada. Los modelos de procesos, rutas, permisos y señales difieren.

## Alternativas consideradas

- Linux primero: favorecería una implementación inicialmente cercana al entorno Unix, pero no resolvería primero la necesidad de Windows.
- Soporte simultáneo completo de ambas plataformas: anticiparía requisitos de portabilidad, pero aumentaría la carga de diseño y pruebas desde el comienzo.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Desarrollar y validar primero en Windows; conservar límites de plataforma claros cuando aparezcan necesidades reales y evaluar portabilidad Linux más adelante.

## Consecuencias y riesgos

Las pruebas iniciales deben cubrir particularidades de Windows. La portabilidad futura puede requerir adaptaciones o cambios de contratos; no se promete equivalencia completa ni una fecha de soporte.

## Validación

Ejecutar pruebas nativas Windows conforme avance el núcleo; documentar comportamiento dependiente de plataforma. La etapa 12 contempla evaluación y pruebas comparativas Linux cuando exista implementación.

## Referencias

- [Alcance](../project/SCOPE.md)
- [Roadmap de shell](../roadmap/SHELL.md)
- [Win32](https://learn.microsoft.com/en-us/windows/win32/)
- [Linux man-pages](https://man7.org/linux/man-pages/)
