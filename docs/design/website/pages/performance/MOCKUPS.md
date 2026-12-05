# Registro de maquetas — Performance Lab

## PERFORMANCE-V001 — Industrial Benchmark Station

- Fecha: 2026-12-05.
- Estado: composición conceptual aprobada por el mantenedor; primera implementación navegable DESIGN, aceptación visual pendiente.
- Original: [performance-v001-industrial-benchmark-station.svg](mockups/performance-v001-industrial-benchmark-station.svg), exportado de la propuesta vectorial de ChatGPT y adjuntado por el mantenedor como `descarga(2).svg`. 11524 bytes; viewBox 1100 × 760; SHA-256 `f290201e76ed56f1274f8b4873b8426162844a40d16297cd246ea010f12f1485`; blob Git `7eb8e96cea1f48d6403e3dcf9321fedb0861ed97`. Huella del archivo local calculada y coincidencia exacta con el blob creado en GitHub, sin reconstrucción ni recodificación.

## Composición y alcance

Industrial Benchmark Station con Precision Instruments y System Diagnostics Center: encabezado de estación, cuatro instrumentos de metas exploratorias, barra de modos, configuración lateral y visualización dominante, ficha de entorno, protocolo, barra técnica y footer común. Geometría angular, grilla discreta, superficies oscuras y tokens de tema compartidos. Oxanium e IBM Plex Mono locales. La lluvia Matrix está desactivada en esta página para evitar trabajo periódico decorativo; no se modifica su funcionamiento en las demás páginas. Sin gráficas animadas ni cifras sintéticas. El SVG original es referencia conceptual, no una captura de implementación.

Ruta estable: [website/prototypes/performance/index.html](../../../../../website/prototypes/performance/index.html). HTML/CSS/JS nativos, sin dependencias, build ni servidor. Se reutilizan chrome.js, site.css y site.js; los accesos Rendimiento del header y de home navegan a la estación. Ver método utiliza `?view=method`, preservado por la propagación de temas. El diálogo anterior de rendimiento se retira por quedar reemplazado; el gráfico ilustrativo aprobado de la home permanece intacto. Las otras páginas no cambian su composición.

## Modelo e interacciones

Modelo separado de DOM: siete métricas con escenarios dependientes y selección de estadísticos (p50, p95, media y máximo cuando hay observaciones repetidas; no aplican al tamaño de un artefacto concreto); cinco shells, cuatro vistas, inspector y seis fases de metodología, expansión/restauración. Se admite una selección vacía de shells con estado explícito. El inspector conserva la selección y muestra trece campos sin evidencia; exportación deshabilitada. En anchos hasta 950 px la configuración se abre en un panel inferior; el inspector es bajo demanda en cualquier ancho. Los paneles se mueven al mismo diálogo, no se duplican. Se conserva foco al cerrar cuando el elemento de origen sigue disponible. La UI usa controles nativos, etiquetas, estados aria y reducción de movimiento; estos aspectos requieren smoke real para confirmar su comportamiento.

Comparativa con líneas discontinuas no proporcionales, unidades y dirección deseable; distribución con superficies vacías de histograma, caja y dispersión (sin suponer normalidad); evolución sin puntos históricos, esperando baseline. MB se identifica como decimal (10⁶ bytes); no se fija un presupuesto definitivo ni se convierte MB a MiB. No hay resultado numérico ni cantidad de muestras conocida: los datos ausentes se representan mediante null en el modelo y — o No disponible en la interfaz. No se define aún un contrato de importación. La ficha de entorno distingue Windows nativo y release previstos de hardware y configuración pendientes. Sin acceso al host, ejecución de comandos, telemetría ni detección de hardware.

## Metodología y referencias

Fuentes canónicas: [metas exploratorias](../../../../roadmap/SHELL.md), [ingeniería de rendimiento](../../../../engineering/PERFORMANCE.md), [ADR-0008](../../../../decisions/ADR-0008-evidence-based-performance.md). El recorrido de seis fases reorganiza esas reglas para lectura interactiva; no constituye un nuevo contrato de benchmarking. Separar intérprete, emulador, WSL, condiciones y operaciones equivalentes. No afirmar superioridad ni considerar metas como resultados.

Consultadas el 2026-12-05: [Rust Instant](https://doc.rust-lang.org/stable/std/time/struct.Instant.html), [Cargo profiles](https://doc.rust-lang.org/cargo/reference/profiles.html), [Hyperfine](https://github.com/sharkdp/hyperfine), [VMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/vmmap) y [Windows Performance Recorder](https://learn.microsoft.com/en-us/windows-hardware/test/wpt/windows-performance-recorder). Herramientas candidatas, no ejecutadas ni incorporadas al sitio.

## Validación inicial

Base remota: `ed82cd20f7049737823e0f00d9921874f9956825`.

- PASS — suite del modelo Performance Lab: 236 aserciones; suite Playground: 19; suite Architecture: 48. Se ejecutó el código exacto de las suites y modelos en V8 con un adaptador de las operaciones de aserción utilizadas, no el comando Node en un checkout local.
- PASS — comportamiento del script Performance Lab con doble de DOM: 29 aserciones desktop y 29 mobile (configuración, escenarios, estadísticas, vistas, inspector, restauración de foco simulada, selección vacía, expansión, fases, tema y cambio de ancho).
- PASS — 30 aserciones sobre las funciones compartidas de tema, con DOM y URL simulados: cinco presets, acento personalizado oscuro, tamaño de terminal, eventos, parámetros de navegación y conservación de vista metodológica; entradas inválidas rechazadas.
- PASS — sintaxis de scripts de los cuatro prototipos y del runtime común (parseo V8), 47 identificadores de Performance Lab sin duplicados, referencias ARIA/controles presentes, 50 referencias relativas inspeccionadas en las cuatro páginas y chrome común. Una sola fuente de header/footer y diálogos comunes. Integridad del SVG verificada por blob.
- NO EJECUTADO — navegador real sobre el conjunto exacto: Chromium existe localmente, pero el entorno no puede clonar por DNS y la descarga alternativa del repositorio tampoco está disponible. Las pruebas con dobles no certifican geometría, overflow, contraste, foco real, teclado, lectores de pantalla, renderizado de fuentes ni reducción de movimiento efectiva. Pendiente smoke desktop/mobile de las cuatro páginas y aceptación del mantenedor.
- NO APLICA — gates Cargo de shell/lab: el árbol base no contiene Cargo.toml. No existe framework ni gate web de producción aprobado, workflow CI o benchmark real que ejecutar. Validaciones de esta iteración DESIGN no equivalen a un PASS integral de producción.

Comandos de reproducción desde la raíz con Node instalado:

```powershell
node website/prototypes/performance/tests/model.test.cjs
node website/prototypes/playground/tests/workspace.test.cjs
node website/prototypes/architecture/tests/model.test.cjs
node --check website/prototypes/performance/model.js
node --check website/prototypes/performance/performance.js
node --check website/prototypes/shared/chrome.js
node --check website/prototypes/shared/site.js
Start-Process (Resolve-Path '.\website\prototypes\performance\index.html')
```

No se cierra W01/W02 ni se declara la página aceptada; la línea base, condiciones comparables, importación, gráficos con datos reales y validación visual permanecen pendientes.
