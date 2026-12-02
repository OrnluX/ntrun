# ADR-0008 — Rendimiento basado en evidencia experimental

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Ingeniería de rendimiento.
- Decisiones relacionadas: [ADR-0001](ADR-0001-rust-core-language.md), [ADR-0007](ADR-0007-independent-product-website-lab.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

La ligereza y la velocidad son objetivos centrales de NTRUN; se han propuesto metas exploratorias sin mediciones reales.

## Restricciones

Preservar corrección, seguridad y mantenibilidad. Comparar operaciones equivalentes y separar costes del emulador, intérprete y WSL. No afirmar superioridad sin evidencia.

## Alternativas consideradas

- Optimizar anticipadamente según intuición: podría reducir algunos costes, pero dificulta identificar mejoras reales y puede introducir complejidad.
- Posponer todas las mediciones hasta el final: reduce trabajo temprano, pero pierde líneas base y dificulta detectar regresiones.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Establecer líneas base desde las primeras etapas, perfilar antes de optimizar y registrar benchmarks reproducibles. Las metas numéricas son exploratorias; su fuente es el roadmap de shell. La metodología detallada y los presupuestos definitivos se definirán con evidencia.

## Consecuencias y riesgos

Exige registrar hardware, SO, toolchain, configuración, commit, escenarios, unidades y distribuciones pertinentes. Las afirmaciones públicas quedan limitadas a resultados verificables. No se elige todavía una herramienta exclusiva de benchmarking.

## Validación

Definir metodología en F00.8 y generar mediciones reproducibles cuando haya binario; revisar arranque frío/caliente, memoria privada/working set, CPU, tamaño y latencias según alcance. No hay resultados de rendimiento en esta etapa.

## Referencias

- [Principios](../project/PRINCIPLES.md)
- [Metas en roadmap de shell](../roadmap/SHELL.md)
- [Hyperfine](https://github.com/sharkdp/hyperfine)
