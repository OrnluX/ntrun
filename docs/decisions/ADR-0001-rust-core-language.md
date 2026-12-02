# ADR-0001 — Rust como lenguaje del núcleo

- Estado: Aceptado.
- Fecha de registro y ratificación: 2026-12-02.
- Área: Núcleo.
- Decisiones relacionadas: [ADR-0005](ADR-0005-minimal-initial-cargo-package.md), [ADR-0009](ADR-0009-native-user-mode-execution.md).
- Evidencia de aprobación: el mantenedor ratificó el conjunto ADR-0001 a ADR-0009 en F00.6 y autorizó su documentación y publicación. Base documental: `674c76fab247a92e22478ce3411f8097a6ef133b`.

## Contexto

NTRUN busca un ejecutable nativo de bajo consumo y alto rendimiento, y al mismo tiempo aprender gestión de memoria y programación de sistemas.

## Restricciones

Conservar seguridad, claridad y capacidad de integración con Windows. No asumir que el lenguaje por sí solo garantiza rendimiento o ausencia de vulnerabilidades.

## Alternativas consideradas

- C/C++: ofrecen control de bajo nivel e integración nativa; exigen mayor disciplina manual de seguridad de memoria.
- Lenguajes con runtime administrado: facilitan ciertos desarrollos, pero introducen un modelo de ejecución distinto del objetivo educativo y de las restricciones de dependencias.

Estas alternativas se registran como contraste razonado de la decisión, no como evaluaciones empíricas ejecutadas.

## Decisión

Implementar el núcleo en Rust. Usar la toolchain estable vigente y la edición 2024 mientras resulte apropiada; verificar versiones y compatibilidad antes de inicializar el paquete.

## Consecuencias y riesgos

Permite estudiar ownership, borrowing, tipos y compilación nativa. Implica una curva de aprendizaje y revisión específica de FFI y `unsafe` cuando sean necesarios. Las optimizaciones siguen sujetas a medición.

## Validación

Verificar toolchain y edición durante la etapa 00, compilar el binario inicial y revisar que las dependencias y fronteras inseguras respeten las decisiones aprobadas. No existe aún evidencia de compilación del producto.

## Referencias

- [Visión](../project/VISION.md)
- [Alcance](../project/SCOPE.md)
- [Rust Book](https://doc.rust-lang.org/book/)
- [Rust Reference](https://doc.rust-lang.org/reference/)
