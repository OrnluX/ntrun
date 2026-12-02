# AGENTS.md — Website

Aplicar primero `../AGENTS.md`. El sitio es independiente del ejecutable y tiene su propio ciclo de diseño, desarrollo y validación.

## 1. Propósito y estado

Presentar NTRUN y su evolución en español. Comunicar la filosofía de rendimiento nativo, bajo consumo, control y aprendizaje. El sitio puede evolucionar en paralelo con las clases de Rust; no debe bloquearlas ni forzar decisiones del núcleo. El framework, la infraestructura, las dependencias y el alojamiento todavía no se han seleccionado. No inicializarlos sin autorización.

La dirección aprobada es Cyberpunk Industrial con verde neón y estética de ingeniería futurista, no Matrix monocromática excesiva. La maqueta verde seleccionada por el mantenedor es la referencia principal una vez incorporada a `docs/design/`; si no está disponible, solicitarla antes de pretender reproducirla. No inventar valores exactos de color, tipografía, dimensiones, logotipo, animaciones o breakpoints a partir de un concepto rasterizado. `NTRUN_` es un tratamiento visual de nombre, no una marca gráfica definitivamente especificada.

## 2. Diseño y fidelidad

- Respetar composición, jerarquía, contenido y dirección artística aprobados. Ante una modificación visual concreta, no cambiar el layout, textos, paleta u otros elementos no solicitados.
- Usar geometría angular, marcos técnicos, superficies oscuras, acentos neón, indicadores de sistema y tipografía técnica según las especificaciones que se aprueben. Evitar añadir efectos por iniciativa propia.
- Registrar propuestas, referencias, versiones de maquetas y estados de aprobación en `docs/design/`; no confundir inspiración con diseño definitivo.
- Mantener componentes, tokens y estados de interacción coherentes. Incorporar un design system a medida que existan patrones confirmados; no crear un catálogo completo de componentes vacíos.
- Evaluar responsive, teclado, foco visible, lectores de pantalla, contraste, zoom y reducción de movimiento desde el diseño. No depender exclusivamente del color ni de hover para transmitir información. Los efectos glitch, CRT y Matrix rain deben ser prescindibles y no impedir lectura o interacción.

Referencias visuales aportadas (no dependencias ni permisos de redistribución):

- [REF-001 — Cyberdeck](https://www.uilora.com/get-started/web/components/navigations-structure/mega-menus/cyberdeck).
- [REF-002 — Cyberpunk Form](https://www.uilora.com/get-started/web/components/ui-components/forms/cyberpunk-form).
- [REF-003 — Cyber Toast](https://www.uilora.com/get-started/web/components/ui-components/toasts/cyber).
- [REF-004 — Cyber Terminal FAQ](https://www.uilora.com/get-started/web/components/content-blocks/faq/faq-cyber).

Verificar licencias, atribuciones y funcionamiento real antes de reutilizar código o assets; distinguir lo observado en una captura de lo verificado en una implementación.

## 3. Contenidos y demostraciones

Los conceptos acordados incluyen terminal interactiva simulada, Matrix rain ambiental, arquitectura interactiva, Performance Lab, Theme Playground, documentación, roadmap y diario de desarrollo. Son capacidades del sitio previstas, no funcionalidades implementadas.

- La terminal web es una simulación identificada como tal. No ejecutar comandos del sistema anfitrión ni otorgar acceso a secretos o servicios por defecto. Si se propone un sandbox real, requiere un diseño de aislamiento y seguridad independiente.
- Mostrar solo capacidades del producto verificadas o identificarlas como previstas/experimentales. No presentar un mockup como captura de una shell funcional.
- Los benchmarks publicados deben derivarse de resultados reproducibles, con unidades, fecha, versión, condiciones, metodología y limitaciones. No generar cifras ficticias para completar gráficas. Los prototipos deben rotular los datos sintéticos y no publicarlos como reales.
- No anunciar descargas, licencias de terceros, versiones o compatibilidades no confirmadas. Mantener documentación pública sincronizada con su fuente de verdad.

## 4. Ingeniería frontend

Priorizar HTML semántico, recursos optimizados, carga diferida cuando sea apropiada, mínimo JavaScript necesario y ausencia de trabajo constante sin utilidad. Elegir herramientas, librerías de animación y formatos de assets por evidencia y coste. Pausar efectos fuera de pantalla o con pestaña oculta cuando corresponda; respetar `prefers-reduced-motion`. No añadir backend, cuentas, analytics, cookies, servicios externos ni dependencias sin necesidad justificada y autorización.

Validar estados normal, hover, focus, active, disabled, loading y error cuando correspondan; comprobar desktop y mobile, navegación, accesibilidad y regresiones visuales. Definir métricas y gate de frontend una vez elegido el stack. No inventar resultados de Lighthouse, capturas, builds o pruebas visuales; si no se pudo abrir un navegador, declararlo. Un diseño aprobado no implica implementación aprobada, y un build exitoso no implica fidelidad visual.
