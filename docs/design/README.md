# Diseño de NTRUN

Fundación visual F00.7. Fecha de registro: 2026-12-02.

| Documento | Responsabilidad |
|---|---|
| [Dirección artística](ART_DIRECTION.md) | Lenguaje visual aprobado y criterios de diseño. |
| [Identidad de marca](BRAND_IDENTITY.md) | Nombre, tratamiento gráfico conceptual e idioma; decisiones pendientes. |
| [Referencias](REFERENCES.md) | Inventario canónico de recursos externos y restricciones de uso. |
| [Registro de maquetas de home](website/pages/home/MOCKUPS.md) | Selección, procedencia, integridad y estado de incorporación de la referencia. |

## Organización y versionado

- Guardar maquetas conceptuales y referencias de diseño en `docs/design/`, separadas de los assets de producción del futuro frontend. Las maquetas de una página vivirán en su propio directorio `mockups/`; no crear directorios vacíos.
- Identificar variantes mediante página, versión correlativa y descripción en inglés (por ejemplo, `home-v001-industrial-green.png`). Conservar el original sin modificaciones destructivas; una derivación recibe otra versión y referencia a su origen.
- Registrar fecha, procedencia, estado, ruta, dimensiones, huella y permisos conocidos cuando corresponda. Diferenciar seleccionado, exploratorio, reemplazado y pendiente de incorporación.
- No publicar capturas ni código de terceros sin comprobar derechos de redistribución. La licencia MIT del proyecto no se extiende automáticamente a recursos externos.
- Una maqueta aprobada orienta fidelidad visual; la especificación de página, los tokens, las interacciones, el responsive y la accesibilidad se definirán en W01/W02. No confundir aprobación visual con implementación.

La imagen seleccionada está identificada y verificada en el entorno de trabajo, pero su incorporación binaria al repositorio sigue pendiente; véase el registro de maquetas. No se considera cerrada F00.7 hasta comprobar ese archivo en Git.

Véase el [roadmap web](../roadmap/WEBSITE.md).
