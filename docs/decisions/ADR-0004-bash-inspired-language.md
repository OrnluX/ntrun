# ADR-0004 — Sintaxis inspirada en Bash

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Lenguaje.
- Decisiones relacionadas: [ADR-0002](ADR-0002-windows-first.md), [ADR-0009](ADR-0009-native-user-mode-execution.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

Se busca una experiencia familiar para aprender Linux y transferir conocimientos de automatización al uso nativo de Windows.

## Restricciones

Distinguir gramática de shell de utilidades Unix independientes; no prometer paridad Bash/POSIX ni compatibilidad con scripts PowerShell. Respetar diferencias semánticas entre plataformas.

## Alternativas consideradas

- Adoptar la sintaxis PowerShell: facilitaría familiaridad a sus usuarios, pero no coincide con el propósito de aprendizaje Bash.
- Diseñar un lenguaje completamente nuevo: ofrecería libertad semántica a cambio de menor transferencia de conocimientos.
- Exigir compatibilidad Bash completa desde el inicio: aumentaría significativamente alcance y pruebas.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Adoptar una sintaxis inspirada en Bash de forma incremental, tomando su manual como referencia y POSIX cuando resulte útil. Definir explícitamente el subconjunto, las extensiones y las diferencias mediante especificaciones y pruebas.

## Consecuencias y riesgos

Facilita la transferencia de conocimientos, pero requiere diseñar quoting, expansión, resolución de comandos, errores y control de flujo con cuidado. Los pipelines estructurados son una extensión pendiente de diseño, no un contrato aprobado.

## Validación

Formalizar y probar cada capacidad incorporada; comparar comportamiento con Bash cuando corresponda y registrar divergencias justificadas. No se declara un nivel de compatibilidad alcanzado.

## Referencias

- [Alcance](../project/SCOPE.md)
- [Roadmap de shell](../roadmap/SHELL.md)
- [GNU Bash Reference Manual](https://www.gnu.org/software/bash/manual/)
- [Brush](https://github.com/reubeno/brush)
