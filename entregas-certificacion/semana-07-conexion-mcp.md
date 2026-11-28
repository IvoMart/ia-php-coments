# Semana 7 · Plan de conexión MCP

**Iván Alejandro Martínez · 28/11/2026 · App de Comentarios**  
Host: OpenCode 2.1.4 y cliente de comprobación MCP. Spec: requisitos/requirements.md.

## 1. Conexión y seguridad

- MySQL 8.4.13 local de WampServer, en una instancia descartable, base app_comentarios y transporte stdio.
- Configuración de laboratorio en .lab-certificacion/engram-project/opencode.json, excluida del control de versiones. Instalé mysql-mcp-server 0.4.5 desde PyPI y usé el ejecutable mysql_mcp_server.
- Cuenta comentarios_mcp_ro de conexión local, con SELECT acotado a app_comentarios.comments y sin permisos globales. Exponer metadatos de id, parent_id, author, content y created_at. Usar datos sintéticos para verificar el acceso a filas.
- Pasar host, base, usuario y credencial desde el entorno del host. Separar esta cuenta de la cuenta de la aplicación. Ninguna escritura desde el MCP. Si se necesita un cambio de esquema, una persona revisa el SQL y usa una cuenta administrativa distinta.
- Criterio de puesta en marcha: servidor visible en OpenCode, SHOW GRANTS limitado a la tabla, SHOW CREATE TABLE exitoso y evidencia de la migración aplicada. Validar ausencia de permisos de escritura mediante los grants.

## 2. Mapeo spec ↔ esquema

| Requisito | Evidencia en el DDL versionado | Tipo y estado | Acción |
|---|---|---|---|
| F-RES-001/CA-2, RN-001 y RN-002. CUANDO el contenido esté fuera de rango o sea solo espacios, la API DEBERÁ rechazarlo. | content TEXT NOT NULL admite longitud libre y espacios. El PHP usa tope de 1000 bytes. | Validación faltante. Requiere ajuste. | Corregir el servidor y evaluar datos históricos antes de considerar un CHECK. |
| RN-004. CUANDO el padre sea una respuesta, se DEBERÁ rechazar. | La FK garantiza existencia. El límite de nivel se comprueba en PHP. | Validación ausente en la capa de datos. No bloquea el flujo por API. | Preservar la comprobación PHP, mantener el acceso MCP en lectura y verificar el rechazo en un ensayo de regresión. |
| F-RES-001/CA-1 y F-MOD-001/CA-3, vínculo al padre y cascada. | parent_id INT NULL y FK autorreferencial con ON DELETE CASCADE. | Sin brecha de esquema. | Confirmar en la instancia. Mantener borrado deshabilitado según RN-005. |
| RN-003 y F-COM-002/CA-1, autor y fecha con orden descendente. | author obligatorio, fecha por defecto y ORDER BY created_at DESC, id DESC en PHP. | Sin brecha en el flujo servido. | Comparar el DDL instalado y probar el orden ante empates de fecha. |

## 3. Cierre

Dos brechas en el diagnóstico inicial. **Conexión activa y esquema leído por MCP.** OpenCode mostró comentarios-mysql conectado. Un cliente stdio ejecutó SHOW GRANTS y confirmó SELECT acotado a comments. SHOW CREATE TABLE confirmó parent_id, created_at, la FK con cascada y el motor InnoDB en la base de pruebas. La brecha de rango ya tiene corrección comprobada en la API durante la Semana 6. El límite de profundidad en PHP sigue siendo necesario.

A ciegas habría propuesto agregar una columna para respuestas. El DDL mostró que la relación ya está modelada y que la brecha relevante es de profundidad: la FK permite referenciar una fila que también es respuesta. La consulta en vivo permitiría detectar además si falta la migración en el entorno usado para las pruebas.

