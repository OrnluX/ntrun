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

La rama estable aprobada es `main`, con ramas temporales por intervención cuando se justifiquen y estén autorizadas; no mantener una rama permanente de desarrollo por defecto. La rama efectiva se verifica antes de cada intervención. Durante el cambio de nombre, usar la rama actual hasta confirmar la migración.

Conventional Commits en inglés (por ejemplo, `docs: describe execution model`, `feat(shell): add command history`, `fix(shell): preserve exit status`). El tipo local `lab` puede identificar experimentos. Mantener commits coherentes y pequeños sin dividir artificialmente una intervención.

Secuencia: verificar instrucciones y HEAD, definir alcance, obtener autorización cuando corresponda, implementar, revisar diff, validar, actualizar documentación y publicar según AGENTS.md. Evitar reescrituras de historia y cambios ajenos; si la rama diverge, detener publicación y resolver explícitamente.

La migración master a main se realizará mediante el renombrado de la rama existente en GitHub, no creando dos ramas permanentes. Tras confirmarla, actualizar clones locales y referencias documentales activas. Véase [GitHub: renombrar una rama](https://docs.github.com/es/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/renaming-a-branch).

## Referencias

- [Cargo Book](https://doc.rust-lang.org/cargo/), [EditorConfig](https://editorconfig.org/), [Git attributes](https://git-scm.com/docs/gitattributes), [Git ignore](https://git-scm.com/docs/gitignore).
- [Conventional Commits](https://www.conventionalcommits.org/).
