# ADR-0005 — Paquete Cargo inicial sin dependencias externas

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Estructura Rust.
- Decisiones relacionadas: [ADR-0001](ADR-0001-rust-core-language.md), [ADR-0006](ADR-0006-monorepo.md), [ADR-0007](ADR-0007-independent-product-website-lab.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

El producto aún no tiene código. El mantenedor quiere comprender Cargo, compilación y Rust mediante una evolución incremental.

## Restricciones

No inicializar Cargo durante la fundación documental. Evitar módulos vacíos, runtimes y abstracciones prematuras; las dependencias futuras necesitan justificación y autorización.

## Alternativas consideradas

- Workspace con múltiples paquetes desde el inicio: aporta separación temprana, pero introduce límites aún no demostrados.
- Usar bibliotecas de REPL, parsing y plataforma desde el primer ejercicio: aceleraría funcionalidades, pero ocultaría mecanismos que se pretende estudiar.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Iniciar, durante la etapa educativa autorizada, un único paquete Cargo binario en `shell/`, con `src/main.rs` y biblioteca estándar, sin dependencias externas inicialmente. Evolucionar módulos, crates y workspaces según necesidades comprobadas.

## Consecuencias y riesgos

Menor complejidad y mejor visibilidad del comportamiento inicial. Algunas capacidades deberán implementarse didácticamente o posponerse hasta evaluar bibliotecas apropiadas. No se establece una prohibición permanente de dependencias.

## Validación

Al inicializar, verificar manifiesto, lockfile cuando corresponda, árbol de dependencias y compilación del binario. No hay paquete Cargo ni build que validar en F00.6.

## Referencias

- [Alcance](../project/SCOPE.md)
- [Principios](../project/PRINCIPLES.md)
- [Roadmap de shell](../roadmap/SHELL.md)
- [Cargo: Package Layout](https://doc.rust-lang.org/cargo/guide/project-layout.html)
- [Cargo: Workspaces](https://doc.rust-lang.org/cargo/reference/workspaces.html)
