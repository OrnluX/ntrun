# Desarrollo y flujo Git

## Entorno inicial

Windows nativo y PowerShell como entorno de desarrollo inicial. Usar Rust estable, edición 2024 como punto de partida; confirmar versiones con `rustc --version --verbose`, `cargo --version` y `rustup show` al comenzar la etapa 00. Confirmar también el linker, target y componentes rustfmt/Clippy. No instalar herramientas ni crear el paquete durante F00.8. Docker y WSL no son requisitos para compilar o ejecutar el núcleo.

Cada área conserva su propio entorno de build. El laboratorio puede contener paquetes independientes; no requiere un workspace común. El stack web sigue abierto.

## Configuración versionada

- [gitignore](../../.gitignore): excluir dependencias instaladas, builds, cachés, diagnósticos y configuración local. Versionar manifiestos, Cargo.lock de aplicaciones, lockfiles web cuando exista stack y evidencias reproducibles seleccionadas. No usar exclusiones como sustituto de revisar secretos.
- [gitattributes](../../.gitattributes): texto LF normalizado en Git y checkout LF salvo scripts bat/cmd con checkout CRLF por compatibilidad Windows; no transformar recursos binarios.
- [editorconfig](../../.editorconfig): UTF-8, newline final, espacios y formato base de 4 columnas; 2 para archivos web y JSON/YAML, tabs para Makefile. Mantener espacios finales de Markdown cuando sean significativos. Rustfmt es la autoridad de formato Rust. Los ajustes específicos de futuro stack prevalecerán cuando se aprueben.
- El repositorio público no debe contener credenciales, volcados de memoria sensibles ni datos privados. Revisar archivos staged antes de publicar.

## Git

La rama estable es `main`, con ramas temporales por intervención cuando se justifiquen y estén autorizadas; no mantener una rama permanente de desarrollo por defecto. La rama efectiva se verifica antes de cada intervención.

Conventional Commits en inglés (por ejemplo, `docs: describe execution model`, `feat(shell): add command history`, `fix(shell): preserve exit status`). El tipo local `lab` puede identificar experimentos. Mantener commits coherentes y pequeños sin dividir artificialmente una intervención.

Secuencia: verificar instrucciones y HEAD, definir alcance, obtener autorización cuando corresponda, implementar y probar, actualizar documentación, revisar el diff, ejecutar las validaciones finales y publicar según AGENTS.md. Evitar reescrituras de historia y cambios ajenos; si la rama diverge, detener publicación y resolver explícitamente.

La migración de `master` a `main` se realizó mediante el renombrado de la rama existente en GitHub, verificado el 2026-12-03 sin cambio del commit de referencia. Para clones antiguos, actualizar el nombre local y su upstream. Véase [GitHub: renombrar una rama](https://docs.github.com/es/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/renaming-a-branch).

## Automatización de mantenimiento

NTRUN dispondrá de comandos propios del repositorio para simplificar sincronización, validaciones y otras operaciones frecuentes. Consultar el [catálogo y contratos de mantenimiento](REPOSITORY_COMMANDS.md), que distingue las operaciones previstas de las implementadas. Estos comandos no pertenecen al intérprete de usuario ni sustituyen las reglas de Git o los gates obligatorios.

## Ciclo obligatorio y criterio de finalización de funcionalidades

Aprobado por el mantenedor el 2026-12-03. Aplicable a cada funcionalidad nueva o modificada del producto y del sitio web, respetando los modos de colaboración y el carácter educativo del proyecto.

1. Definir comportamiento esperado, entradas, salidas, errores y criterios de aceptación proporcionales al alcance.
2. Implementar el cambio autorizado; en modo LEARNING, preservar el trabajo del mantenedor y no resolver sus ejercicios sin solicitud.
3. Incorporar o actualizar las pruebas unitarias de la funcionalidad, las de integración pertinentes y las regresiones necesarias, conforme a [TESTING.md](TESTING.md).
4. Crear o actualizar la documentación canónica correspondiente al cambio: contratos observables en `docs/specifications/`, arquitectura en `docs/architecture/`, decisiones significativas en ADR, guías de uso en `docs/user/`, diseño en `docs/design/`, ingeniería en `docs/engineering/` y observaciones educativas en el laboratorio o investigación. Crear documentos solo cuando haya contenido real; no duplicar especificaciones ni abrir un ADR por cada funcionalidad. Mantener trazabilidad entre comportamiento documentado, implementación y pruebas.
5. Revisar el diff y ejecutar el gate integral vigente definido en [TESTING.md](TESTING.md), además de validaciones específicas obligatorias del alcance. Registrar resultados y limitaciones reales.
6. Con las comprobaciones obligatorias satisfechas, realizar commit y publicación ordinaria conforme a AGENTS.md. No cerrar una funcionalidad si faltan pruebas, documentación o validaciones aplicables; resolver fallos o elevar bloqueos al mantenedor antes de continuar.

El código, las pruebas y los cambios documentales forman una misma unidad de entrega. Los cambios puramente documentales o de configuración se validan según su alcance, sin exigir pruebas unitarias ficticias de funcionalidades inexistentes. Los experimentos del laboratorio conservan su metodología y aislamiento.

## Referencias

- [Cargo Book](https://doc.rust-lang.org/cargo/), [EditorConfig](https://editorconfig.org/), [Git attributes](https://git-scm.com/docs/gitattributes), [Git ignore](https://git-scm.com/docs/gitignore).
- [Conventional Commits](https://www.conventionalcommits.org/).
