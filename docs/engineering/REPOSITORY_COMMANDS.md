# Comandos de mantenimiento del repositorio

**Fecha:** 2026-12-03. **Estado:** decisión aprobada de disponer de comandos propios de mantenimiento y validación, inspirados en el flujo de trabajo de Mastodon. El catálogo, nombres y parámetros siguientes son una propuesta inicial; no existen scripts implementados ni alias instalados.

## Propósito y límites

Proporcionar una interfaz cómoda y reproducible para las operaciones frecuentes de desarrollo, sincronización Git, validación, compilación y diagnóstico de NTRUN. Evitar repetir manualmente secuencias largas y reducir errores operativos.

Son herramientas del repositorio, no comandos internos del intérprete NTRUN. Deben funcionar antes de que exista la shell, desde el entorno de desarrollo autorizado. Se propone comenzar con PowerShell en Windows y scripts versionados bajo `tools/` en la raíz, creados cuando exista una necesidad real. No convertirlos en dependencias del ejecutable ni exigir su instalación para utilizar el producto final.

## Catálogo inicial propuesto

Los ejemplos representan una interfaz futura, no comandos disponibles. El prefijo `nt-` y los parámetros se ratificarán antes de implementar. Las opciones de alcance son mutuamente excluyentes salvo las opciones de presentación.

| Comando propuesto | Responsabilidad |
|---|---|
| `nt-update` | Sincronizar de forma segura la rama local con su upstream y ejecutar el gate integral vigente. |
| `nt-update -GitOnly` | Sincronizar Git sin ejecutar builds ni tests. |
| `nt-update -ShellOnly` | Sincronizar Git y ejecutar el gate de shell, sin validar las demás áreas. |
| `nt-update -WebOnly` | Sincronizar Git y ejecutar el gate web, sin validar las demás áreas. |
| `nt-update -LabOnly` | Sincronizar Git y ejecutar el gate de laboratorio, sin validar las demás áreas. |
| `nt-update -DocsOnly` | Sincronizar Git y ejecutar la validación documental y de configuración. |
| `nt-check` | Ejecutar el gate integral sin sincronizar Git. |
| `nt-check -ShellOnly`, `-WebOnly`, `-LabOnly`, `-DocsOnly` | Ejecutar solo el gate indicado, sin sincronizar Git. |
| `nt-doctor` | Diagnosticar entorno, toolchains y prerrequisitos sin instalar ni modificar configuración. |
| `nt-build` | Compilar la shell, con selección de perfil y otras áreas por definir según necesidad. No equivale a superar un gate. |

La opción `-Detailed` se propone como modificador de presentación: mostrar comandos, tiempos, etapas y resultados más detallados sin alterar el alcance de las validaciones. Los modos parciales ayudan durante el desarrollo; no reemplazan el gate integral obligatorio antes de cerrar o publicar funcionalidades, definido en [TESTING.md](TESTING.md).

## Contratos operativos mínimos

- Identificar la raíz del repositorio, rama, upstream, estado local y prerrequisitos antes de ejecutar operaciones. No asumir una ruta absoluta ni un nombre de máquina.
- Las operaciones de sincronización deben preservar cambios locales y commits, usar actualización fast-forward y detenerse ante divergencia, conflictos, upstream ausente o cambios locales incompatibles. No hacer stash, reset, clean, merge, rebase, force-push ni publicar cambios automáticamente.
- Los comandos de validación reutilizarán los gates canónicos de cada área; no crear una segunda lista divergente de comprobaciones. Mantener separados sincronización, validación, compilación e instalación.
- Registrar alcance, pasos ejecutados, tiempos, código de salida y resultados por etapa. Propagar fallos mediante un código de salida distinto de cero; distinguir PASS, FAIL, NO EJECUTADO y NO APLICA. Un modo parcial nunca se anunciará como PASS integral. No omitir áreas aplicables por falta de herramientas.
- Evitar efectos secundarios inesperados: instalaciones, cambios de configuración, borrado de artefactos, reinicios y operaciones privilegiadas requieren alcance y autorización explícitos. No registrar secretos ni ejecutar experimentos inseguros como parte del mantenimiento ordinario.
- Los scripts serán versionados, documentados y probados conforme a [DEVELOPMENT.md](DEVELOPMENT.md) y [TESTING.md](TESTING.md). Incluir pruebas de argumentos inválidos, fallos de subprocesos, propagación de códigos de salida y protección de cambios locales cuando corresponda. Los alias o funciones de perfil serán opcionales; debe existir una forma directa de invocar los scripts sin modificar perfiles personales.

## Implementación progresiva

Comenzar con la automatización del gate de Rust y el comando general de validación cuando exista el primer paquete Cargo y sus pruebas. Incorporar la sincronización y los modos por área cuando sus contratos y gates sean utilizables. No crear comandos vacíos ni simular resultados de áreas no implementadas. La interfaz definitiva, el lenguaje de scripting, el mecanismo de alias y los modos adicionales se decidirán al implementar; este documento será su fuente canónica y registrará el estado real de cada comando.

La automatización no cambia las reglas de autorización de [AGENTS.md](../../AGENTS.md) ni sustituye las validaciones manuales mientras no esté disponible.
