# Registro de maquetas — Home

## HOME-V001 — Industrial Green

- Estado de diseño: seleccionado por el mantenedor como diseño de referencia principal.
- Fecha de registro: 2026-12-02.
- Procedencia: imagen conceptual generada con ChatGPT durante la exploración visual del proyecto, variante verde industrial con iluminación naranja; corresponde a la última imagen que el mantenedor eligió guardar.
- Identificador de generación: `b07255d9-bbd8-42ac-8cd6-483b854d30e4`.
- Nombre original: `a_highly_detailed_full_page_dark_cyber_industrial.png`.
- Ruta incorporada: [home-v001-industrial-green.png](mockups/home-v001-industrial-green.png).
- Formato: PNG RGB, 1199 × 1312 px, 2091878 bytes.
- SHA-256 del original: `054f1c2a96fbc8d6b0115a637fbef98bc87dfedc19aff60f8277c21fcfb36e5e`.
- SHA de blob Git del original: `0fc7b01c8322b8b2d8344c3d7535c68b8c4f2503`.
- Estado de incorporación: verificado. El mantenedor publicó el original; el árbol remoto de `f845e9dfbc049838b3ddece8b2e7f898f694084e` contiene el archivo con el mismo tamaño y SHA de blob Git que el original. El SHA-256 del original fue recalculado y coincide con el registrado; no se recalculó el SHA-256 sobre una descarga remota independiente.
- Uso: referencia conceptual interna del diseño del proyecto; no asumir que los logotipos de terceros representados en la maqueta conceden derechos de marca o reutilización de assets. Revisar recursos definitivos antes de publicación del sitio.

## Composición observada

Navegación horizontal angular en español, logotipo conceptual NTRUN_, hero con titular y terminal, banda de cinco características, panel combinado de arquitectura y rendimiento, accesos a Playground, Explorador de temas, Laboratorio de rendimiento y Diario de desarrollo, y footer técnico. Fondo industrial oscuro con verde neón y detalles naranja. Se mantiene el contenido de la composición como referencia visual; no se aprueban cifras, permisos Unix mostrados ni capacidades de comandos como contratos del producto.

La gráfica comparativa y la versión de shell visibles son ilustrativas. No hay mediciones reales ni release verificada. La referencia no sustituye futuras especificaciones responsive, de accesibilidad, contenido definitivo, assets o interacción.

## Prototipo navegable HOME-V001

- Estado: referencia interactiva preservada en modo DESIGN, no frontend de producción ni especificación definitiva.
- Fecha de incorporación: 2026-12-03. Procedencia: HTML generado durante la exploración visual y recuperado del archivo original entregado por el mantenedor.
- Ruta: [index.html](../../../../../website/prototypes/home/v001/index.html). HTML autónomo, UTF-8/LF, 70550 bytes; SHA-256 `54ea5bb4b458f47918f9d1a0d5ac4dc1d2a9f0370b18beb1e5120d8397cea119`; blob Git `7e0cecbfe2a779936b4c73eb4872c2166b92eb5b`.
- Preservar sin modificaciones; las iteraciones posteriores tendrán directorios correlativos (`v002`, etc.) solo cuando exista una variante concreta. El PNG conceptual anterior permanece intacto.
- Validación de preservación: smoke en Chromium con Playwright, contenido local aislado y red bloqueada, viewports 1440 × 900 y 390 × 844, movimiento reducido. PASS en comandos simulados `pwd`, `echo`, comando desconocido y `clear`, capas de arquitectura, Playground, temas, selector de métrica y aviso de descargas no disponibles; menú móvil en el segundo viewport. Sin errores JavaScript de página ni desbordamiento horizontal observado. No equivale a auditoría visual, accesibilidad completa o gate de producción; enlaces externos y animación activa no verificados.
- Las capturas WebP del prototipo no se incorporan en esta intervención. El stack web y sus gates de producción siguen pendientes; no se añaden dependencias ni funcionalidades al producto.

## Prototipo navegable HOME-V002 — Hero industrial

- Estado: iteración DESIGN autorizada el 2026-12-03; pendiente de aceptación visual del conjunto. Derivada de V001, preservada sin cambios.
- Ruta: [prototipo V002](../../../../../website/prototypes/home/v002/index.html). El único cambio visual es el fondo del hero: imagen WebP local, `cover`, posición central con encuadre vertical al 30 % en desktop y al fondo en mobile (hasta 760 px), degradado inferior de transición y contexto de apilado aislado. Se mantienen el SVG ambiental fuera del hero, la distribución, los textos, la terminal y las demás interacciones. La lluvia Matrix es el canvas animado existente, independiente del asset, con su control ON/OFF y reducción de movimiento.
- Asset: [ntrun-hero-industrial.webp](../../../../../website/prototypes/home/v002/assets/ntrun-hero-industrial.webp). Generado con ChatGPT (ID `6947909e-7714-44f8-ae8b-c2f74d571684`) como recreación de la ambientación conceptual, sin lluvia ni UI incrustadas; no es una extracción del PNG original. WebP con pérdida, calidad 65, método 6, 1671 × 941 px, 71772 bytes; SHA-256 `f4d0338fee2006392336aaff1269efcb906ecc28d337b1f2f8bd964643b845b2`; blob Git `a80cc9ede820a430c092c6e404e9b576daa50344`. Uso de prototipo; revisar el emblema inspirado en Rust antes de uso de producción.
- Validación local: Chromium/Playwright, red bloqueada, 1440 × 900, 375 × 667 y 390 × 844. PASS de renderizado, posición responsive, canvas activo, desactivación y reactivación, `prefers-reduced-motion`, comando simulado `pwd`, ausencia de desbordamiento horizontal y errores JavaScript de página. El navegador del entorno bloqueó navegación a archivos y HTTP local; la prueba usó `set_content` con el mismo WebP embebido temporalmente como data URL. El HTML versionado mantiene la ruta relativa; su resolución real en un navegador local queda pendiente de smoke por el mantenedor. No se ejecutó una auditoría integral de accesibilidad ni un gate de producción (stack aún no seleccionado).

## Variantes previas

Se exploraron una versión inicial en inglés, una versión en español y variantes ámbar, cian, magenta y roja, además de verde Matrix saturado. El mantenedor prefirió el verde industrial a la variante saturada; el cian quedó como exploración, no como color principal aprobado. No se incluyen imágenes de variantes descartadas en esta intervención.

## Validación de incorporación

PASS documental y de integridad Git: SHA-256 del original recalculado, tamaño y SHA de blob coincidentes con el árbol remoto, ruta existente y HEAD remoto comprobado. La incorporación no valida una implementación web ni los datos ilustrativos del diseño.

Véanse [dirección artística](../../../ART_DIRECTION.md) y [convenciones de diseño](../../../README.md).
