# Estado y continuidad

**Fecha de corte de la evidencia:** 2026-12-03. **Etapa:** fundación F00 cerrada; preparación de la etapa educativa 00, previa al primer paquete Cargo.

## Repositorio

- Repositorio público: [OrnluX/ntrun](https://github.com/OrnluX/ntrun), licencia MIT.
- Rama estable y predeterminada: `main`; renombrado de `master` ejecutado por el mantenedor y verificado el 2026-12-03. La única rama remota conserva el HEAD `079bf0898adb3afde10726bc2e11837ca0528171` al momento del renombrado.
- Commit inicial: `c81edfcf5c5746f7f8ffced4f90890e821319ce4`.
- Gobernanza publicada y verificada en `e0fb09b78997395f01f7f9da87aba03b11008a09` (base de la intervención F00.5).
- Fundación documental F00.5 publicada y verificada en `674c76fab247a92e22478ce3411f8097a6ef133b` (base de la intervención F00.6).
- Registro inicial de ADR F00.6 publicado y verificado en `5c87b1ab0446e61dfa056332d0c800a0e22f20cd` (base de F00.7).
- Fundación de diseño publicada en `5314ddfb78bfea28eea2a6c80c5ba8f4e5854dc5`; PNG original incorporado y verificado en `f845e9dfbc049838b3ddece8b2e7f898f694084e`.
- Cierre de F00.7 publicado y verificado en `52fa76d9aa62bb55f1ea638f53deb073de5c749e` (base de F00.8).
- Estándares y configuración F00.8 publicados en `079bf0898adb3afde10726bc2e11837ca0528171`.
- Cierre de F00.8 publicado y verificado en `787cede6d120a07a8d074c9cab2162bd471a6d72` (base de F00.9).
- No hay evidencia de paquete Cargo, código fuente de shell, framework web, CI ni benchmarks reales. Existe un prototipo web navegable con comprobaciones focalizadas registradas, independiente de un frontend de producción. No existen funcionalidades de shell publicables como implementadas.

## Fundación

| Etapa | Estado al corte | Entregable |
|---|---|---|
| F00.1 | Aprobada | Identidad, MIT, visibilidad e idiomas. |
| F00.2 | Aprobada | Monorepo y convenciones iniciales. |
| F00.3 | Validada | Repositorio remoto creado y clonación local informada por el mantenedor. |
| F00.4 | Validada | Cinco AGENTS.md publicados; HEAD e integridad de blobs verificados. |
| F00.5 | Cerrada | Índice, cinco documentos de proyecto y tres roadmaps incorporados en el commit de fundación documental. |
| F00.6 | Cerrada | Nueve ADR aceptados, índice y plantilla incorporados; validación documental, no funcional. |
| F00.7 | Cerrada | Dirección artística, identidad, referencias y maqueta original versionada; integridad Git verificada. |
| F00.8 | Cerrada | Estándares, configuración y guía de contribución versionados; rama `main` verificada. Pruebas aisladas de Git realizadas en F00.9; aplicación en Windows y editor real pendiente. |
| F00.9 | Cerrada | [Revisión integral y resolución de FND-01 a FND-04](FOUNDATION_REVIEW.md). |

## Continuidad

El mantenedor está estudiando Rust y ha solicitado conservar el carácter educativo de la shell. El sitio web puede avanzar independientemente como actividad recreativa. La dirección Cyberpunk Industrial y la variante verde de la home son la referencia visual. La composición del prototipo navegable fue aceptada el 2026-12-03; su [cierre DESIGN](../design/ART_DIRECTION.md#cierre-de-la-iteración-de-home--2026-12-03) registra las decisiones y los pendientes de producción. Los tokens, assets y contratos definitivos aún requieren especificación. La [fundación de diseño](../design/README.md) y el [registro de la maqueta](../design/website/pages/home/MOCKUPS.md) documentan la selección y huella del PNG original; la imagen está incorporada y su blob Git coincide con el original.

El [registro inicial de ADR](../decisions/README.md) conserva las nueve decisiones ratificadas durante F00.6. F00.7 está cerrada. Los [estándares de ingeniería](../engineering/README.md) de F00.8 están aprobados y registrados; el renombrado a `main` fue verificado. F00.8 queda cerrada en alcance de definición y configuración. La [revisión integral F00.9](FOUNDATION_REVIEW.md) está cerrada. La próxima intervención es la etapa 00 de aprendizaje y shell, con verificación de la toolchain nativa; W01 puede avanzar de forma independiente. No inicializar Cargo ni un framework web antes de la etapa y autorización correspondientes. El aprendizaje técnico sigue el [roadmap educativo](../roadmap/LEARNING.md); el producto y sitio tienen sus planes independientes.

Los agentes deben verificar el HEAD actual y las instrucciones vigentes al retomar una tarea. Los hashes anteriores son evidencia histórica, no una afirmación de HEAD futuro.
