========================================================================
TRAYECTO ARQUITECTOS DE ORQUESTACIÓN E INGENIERÍA IA
ACTIVIDAD · SEMANA 7 — Plan de conexión MCP
========================================================================

> Alumno: Iván Alejandro Martínez
> Fecha: 2026-11-28 · Host: OpenCode
> Spec de referencia: requisitos/requirements.md

------------------------------------------------------------------------
1. CONEXIÓN
------------------------------------------------------------------------

Base de datos: Otra
Nombre de la base / proyecto: app_comentarios · MySQL 8.4.13 local, instancia descartable
Transporte: stdio (proceso local)
Comando / URL del servidor MCP: mysql_mcp_server por stdio, instalado desde PyPI como mysql-mcp-server==0.4.5
Archivo de configuración del Host: .lab-certificacion/engram-project/opencode.json · configuración de laboratorio excluida de Git

------------------------------------------------------------------------
2. SEGURIDAD
------------------------------------------------------------------------

Usuario (rol) de base de datos: comentarios_mcp_ro · cuenta local con SELECT solo sobre app_comentarios.comments
Permisos otorgados: Solo lectura (SELECT)
Ubicación de las credenciales: Variables de entorno (.env fuera del repositorio)
Escrituras con aprobación humana: No: el servidor es solo lectura, no hay escrituras
Alcance (tablas expuestas): Solo app_comentarios.comments: id, parent_id, author, content, created_at. Consultar estructura y usar datos sintéticos de laboratorio.

------------------------------------------------------------------------
3. MAPEO SPEC ↔ ESQUEMA
------------------------------------------------------------------------

BRECHA 1
  01. Requisito de la spec: F-RES-001/CA-2, RN-001 y RN-002. CUANDO el contenido esté fuera de 3–250 o sea solo espacios, la API DEBERÁ rechazarlo.
  02. Estado en el esquema real: SHOW CREATE TABLE confirmó content TEXT NOT NULL. El guard original usaba 1000 bytes. El práctico de Semana 6 corrigió el rango en la API.
  03. Tipo de brecha: Validación faltante · Estado: Requiere ajuste
  04. Acción propuesta: Rango 3–250 corregido y comprobado en Semana 6 por HTTP. Revisar datos históricos antes de considerar un CHECK.

BRECHA 2
  01. Requisito de la spec: RN-004. CUANDO el padre sea una respuesta, la API DEBERÁ rechazar la operación.
  02. Estado en el esquema real: La FK de comments.parent_id verifica existencia. El límite de un nivel se comprueba en PHP.
  03. Tipo de brecha: Validación faltante · Estado: No bloquea
  04. Acción propuesta: Conservar la comprobación del endpoint, limitar acceso directo y verificar el rechazo con una base descartable.

BRECHA 3
  01. Requisito de la spec: F-RES-001/CA-1 y F-MOD-001/CA-3, relación con el padre y cascada.
  02. Estado en el esquema real: parent_id INT NULL y FK autorreferencial con ON DELETE CASCADE.
  03. Tipo de brecha: Sin brecha (ya soportado) · Estado: No bloquea
  04. Acción propuesta: Confirmar en la instancia desplegada. Mantener el borrado deshabilitado según RN-005.

BRECHA 4
  01. Requisito de la spec: RN-003 y F-COM-002/CA-1, autor, fecha y orden descendente.
  02. Estado en el esquema real: author obligatorio y created_at con valor por defecto. La API ordena por created_at DESC, id DESC.
  03. Tipo de brecha: Sin brecha (ya soportado) · Estado: No bloquea
  04. Acción propuesta: Contrastar con el DDL en vivo y verificar fechas empatadas.

------------------------------------------------------------------------
4. CIERRE
------------------------------------------------------------------------

Total de brechas: 2
Cómo cerró la conexión: Conexión activa y esquema leído por el agente

Síntesis final:
> Contrasté el DDL de la app con la instancia MySQL descartable. OpenCode 2.1.4 mostró comentarios-mysql conectado. Por MCP con stdio ejecuté SHOW GRANTS y comprobé SELECT acotado a comments. SHOW CREATE TABLE confirmó InnoDB, parent_id, created_at y la FK con ON DELETE CASCADE. Detecté dos brechas en el diagnóstico inicial. El rango quedó corregido en PHP durante Semana 6. A ciegas habría propuesto agregar una columna para respuestas. El esquema real mostró que ya existe y que la FK por sí sola no impide una segunda profundidad.

========================================================================
Generado el 28/11/2026, 09:26:43
