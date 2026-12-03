# NTRUN — Shell

Esta área contiene el futuro intérprete de comandos nativo de NTRUN. Windows es la plataforma prioritaria; la sintaxis se inspira en Bash y se contempla portabilidad posterior a Linux. No es un emulador de terminal.

## Estado y primer paso

Todavía no existe un paquete Cargo ni código de producto. La etapa 00 comenzará con la verificación de la toolchain nativa de Windows y un paquete binario mínimo, sin dependencias externas, que el mantenedor construirá durante el aprendizaje. No hay instrucciones de instalación del producto porque aún no existe un ejecutable distribuible.

La evolución funcional y las metas exploratorias se encuentran en el [roadmap de shell](../docs/roadmap/SHELL.md). El [roadmap de aprendizaje](../docs/roadmap/LEARNING.md) guía los conceptos y ejercicios correspondientes.

## Desarrollo

Consultar [AGENTS.md](AGENTS.md), los [estándares de código](../docs/engineering/CODING_STANDARDS.md) y el [gate inicial](../docs/engineering/TESTING.md) antes de intervenir. Los comandos de validación serán aplicables una vez exista el paquete y su lockfile. Las decisiones vigentes están en el [registro ADR](../docs/decisions/README.md).

El producto mantiene independencia técnica respecto del sitio web y el laboratorio.
