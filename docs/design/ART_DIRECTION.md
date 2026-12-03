# Dirección artística

**Estado:** dirección general aprobada; detalles de implementación pendientes.
**Fecha de registro:** 2026-12-02.

## Identidad visual

Cyberpunk Industrial con influencia Matrix. El sitio debe transmitir precisión, velocidad, control e ingeniería futurista. La referencia principal es la variante verde seleccionada de la home, no la variante verde saturada y monocromática que el mantenedor descartó por resultar demasiado Matrix.

La composición combina superficies oscuras, acentos verde neón, iluminación industrial naranja, materiales metálicos, tuberías, grillas técnicas, geometría angular y paneles de consola. El verde domina la interfaz; los demás colores cumplen un papel de contraste ambiental o semántico. No se han aprobado valores HEX exactos.

## Lenguaje visual y composición

La [maqueta seleccionada](website/pages/home/MOCKUPS.md) muestra navegación angular, hero con mensaje principal y terminal conceptual, cinco características, panel de arquitectura y rendimiento, cuatro accesos a experiencias del sitio y footer técnico. Conservar el contenido y la distribución de la referencia en exploraciones de color y cambios visuales acotados, salvo solicitud expresa.

Los cuatro [recursos de Uilora](REFERENCES.md) aportan inspiración para navegación, formularios, notificaciones y acordeones. Su adaptación no está aprobada componente por componente; no se presupone reutilización de código ni de sus animaciones.

## Experiencia y límites

Se aprobaron como conceptos de sitio la terminal interactiva simulada, Matrix rain ambiental, visualización interactiva de arquitectura, Performance Lab, Theme Playground, documentación, roadmap y Dev Log. No son capacidades implementadas.

La ambientación debe ser compatible con legibilidad, accesibilidad, teclado, foco visible, contraste y reducción de movimiento. Los efectos no deben obligar a mantener trabajo constante de CPU/GPU. El contenido público distinguirá objetivos, simulaciones y resultados reales; las cifras de la maqueta son ilustrativas.

## Tipografía del prototipo navegable

Combinación aprobada para explorar la fidelidad al concepto original (2026-12-03): Oxanium para títulos, navegación y logotipo textual; IBM Plex Mono para párrafos, terminal, botones e indicadores técnicos. Las familias son una aproximación visual, no una identificación exacta de la tipografía generada en la imagen. Se alojan localmente en `website/prototypes/home/assets/fonts/`, sin CDN ni dependencias de npm. Oxanium variable 200–800 procede de [Google Fonts](https://github.com/google/fonts/tree/main/ofl/oxanium) en TTF (blob `ead485c7bf517197db91ef657614ac37d8007775`); IBM Plex Mono 400 y 700, de [IBM Plex](https://github.com/IBM/plex/tree/master/packages/plex-mono/fonts/split/woff2), usa los WOFF2 Latin1 originales (blobs `2fdc4b550f9be2dccb63b410adad1967bf6ed30d` y `bf0ed760db8037cefb01390f22172b5d6ce99ac8`), con fallback para otros caracteres. Ambas licencias SIL OFL 1.1 se conservan junto a los archivos. La conversión de Oxanium a WOFF2 y la aceptación visual con las fuentes reales quedan pendientes; los tamaños y pesos definitivos se ajustarán durante el diseño, sin declararlos cerrados.

## Header del prototipo

La navegación de escritorio adopta un marco inclinado independiente, chasis exterior angular con escalón inferior y botón de descarga biselado; el logo del header utiliza un [wordmark SVG propio](../../website/prototypes/home/assets/ntrun-wordmark.svg), trazado a partir de la referencia conceptual en inglés aportada por el mantenedor: símbolo verde, letras condensadas de geometría angular con degradado verde a blanco verdoso y cursor verde. No depende de fuentes ni representa todavía una marca definitiva; queda pendiente de aprobación visual. El enlace conserva su nombre accesible y el footer no se modifica. El acceso al repositorio muestra solo el icono GitHub de [Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/blob/6.7.2/svgs/brands/github.svg), CC BY 4.0, copyright 2024 Fonticons, Inc.; se conserva atribución en el SVG. La navegación mantiene los textos en español y las interacciones existentes, con segunda fila en anchos intermedios y menú compacto en mobile. Es una aproximación de diseño pendiente de aceptación visual, no una especificación definitiva de marca.

## Terminal del hero

Marco angular continuo con iluminación perimetral estática construida en CSS, sin recursos rasterizados adicionales; salida inicial visible, barra de desplazamiento fina, directorios en cian, usuario y ruta diferenciados, y cursor de bloque al estar vacío el campo de comando. El cursor parpadea solo al enfocar la entrada y respeta la reducción de movimiento. La terminal conserva los comandos simulados, historial, selector de temas y la identificación de vista conceptual. El tratamiento visual se limita al hero; las terminales de los diálogos mantienen su apariencia. Aproximación al diseño de referencia pendiente de aceptación visual.

## Pendientes

Paleta y tipografía definitivas, logotipo, tokens, breakpoints, tamaños, motion, estados de componentes, assets de producción y especificaciones por página. La estética de la shell deberá adaptarse a ANSI/VT y al emulador anfitrión sin imponer efectos web ni contaminar salidas redirigidas.

Véanse [identidad](BRAND_IDENTITY.md), [principios](../project/PRINCIPLES.md) y [roadmap web](../roadmap/WEBSITE.md).
