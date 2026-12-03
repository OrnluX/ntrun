# Dirección artística

**Estado:** dirección general aprobada; composición principal de la home aceptada como prototipo DESIGN el 2026-12-03. Especificación y frontend de producción pendientes.
**Fecha de registro:** 2026-12-02.

## Identidad visual

Cyberpunk Industrial con influencia Matrix. El sitio debe transmitir precisión, velocidad, control e ingeniería futurista. La referencia principal es la variante verde seleccionada de la home, no la variante verde saturada y monocromática que el mantenedor descartó por resultar demasiado Matrix.

La composición combina superficies oscuras, acentos verde neón, iluminación industrial naranja, materiales metálicos, tuberías, grillas técnicas, geometría angular y paneles de consola. El verde domina la interfaz; los demás colores cumplen un papel de contraste ambiental o semántico. No se han aprobado valores HEX exactos.

## Lenguaje visual y composición

La [maqueta seleccionada](website/pages/home/MOCKUPS.md) muestra navegación angular, hero con mensaje principal y terminal conceptual, cinco características, panel de arquitectura y rendimiento, cuatro accesos a experiencias del sitio y footer técnico. Conservar el contenido y la distribución de la referencia en exploraciones de color y cambios visuales acotados, salvo solicitud expresa.

Los cuatro [recursos de Uilora](REFERENCES.md) aportan inspiración para navegación, formularios, notificaciones y acordeones. Su adaptación no está aprobada componente por componente; no se presupone reutilización de código ni de sus animaciones.

## Experiencia y límites

Se aprobaron como conceptos de sitio la terminal interactiva simulada, Matrix rain ambiental, visualización interactiva de arquitectura, Performance Lab, Theme Playground, documentación, roadmap y Dev Log. Existen demostraciones navegables en el prototipo; no son funcionalidades del sitio de producción ni de la shell.

La ambientación debe ser compatible con legibilidad, accesibilidad, teclado, foco visible, contraste y reducción de movimiento. Los efectos no deben obligar a mantener trabajo constante de CPU/GPU. El contenido público distinguirá objetivos, simulaciones y resultados reales; las cifras de la maqueta son ilustrativas.

## Tipografía del prototipo navegable

