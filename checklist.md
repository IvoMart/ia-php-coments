# Checklist de revisión del plan

**Propósito:** registrar la revisión del plan de andamiaje contra
`requisitos/requirements.md`, `requisitos/design.md` y el alcance indicado.

**Estado:** revisión realizada. Las casillas marcadas indican que el punto fue
evaluado y que el veredicto y su justificación quedaron documentados; no indican
que la lógica funcional correspondiente esté implementada.

## Revisión de alcance y diseño

- [x] **¿Agrega algo que no está en la spec? Sí, como propuesta.** Los stubs
  `api/comments/create.php` y `api/comments/list.php` convierten los dos módulos
  lógicos descritos en `requisitos/design.md` en endpoints públicos separados.
  El diseño no prescribe rutas ni exige separar endpoints. `plan.md` lo identifica
  como decisión propuesta, no como requisito.
- [x] **¿Contradice una decisión de `design.md`? No directamente.** La estructura
  propuesta mantiene la API como frontera y puede convivir en el mismo servicio;
  sin embargo, separar endpoints es una opción de implementación, no una decisión
  tomada explícitamente en el diseño. El plan conserva el borrado deshabilitado
  según D-04.
- [x] **¿Deja para después algo que el diseño ya exige? Sí, la lógica de los
  componentes.** D-01 exige creación atómica, D-02 validación en backend y D-03
  cálculo del orden al consultar. El plan posterga su implementación porque el
  pedido limita esta entrega al andamiaje. Los stubs no satisfacen por sí solos
  esos requisitos funcionales.
- [x] **¿Implementa lógica cuando solo se pidió estructura? No.** Los stubs solo
  contienen la etiqueta de apertura de PHP; no agregan validación, consultas,
  persistencia, respuestas HTTP ni integración con `js/app.js`. `sql/seed.sql`
  contiene datos de ejemplo, no lógica de aplicación. El cambio de `schema.sql`
  para dejar solo DDL y el ajuste del README responden al pedido específico.

## Referencias

- `plan.md`: alcance propuesto, tareas, límites y estado de ejecución.
- `requisitos/design.md`: arquitectura general, estructura de módulos y D-01 a
  D-04.
- `requisitos/requirements.md`: alcance v1, features y reglas de negocio.
