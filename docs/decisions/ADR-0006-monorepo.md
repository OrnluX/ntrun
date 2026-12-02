# ADR-0006 — Organización como monorepo

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Repositorio.
- Decisiones relacionadas: [ADR-0005](ADR-0005-minimal-initial-cargo-package.md), [ADR-0007](ADR-0007-independent-product-website-lab.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

El proyecto personal incluye el producto nativo, un sitio público, experimentos educativos y documentación compartida.

## Restricciones

Conservar fuentes de verdad documentales y evitar el coste de coordinación innecesario. La organización del repositorio no implica un build ni un release único.

## Alternativas consideradas

- Repositorios separados desde el comienzo: permiten ciclos y permisos independientes, pero multiplican mantenimiento y coordinación documental.
- Un repositorio sin límites de áreas: reduce estructura inicial, pero dificulta preservar la separación del producto y los experimentos.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Mantener un monorepo en `OrnluX/ntrun` con áreas `shell/`, `website/`, `lab/` y `docs/`. Crear directorios y archivos a medida que tengan contenido real.

## Consecuencias y riesgos

Centraliza historia, instrucciones y decisiones. Requiere preservar fronteras y evitar que el crecimiento del sitio o laboratorio complique el núcleo. La separación futura de repositorios podrá evaluarse si existe una necesidad real.

## Validación

Verificar que el árbol remoto contiene las cuatro áreas y sus instrucciones. La estructura inicial existe desde F00.4; la independencia de sus builds se comprobará cuando existan.

## Referencias

- [Visión](../project/VISION.md)
- [Índice documental](../README.md)
- [Gobernanza](../../AGENTS.md)
- [Estado](../project/STATUS.md)
