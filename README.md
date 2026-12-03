# NTRUN

**Una shell (intérprete de comandos) nativa para Windows, escrita en Rust e inspirada en Bash.**

NTRUN busca ofrecer una experiencia de línea de comandos ligera, rápida, robusta y extensible, con una identidad Cyberpunk Industrial. Es un proyecto público, personal y educativo que combina el aprendizaje de Rust y programación de sistemas con el desarrollo de un producto real.

## Estado actual

La fundación del proyecto está completada. El núcleo aún no está implementado: no existe un ejecutable distribuible, una release ni resultados de rendimiento medidos. La siguiente etapa es la preparación del entorno Rust y la construcción del primer binario.

## Objetivos

- Priorizar Windows nativo, con posible portabilidad futura a Linux.
- Incorporar progresivamente comandos, scripting, ejecución de procesos y pipelines con sintaxis inspirada en Bash.
- Aspirar a sustituir PowerShell en tareas cotidianas sin exigir compatibilidad con su lenguaje ni sus módulos .NET.
- Reducir consumo y latencia mediante mediciones reproducibles, sin sacrificar seguridad ni corrección.
- Desarrollar un intérprete independiente del emulador de terminal, sin depender obligatoriamente de PowerShell, WSL ni servicios residentes propios.

Estos son objetivos de desarrollo, no funcionalidades disponibles ni garantías de rendimiento.

## Repositorio

| Área | Propósito |
|---|---|
| [shell/](shell/README.md) | Intérprete de comandos nativo. |
| [website/](website/README.md) | Sitio público y demostraciones independientes. |
| [lab/](lab/README.md) | Experimentos educativos reproducibles. |
| [docs/](docs/README.md) | Documentación, decisiones, diseño y roadmaps. |

## Documentación

- [Visión y alcance](docs/project/VISION.md) · [Alcance técnico](docs/project/SCOPE.md) · [Estado](docs/project/STATUS.md).
- [Roadmap de aprendizaje](docs/roadmap/LEARNING.md) · [Roadmap de la shell](docs/roadmap/SHELL.md) · [Roadmap web](docs/roadmap/WEBSITE.md).
- [Decisiones arquitectónicas](docs/decisions/README.md) · [Estándares de ingeniería](docs/engineering/README.md) · [Dirección artística](docs/design/README.md).

## Contribuciones y licencia

Consultar [CONTRIBUTING.md](CONTRIBUTING.md) y [AGENTS.md](AGENTS.md) antes de colaborar. El desarrollo avanza de forma incremental y conserva el carácter educativo del proyecto.

Licencia [MIT](LICENSE). Los recursos de terceros mantienen sus propias condiciones de uso.
