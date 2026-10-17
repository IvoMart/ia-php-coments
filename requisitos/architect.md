# Arquitectura: moderación y roles

## F-MOD-001 — Borrar un comentario ofensivo

La regla de negocio RN-005 establece que solo un moderador puede borrar un comentario. La API debe verificar el rol en el servidor antes de borrar; ocultar o mostrar controles en la interfaz no constituye autorización.

### Entrega por etapas

- **Semana 3 / v1:** no se construye autenticación ni verificación de roles. El endpoint `DELETE` permanece deshabilitado y no borra comentarios ni respuestas.
- **Semana 4:** definir e implementar cómo se verifica el rol moderador en el servidor. Al habilitar F-MOD-001, el borrado de un comentario también debe eliminar sus respuestas asociadas.

No se debe habilitar el borrado antes de completar la verificación del rol. Una identidad o rol enviado por el cliente sin una verificación confiable del servidor no satisface RN-005.
