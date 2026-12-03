# Gestión de dependencias

El primer paquete Cargo no tendrá dependencias externas, según [ADR-0005](../decisions/ADR-0005-minimal-initial-cargo-package.md). Esta decisión no prohíbe dependencias futuras justificadas.

## Evaluación

Antes de incorporar, actualizar o retirar una dependencia, identificar problema, alternativas (incluida std cuando corresponda), API utilizada y coste de mantener implementación propia. Evaluar:

- Seguridad: vulnerabilidades conocidas, mantenimiento y respuesta a incidentes, uso de unsafe/FFI, build scripts, procedencia y superficie de ataque.
- Licencias: compatibilidad, avisos y obligaciones de redistribución de dependencias directas y transitivas.
- Coste: árbol transitivo, features por defecto, tamaño de binario, compilación, memoria, arranque, portabilidad y mantenimiento.
- Calidad: documentación, tests, estabilidad de API, compatibilidad con toolchain y plataformas, actividad y riesgo de abandono.

Registrar evidencia, riesgos y alternativa seleccionada; obtener autorización según AGENTS.md. No instalar ni elegir un crate solamente por popularidad. Evitar features innecesarias, pero validar que el conjunto elegido satisface requisitos.

## Reproducibilidad y auditoría

Versionar Cargo.lock de aplicaciones y usar --locked en los gates. Revisar cambios de manifiesto y lockfile conjuntamente. Aplicar el mismo principio a los lockfiles del futuro stack web. Mantener dependencias independientes por área; un experimento no agrega dependencias al núcleo.

Revisar avisos de seguridad y licencias al incorporar dependencias y antes de releases. Las herramientas específicas de auditoría, automatización de actualizaciones y política de MSRV quedan pendientes; no se declara ninguna auditoría de crates ejecutada en F00.8.

Referencias: [Cargo.toml vs Cargo.lock](https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html), [Cargo features](https://doc.rust-lang.org/cargo/reference/features.html).
