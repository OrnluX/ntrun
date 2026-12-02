# ADR-0007 — Independencia técnica entre shell, website y laboratorio

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Arquitectura y desarrollo.
- Decisiones relacionadas: [ADR-0005](ADR-0005-minimal-initial-cargo-package.md), [ADR-0006](ADR-0006-monorepo.md), [ADR-0008](ADR-0008-evidence-based-performance.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

El sitio es una actividad recreativa paralela y el laboratorio debe preservar experimentos sin contaminar el código de producción.

## Restricciones

No acoplar toolchains, dependencias ni ciclos de release innecesariamente. Una demo web no debe confundirse con ejecución real del núcleo.

## Alternativas consideradas

- Compartir desde el inicio build y dependencias: simplificaría ciertas automatizaciones, pero impondría costes a áreas que evolucionan independientemente.
- Integrar directamente experimentos en el producto: facilitaría reutilización inmediata, pero mezclaría código didáctico y contratos de producción.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Mantener `shell/`, `website/` y `lab/` independientes. El núcleo no depende del sitio ni del laboratorio y su build no los requiere. Reutilizar experimentos o datos solo mediante contratos y decisiones justificadas; cualquier simulación se declara explícitamente.

## Consecuencias y riesgos

Permite avanzar y validar cada área por separado. Los datos compartidos, como futuros resultados de benchmarks para la web, necesitarán formatos definidos y evidencia de procedencia; esto no aprueba todavía una integración concreta.

## Validación

Cuando existan builds, demostrar que compilar y probar la shell no exige el stack web ni paquetes de laboratorio; revisar dependencias y gates por área. No hay builds disponibles todavía.

## Referencias

- [Principios](../project/PRINCIPLES.md)
- [Alcance](../project/SCOPE.md)
- [Roadmap web](../roadmap/WEBSITE.md)
- [Gobernanza](../../AGENTS.md)
