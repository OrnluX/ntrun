# ADR-0009 — Ejecución nativa en modo usuario

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Sistema operativo y seguridad.
- Decisiones relacionadas: [ADR-0001](ADR-0001-rust-core-language.md), [ADR-0002](ADR-0002-windows-first.md), [ADR-0003](ADR-0003-shell-not-terminal-emulator.md), [ADR-0004](ADR-0004-bash-inspired-language.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

Se quiere comprender la interacción con el SO, kernel y hardware y ejecutar una shell Windows nativa, sin depender de otro intérprete para el núcleo.

## Restricciones

Usar interfaces soportadas del SO, respetar permisos y no requerir elevación automática, drivers propios ni servicio residente obligatorio. No confundir uso de APIs con ejecutar código en modo kernel.

## Alternativas consideradas

- Delegar ejecución del núcleo a PowerShell, .NET o WSL: facilitaría ciertos casos, pero impondría una dependencia contraria al objetivo de autonomía nativa.
- Implementar drivers propios o componentes en modo kernel: ampliaría riesgos, privilegios y alcance sin necesidad inicial.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Ejecutar el núcleo como aplicación nativa en modo usuario, mediante `std` y, cuando se justifique, interfaces soportadas de Windows. No exigir PowerShell, .NET, WSL, drivers propios ni servicio residente propio. El uso opcional de herramientas externas y un eventual puente a `pwsh` no están excluidos, pero requieren diseño.

## Consecuencias y riesgos

Se deben estudiar contratos de handles, procesos, I/O, seguridad y FFI; encapsular `unsafe` con invariantes documentadas. Algunas tareas administrativas estarán limitadas por permisos o necesitarán mecanismos explícitos. No implica ausencia de bibliotecas del sistema operativo.

## Validación

Verificar ejecución en Windows nativo sin dependencias obligatorias de los runtimes excluidos; inspeccionar dependencias y permisos, y probar errores y liberación de recursos cuando exista código. No hay binario que verificar actualmente.

## Referencias

- [Alcance](../project/SCOPE.md)
- [Principios](../project/PRINCIPLES.md)
- [Win32](https://learn.microsoft.com/en-us/windows/win32/)
- [Rustonomicon](https://doc.rust-lang.org/nomicon/)
