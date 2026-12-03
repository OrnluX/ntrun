# Estándares de código

## Rust

Usar Rust idiomático, identificadores descriptivos en inglés, funciones con responsabilidades claras, visibilidad mínima necesaria y documentación de contratos e invariantes. Adoptar rustfmt con su configuración estándar; no crear excepciones de formato sin necesidad demostrada. La edición inicial será 2024 conforme al [ADR-0001](../decisions/ADR-0001-rust-core-language.md).

Preferir tipos y ownership claros, préstamos cuando tengan sentido y asignaciones justificadas. No introducir abstracciones, traits, concurrencia o clonaciones para resolver problemas todavía inexistentes. Separar lenguaje, ejecución y plataforma cuando se justifique. Mantener las APIs de Windows detrás de límites comprobables y documentados.

## Errores

Modelar fallos recuperables con `Result` y ausencias legítimas con `Option`. Propagar o manejar explícitamente errores, preservando contexto útil. No convertir entradas inválidas, EOF, errores de E/S o fallos externos en panics injustificados. Reservar `unwrap` y `expect` para invariantes justificadas o tests y ejemplos didácticos donde correspondan. No ocultar fallos con valores por defecto arbitrarios.

Distinguir mensajes de usuario, diagnósticos internos y códigos de salida; no fijar todavía la taxonomía definitiva de errores. Evitar imprimir secretos y mantener stdout/stderr separados.

## Seguridad

`unsafe` queda prohibido en el código inicial del producto. Cualquier excepción futura requiere autorización específica, justificación, aislamiento de la frontera, documentación SAFETY de invariantes y precondiciones, pruebas y revisión. No imponer la prohibición como restricción irreversible del lenguaje para todo el proyecto; el mecanismo de lint se establecerá al crear el paquete. Los experimentos de laboratorio se rigen por sus reglas de aislamiento.

Tratar entradas y argumentos externos como datos, respetar quoting, permisos y recursos del SO. No concatenar comandos para reinterpretarlos por otra shell sin una necesidad y contrato explícitos. Evitar elevación automática y operaciones destructivas sobre datos reales durante pruebas. Priorizar corrección frente a microoptimizaciones.

## Análisis estático

Clippy con warnings como errores en el gate aprobado. No silenciar lints para conseguir PASS; cualquier excepción necesita razón, alcance mínimo y revisión. Los lints adicionales y reglas del compilador se incorporarán con evidencia y según la etapa.

La web tendrá estándares específicos cuando se seleccione su stack; no se presupone TypeScript, framework ni linter. Los principios de accesibilidad y fidelidad visual están en [dirección artística](../design/ART_DIRECTION.md).

## Referencias

- [Rust Reference](https://doc.rust-lang.org/reference/), [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/), [Rustonomicon](https://doc.rust-lang.org/nomicon/).
- [Rustfmt](https://github.com/rust-lang/rustfmt), [Clippy](https://doc.rust-lang.org/clippy/usage.html).
