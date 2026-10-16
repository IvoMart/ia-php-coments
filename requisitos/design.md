# ARQUITECTURA GENERAL: 
sistema cliente-servidor simple; 
una interfaz consume una API que valida y persiste comentarios en una base de datos.

## DECISIONES TÉCNICAS:

- D-01 (F-COM-001, CA-3) — la creación de un comentario es atómica; se descartó permitir guardados parciales por simplicidad de manejo de errores.
- D-02 (F-COM-001, CA-2) — la validación de longitud máxima se ejecuta en el backend; se descartó validar solo en el frontend porque cualquier cliente directo a la API podría saltearla.
- D-03 (F-COM-002, CA-1) — el orden cronológico del listado se calcula en cada consulta, no se guarda precalculado; se descartó precalcularlo para evitar inconsistencias cuando se agregan comentarios nuevos entre lecturas.


## ESTRUCTURA DE MÓDULOS: 
- un módulo de comentarios (recibe, valida, persiste)
- un módulo de listado (consulta y ordena) como componentes lógicos separados, aunque convivan en el mismo servicio por ahora.

# FUERA DE ALCANCE TÉCNICO: 
- cachear el listado — evaluado y descartado por la complejidad de invalidación; 
- autenticación de usuarios — fuera de alcance porque el requirements.md tampoco la incluyó.

# DUDAS TÉCNICAS PENDIENTES: 
- qué pasa si dos comentarios se envían al mismo tiempo desde el mismo usuario — no se resolvió hoy, se registra para la Semana 5.

## DISEÑO DEL BORRADO — F-MOD-001

### Estado actual: v1 / Semana 3

- **D-04 (RN-005, F-MOD-001/CA-4, P-017):** el borrado permanece deshabilitado hasta implementar la verificación confiable del rol moderador en el servidor, según `../architect.md`. Un autor, rol o identidad enviado por el cliente no constituye autorización.
- **Contrato actual:** `DELETE api/comments.php` devuelve HTTP **405**, cabecera `Allow: GET, POST` y JSON `{"success":false,"error":"Método no permitido"}`. El rechazo ocurre antes de conectar a MySQL, consultar el identificador o modificar datos, independientemente del cuerpo o parámetros enviados. CORS anuncia únicamente GET y POST; la protección efectiva es la validación del método en PHP.
- **Sitio:** no muestra controles de borrado ni envía solicitudes DELETE para comentarios o respuestas. Ocultar controles no sustituye la autorización en la API.

### Validaciones para habilitar el borrado en Semana 4

Estas decisiones describen trabajo futuro; no habilitan el endpoint en v1.

1. Verificar en el servidor la identidad y el rol moderador antes de consultar o eliminar el comentario. Rechazar con 401 una identidad ausente o no verificada y con 403 una identidad verificada sin rol moderador. Conservar todos los datos en ambos casos (RN-005, CA-2).
2. Validar un identificador entero positivo: devolver 400 si está ausente o es inválido. Después de autorizar, comprobar que exista y sea un comentario raíz (`parent_id IS NULL`): devolver 404 si no existe y 400 si identifica una respuesta. El borrado independiente de respuestas no está definido en el alcance actual.
3. Eliminar el comentario y sus respuestas de forma atómica (CA-1 y CA-3), mediante una sentencia preparada y la clave foránea `parent_id -> comments.id ON DELETE CASCADE` de InnoDB. Verificar la restricción también en bases migradas. Ante un fallo, evitar borrados parciales y devolver 500 con un error JSON genérico; registrar el detalle en el servidor.
4. Al completar la operación, devolver 200 con `{"success":true}`. La interfaz actualizará listado y contador tras confirmar el éxito; ante un rechazo conservará el aporte. Si falla la recarga posterior, informará que el borrado se completó y permitirá reintentar la carga.
5. Antes de habilitar la ruta, definir en `architect.md` el mecanismo confiable de identidad y rol y su protección frente a solicitudes no autorizadas. Incorporar DELETE a las cabeceras de métodos permitidos únicamente al completar estas validaciones.

### Matriz de comprobación

| Etapa | Caso | Resultado esperado | Trazabilidad |
|---|---|---|---|
| v1 | DELETE con id válido, inválido, ausente o rol declarado por cliente | 405, Allow GET/POST, JSON de rechazo; sin conexión ni cambios en BD | CA-4, RN-005 |
| v1 | Listado con comentarios y respuestas | Sin controles ni solicitudes de borrado | P-017 |
| Semana 4 | Identidad ausente o no verificada | 401; datos intactos | RN-005 |
| Semana 4 | Identidad verificada sin rol moderador | 403; datos intactos | CA-2 |
| Semana 4 | Moderador con id inválido / inexistente / de respuesta | 400 / 404 / 400; datos intactos | Validación técnica de entrada |
| Semana 4 | Moderador borra comentario sin respuestas | 200; deja de aparecer al recargar | CA-1 |
| Semana 4 | Moderador borra comentario con respuestas | 200; se elimina todo el grupo, otros comentarios permanecen | CA-3 |
| Semana 4 | Falla la operación de BD | 500; sin borrado parcial | CA-3, atomicidad |

Las comprobaciones que eliminen datos se ejecutarán exclusivamente en una base aislada con registros de prueba. CA-1 a CA-3 quedan pendientes hasta Semana 4; comprobar CA-4 no significa que F-MOD-001 esté implementada por completo.
