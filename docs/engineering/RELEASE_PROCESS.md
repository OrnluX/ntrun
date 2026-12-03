# Versionado y releases

Aplicar [Semantic Versioning](https://semver.org/) a las versiones publicadas de la shell. Durante el desarrollo inicial utilizar 0.x.y; 1.0.0 se reservará para una API/contrato público estable con criterios definidos y evidencia suficiente. No fijar todavía una fecha de release ni declarar disponible una versión no construida.

Documentar cambios de comportamiento, incompatibilidades y limitaciones. El sitio y laboratorio no están obligados a compartir el número de versión ni el ciclo de releases de la shell.

## Condiciones de publicación

Antes de una release del producto:

- Definir alcance, versión, plataformas soportadas y criterios de aceptación.
- Ejecutar gates vigentes y pruebas de instalación/ejecución en los entornos soportados cuando corresponda.
- Revisar dependencias, licencias, seguridad, contratos y regresiones de rendimiento relevantes.
- Registrar commit, toolchain, configuración de compilación, artefactos y huellas de integridad; preparar notas de release y documentación veraz.
- Obtener autorización específica de publicación. Crear tags y releases solo cuando se aprueben, sin confundir un commit con una release.

Los formatos de distribución, instalador, firma digital, canales de actualización y matriz de arquitecturas se decidirán posteriormente. GitHub Actions se utilizará para CI futura; la automatización de releases requerirá diseño y autorización. No publicar enlaces de descarga ficticios ni binarios de ejercicios como versiones del producto.

En F00.8 no existe una release ni binario distribuible.