Combinación aprobada para explorar la fidelidad al concepto original (2026-12-03): Oxanium para títulos; IBM Plex Mono para párrafos, navegación, terminal, botones e indicadores técnicos. El wordmark definitivo de esta iteración es SVG, independiente de las fuentes. Las familias son una aproximación visual, no una identificación exacta de la tipografía generada en la imagen. Se alojan localmente en `website/prototypes/home/assets/fonts/`, sin CDN ni dependencias de npm. Oxanium variable 200–800 procede de [Google Fonts](https://github.com/google/fonts/tree/main/ofl/oxanium) en TTF (blob `ead485c7bf517197db91ef657614ac37d8007775`); IBM Plex Mono 400 y 700, de [IBM Plex](https://github.com/IBM/plex/tree/master/packages/plex-mono/fonts/split/woff2), usa los WOFF2 Latin1 originales (blobs `2fdc4b550f9be2dccb63b410adad1967bf6ed30d` y `bf0ed760db8037cefb01390f22172b5d6ce99ac8`), con fallback para otros caracteres. Ambas licencias SIL OFL 1.1 se conservan junto a los archivos. La conversión de Oxanium a WOFF2 y la aceptación visual con las fuentes reales quedan pendientes; los tamaños y pesos definitivos se ajustarán durante el diseño, sin declararlos cerrados.

## Header del prototipo

La navegación de escritorio adopta un marco inclinado independiente, chasis exterior angular con escalón inferior y botón de descarga biselado; el logo del header utiliza un [wordmark SVG propio](../../website/prototypes/home/assets/ntrun-wordmark.svg), trazado a partir de la referencia conceptual en inglés aportada por el mantenedor: símbolo verde, letras condensadas de geometría angular con degradado verde a blanco verdoso y cursor verde. No depende de fuentes ni representa todavía una marca definitiva. El mantenedor aceptó su apariencia en la home; el footer reutiliza el mismo SVG. El enlace conserva su nombre accesible. El acceso al repositorio muestra solo el icono GitHub de [Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/github.svg), CC BY 4.0, copyright 2024 Fonticons, Inc.; se conserva atribución en el SVG. La navegación mantiene los textos en español y las interacciones existentes, con segunda fila en anchos intermedios y menú compacto en mobile. Es una aproximación aceptada para el prototipo, no una especificación definitiva de marca.

## Terminal del hero

Marco angular continuo con iluminación perimetral estática construida en CSS, sin recursos rasterizados adicionales; salida inicial visible, barra de desplazamiento fina, directorios en cian, usuario y ruta diferenciados, y cursor de bloque al estar vacío el campo de comando. El cursor parpadea solo al enfocar la entrada y respeta la reducción de movimiento. La terminal conserva los comandos simulados, historial, selector de temas y la identificación de vista conceptual. El tratamiento visual se limita al hero; las terminales de los diálogos mantienen su apariencia. Aproximación al diseño de referencia aceptada en el prototipo.

## Ambientación inferior y tarjetas de experiencias

El fondo industrial inferior sustituye visualmente la escena vectorial desde el final del hero hasta el footer. Se integra mediante CSS con transición oscura superior, encuadre inferior y ajuste mobile. Las cuatro tarjetas conservan textos, enlaces y diálogos; sus ilustraciones sintéticas se sustituyen por WebP decorativos locales, con carga diferida, recorte angular y títulos de menor tamaño y peso. El gráfico ilustrativo mantiene la identificación «GRÁFICO DECORATIVO»; no representa benchmarks. El panel de rendimiento y la geometría del footer se ajustan en la intervención descrita más abajo. La escena SVG previa se mantiene detrás del header.

Recursos generados con ChatGPT a partir de la referencia conceptual y optimizados para esta maqueta el 2026-12-03 (WebP con pérdida, calidad 75, método 6, sin EXIF/XMP). Se reutilizan los archivos aprobados sin recodificación:

| Asset | Dimensiones | Bytes | Identificador de generación |
|---|---:|---:|---|
| [ntrun-lower-industrial.webp](../../website/prototypes/home/assets/ntrun-lower-industrial.webp) | 1916 × 821 | 104908 | `2a6e7d0c-f731-4e83-8f4e-9ecd0da6bf29` |
| [ntrun-playground.webp](../../website/prototypes/home/assets/ntrun-playground.webp) | 800 × 450 | 38830 | `ce0b4ac4-e5a8-4649-8f1b-7a6531c0ba2d` |
| [ntrun-themes.webp](../../website/prototypes/home/assets/ntrun-themes.webp) | 800 × 450 | 44590 | `c5a204f6-16b8-4f6e-b438-7095ae31f836` |
| [ntrun-performance.webp](../../website/prototypes/home/assets/ntrun-performance.webp) | 800 × 450 | 31566 | `bc68eed9-888c-4699-89ac-23af3100cce2` |
| [ntrun-devlog.webp](../../website/prototypes/home/assets/ntrun-devlog.webp) | 800 × 450 | 64330 | `2cc62760-e33e-4ba6-b2fe-befcd3493805` |

Total: 284224 bytes. Verificar condiciones de uso del emblema inspirado en Rust antes del sitio de producción. Validación focalizada: Chromium a 320, 375, 390, 768, 1024, 1280, 1440, 1600 y 1920 px, con movimiento reducido y recursos WebP embebidos temporalmente en una copia local previa del prototipo con fuentes de respaldo (navegación local bloqueada). PASS de carga de imágenes, extensión del fondo hasta el footer, apertura/cierre de los cuatro diálogos y ausencia de desbordamiento horizontal y errores JS en dicha copia. Integridad de los cinco blobs remotos verificada; la aceptación visual del HTML vigente con fuentes reales y la carga por ruta relativa quedan pendientes. No se añade framework ni se ejecuta gate de producción.

## Diagrama conceptual de arquitectura

Se refina el diagrama existente con módulos SVG volumétricos, circuitería, chasis técnico, conectores y nodos luminosos. Las etiquetas técnicas se presentan en inglés (Parser, Execution, Pipelines y OS Interface), conservando el título y las descripciones en español y su carácter conceptual. La selección persistente por clic, toque o teclado mantiene el contrato de actualización de la descripción; el hover y el foco resaltan temporalmente la placa, etiqueta y conector correspondientes. La entrada ensambla las cuatro placas desde Parser hasta OS Interface mediante desplazamiento vertical y fundido escalonado (320 ms por placa, desfase de 105 ms), seguido del encendido de conectores; duración máxima aproximada: 890 ms. Se activa cada vez que el diagrama vuelve a alcanzar un 25 % de visibilidad tras salir completamente del viewport. IntersectionObserver permanece registrado con umbrales 0 y 25 %; no se repite mientras el diagrama siga parcialmente visible. Se conserva la selección del módulo y se evita ocultar el diagrama si mantiene el foco de teclado. Sin animaciones permanentes ni dependencias nuevas. Con reducción de movimiento, o sin soporte del observador, el diagrama se muestra directamente; al cambiar a movimiento reducido se cancela el efecto. El acceso por teclado no queda bloqueado por la entrada.

Validación focalizada de la propuesta en Chromium sobre copia local previa, con fuentes de respaldo: 320, 375, 390, 768, 1024, 1280, 1440, 1600 y 1920 px; selección por clic en placa y etiqueta, teclado, actualización de descripción, hover y restauración, ausencia de desbordamiento horizontal y errores JS. Comprobada originalmente la secuencia escalonada y la reducción de movimiento inicial y dinámica. Ajuste posterior de reentrada: Chromium a 1440 × 700 y 375 × 812 px sobre la copia local previa con el mismo parche JS, PASS de repetición tras salida completa, ausencia de bucle mientras permanece visible, conservación de selección y cambios dinámicos de movimiento reducido, sin errores JS. Se comprueba que el parche aplicado al HTML remoto coincide con las secciones de origen utilizadas en las pruebas. Pendiente de aceptación visual en el navegador del mantenedor con fuentes reales; no constituye gate integral de producción.

## Superficies y marcos de la home

Ajuste visual autorizado a partir de la comparación de la maqueta con la referencia conceptual: las cinco tarjetas de características, el panel de arquitectura/rendimiento y las cuatro tarjetas de experiencias utilizan superficies negro verdoso translúcidas sobre el fondo ambiental, con el perímetro angular separado del relleno mediante un pseudoelemento recortado. La grilla verde conserva sus líneas de 1 px cada 18 px y opacidad de 9 %. Los marcos incorporan degradados de intensidad, reflejos localizados en las esquinas y halos exteriores estáticos, más moderados en el panel central; el header recibe un tratamiento afín. El recorte angular se mantiene en el perímetro y la superficie interior, no en el contenedor exterior, para permitir el halo sin recortarlo. Las tarjetas de experiencias refuerzan su iluminación en hover y foco visible. Se conservan las transparencias de base, sin nuevas imágenes, animaciones ni dependencias. El botón Explorar arquitectura recibe un contorno biselado completo. Las superficies de las placas SVG se oscurecen y el brillo se concentra en los cantos inferiores. No se alteran dimensiones, tipografía, imágenes, datos de rendimiento ni lógica de interacción o animación. Validación estática de alcance; comprobación visual en navegador pendiente.

## Panel de rendimiento ilustrativo y footer

Se autorizan datos ficticios exclusivamente para evaluar el diseño del prototipo. El encabezado muestra únicamente «// RENDIMIENTO» y la nota identifica discretamente los valores como ejemplo de arranque; no representan benchmarks, estimaciones ni objetivos. Valores de ejemplo de arranque en ms: NTRUN 24, PowerShell 7 240, CMD 48, Bash (WSL) 180 y Nushell 96. Escala común de 0 a 240 ms. Las barras se llenan mediante transformaciones CSS de 580 ms con desfase de 65 ms, hasta 840 ms en total, al alcanzar el 25 % de visibilidad; se preparan de nuevo al salir completamente del viewport. Se muestran llenas con movimiento reducido o sin soporte de IntersectionObserver. No se modifican los resultados pendientes ni la metodología del diálogo Performance Lab. Eliminar los datos ficticios antes de publicar el sitio de producción.

El footer reutiliza el wordmark SVG y el icono GitHub del header (se conserva la atribución de Font Awesome), con chasis angular compacto, franjas industriales CSS, iluminación perimetral y adaptación a tablet/mobile. Conserva el enlace al inicio, repositorio, control Matrix y diálogo de documentación/licencia MIT. No añade dependencias ni assets.

Validación focalizada en Chromium sobre una copia local previa del prototipo con fuentes de respaldo y el mismo parche de CSS/JS/markup (wordmark embebido y posible icono de respaldo en el footer): a 320, 375, 768, 1024 y 1440 px, PASS de llenado, reentrada, no repetición mientras visible, movimiento reducido dinámico, controles Matrix y documentación y ausencia de desbordamiento y errores JS; a 1920 px, PASS de estado final, controles y layout, sin ejercitar reentrada porque el panel era visible inicialmente. Fallback sin observador comprobado de forma aislada. Coincidencia de los fragmentos de parche verificada antes de publicar; falta comprobación del HTML remoto exacto con sus fuentes y recursos reales. No hay stack ni gate de producción aprobado.

## Tema cromático global y CTA de arquitectura

El Theme Playground conserva los cinco temas Matrix, Amber, Cyber, Ghost y Cyan, el color personalizado y el tamaño de fuente de la terminal. La previsualización cromática abarca todo el diálogo (superficie, cabecera, bordes, controles, selección, textos de acento, halo y terminal), con la misma paleta que la aplicación global pero aislada mediante variables locales. La home permanece intacta hasta pulsar «Aplicar tema a toda la web»; al cancelar se descarta la selección temporal y al reabrir se recupera la selección activa. Restablecer tema y aplicar devuelve Matrix. No se persiste entre recargas. Se parametrizan los colores de la familia verde en CSS y en los SVG de la maqueta mediante variables y colores HSL relativos; se conservan los valores originales como fallback. El acento seleccionado se ajusta hacia mayor luminosidad si es demasiado oscuro. Se mantienen los colores semánticos rojo, amarillo y el indicador verde de la terminal, así como el cian de directorios. La lluvia ambiental adopta el acento global. El wordmark, las ilustraciones y los fondos rasterizados se recolorean mediante un filtro SVG selectivo de dominancia verde, sin duplicar imágenes; los colores cálidos se preservan aproximadamente. El fondo del hero se aísla en un pseudoelemento solamente en los temas alternativos para no filtrar los textos ni la terminal. La grilla, opacidades, geometría, animaciones y contenido se conservan.

El CTA Explorar arquitectura recibe ancho máximo 270 px, altura mínima 42 px, fuente monoespaciada regular, flecha SVG del acento activo y halo reforzado al interactuar. No se introduce framework ni dependencia.

Validación focalizada de la propuesta en Chromium a 375 y 1440 px sobre copia local anterior con fuentes de respaldo, mediante contenido embebido: los cinco presets, estado al reabrir, color oscuro personalizado, restablecimiento, cancelación, ausencia de desbordamiento y errores JS superaron las comprobaciones. En una captura aislada del hero con Amber se verificó que la región verde cambia y las regiones naranjas permanecen prácticamente iguales. La navegación file:// estuvo bloqueada; quedan pendientes la comprobación del HTML remoto exacto con assets por ruta relativa, compatibilidad en otros navegadores y aceptación visual de los cinco temas. No constituye gate de producción.

## Comportamiento de los diálogos

El diálogo compartido bloquea el scroll de fondo mientras está abierto mediante overflow en html y body, con scrollbar-gutter estable y contención de overscroll. Conserva su propio desplazamiento interno y al cerrar devuelve el foco sin desplazar la página. Se limpia el ámbito de previsualización en cada cierre y apertura. No se añaden dependencias ni listeners globales de rueda o táctiles.

Validación focalizada ejecutada en Chromium sobre copia local previa del prototipo con recursos embebidos y el mismo parche de diálogo, a 375 × 667 y 1440 × 800 px: PASS de cinco colores de fondo diferenciados, aislamiento del tema activo, aplicación, cierre con Escape y X, bloqueo del fondo con rueda, conservación de scroll y ausencia de errores JS. En 375 px se comprobó además scroll interno, color personalizado oscuro, restablecimiento de Matrix y cierre por fondo. Se comprobó el bloqueo compartido al abrir los demás diálogos con disparadores visibles. La copia de prueba tenía fuentes de respaldo; la asignación adicional de --site-terminal-bg presente en el HTML remoto se conserva en el helper compartido. Validación del HTML remoto exacto y otros navegadores pendiente. Gate de producción no aplica aún (sin stack aprobado).

## Cierre de la iteración de home — 2026-12-03

El mantenedor acepta la composición principal y los últimos cambios de tema global, previsualización y diálogos, y solicita cerrar la etapa de diseño de la home para continuar diseñando otras páginas. El estado de referencia navegable es el commit [26576a7](https://github.com/OrnluX/ntrun/commit/26576a78a455bfbb7d4544090ec7f69217cc29e7); se conserva la ruta estable [website/prototypes/home/index.html](../../website/prototypes/home/index.html) y la referencia conceptual original.

Quedan aprobados en alcance DESIGN los diez bloques de la composición, las superficies oscuras translúcidas con grilla y luz perimetral, la animación de ensamblado y barras al reentrar en pantalla, el tema Matrix inicial y las variantes Amber, Cyber, Ghost y Cyan, la personalización de color y tipografía de terminal, y la previsualización aislada del diálogo con aplicación global explícita. Mantener el bloqueo de scroll de fondo de los diálogos y los controles existentes. Las siguientes páginas deberán reutilizar el lenguaje visual y sus patrones sin rediseñar la home aprobada salvo pedido concreto.

El cierre es de aceptación creativa del prototipo, no de W01/W02 completos, accesibilidad, rendimiento ni release. La evidencia visual del mantenedor y las comprobaciones focalizadas registradas no sustituyen una validación integral del HTML vigente en todos los navegadores y tamaños. En este cierre documental se verifica el árbol remoto y se mantienen intactos código y assets; no se ejecutan nuevas pruebas de navegador ni benchmarks. Los resultados históricos de cada iteración conservan su alcance original.

## Pendientes

Paleta y tipografía definitivas, logotipo, tokens, breakpoints, tamaños, motion, estados de componentes, assets de producción y especificaciones por página. La estética de la shell deberá adaptarse a ANSI/VT y al emulador anfitrión sin imponer efectos web ni contaminar salidas redirigidas.

Véanse [identidad](BRAND_IDENTITY.md), [principios](../project/PRINCIPLES.md) y [roadmap web](../roadmap/WEBSITE.md).
