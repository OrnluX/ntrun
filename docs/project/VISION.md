# Visión del proyecto

**Identidad aprobada:** NTRUN · proyecto público · licencia MIT.

## Propósito

Construir desde cero una shell moderna, nativa, ligera, rápida, segura y extensible en Rust, con Windows como plataforma prioritaria y una futura posibilidad de portabilidad a Linux. La aspiración es que pueda convertirse progresivamente en un reemplazo cotidiano de PowerShell para desarrollo, automatización y administración del sistema, sin exigir compatibilidad total con su lenguaje o módulos .NET.

La sintaxis se inspira en Bash y el ecosistema de Ubuntu/Linux para transferir conocimientos entre plataformas. NTRUN es inicialmente una shell alojada por un emulador de terminal existente, no un emulador gráfico propio.

## Objetivos simultáneos

- **Producto:** construir software real con calidad profesional, contratos claros, seguridad, rendimiento medido y mantenimiento sostenible.
- **Aprendizaje:** que el mantenedor escriba una parte sustancial del código y comprenda Rust, memoria, compilación, programación de sistemas, APIs del SO, kernel y hardware.
- **Exploración creativa:** desarrollar en paralelo un sitio público y una identidad Cyberpunk Industrial con predominio del verde neón. La web permite experimentar con diseño sin interrumpir el aprendizaje de Rust.

Es un proyecto personal, recreativo y educativo, sin plazos comerciales. La comprensión es parte del proceso; no sustituye la calidad del producto final.

## Organización y público

El monorepo separa el producto nativo (`shell/`), el sitio (`website/`), los experimentos (`lab/`) y la documentación (`docs/`). El software apunta a usuarios técnicos que buscan una experiencia de comandos familiar en Windows, y la investigación pública puede resultar útil a quienes estudian Rust y sistemas. No se presupone una comunidad, una distribución ni una fecha de release ya existentes.

La identidad visual no debe sacrificar legibilidad, accesibilidad ni velocidad. Las características y cifras que se comuniquen al público deberán corresponder al estado real.

Véanse [alcance](SCOPE.md), [principios](PRINCIPLES.md) y [estado](STATUS.md).
