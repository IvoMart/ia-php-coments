# Reglas del proyecto

Aplicá estas reglas al trabajar en el repositorio. Cada regla indica su origen.

## 1. Alcance y arquitectura

- No agregues autenticación, edición, reacciones, rich text ni capacidades de roles distintas de la moderación descrita sin un requisito vigente. No implementes paginación hasta resolver la discrepancia entre F-COM-002/CA-2, que pide cargar de diez en diez, y la sección 6 y P-020, que la excluyen de v1 y la ubican a futuro. **Origen:** `requisitos/requirements.md`, sección 6, F-COM-002/CA-2 y P-020.
- Conservá la aplicación como un sistema cliente-servidor: hacé que la interfaz consuma la API y que la API valide y persista los comentarios en la base de datos. **Origen:** `requisitos/design.md`, “Arquitectura general”.
- Mantené separados, al menos como componentes lógicos, la recepción/validación/persistencia de comentarios y la consulta/ordenamiento del listado; pueden convivir en el mismo servicio. **Origen:** `requisitos/design.md`, “Estructura de módulos”.
- Calculá el orden cronológico del listado en cada consulta; no lo precalcules ni agregues caché. **Origen:** `requisitos/design.md`, D-03 y “Fuera de alcance técnico”.

## 2. Reglas acotadas por archivo

### `api/**`

- Validá en el servidor toda entrada que afecte la persistencia; no dependas de la validación del navegador. **Origen:** `requisitos/design.md`, D-02; `requisitos/requirements.md`, RN-001, RN-002 y F-COM-001/F-RES-001.
- Rechazá contenido de comentarios y respuestas que tenga menos de 3 o más de 250 caracteres, o sea solo espacios. **Origen:** `requisitos/requirements.md`, entidades del dominio, RN-001, RN-002, F-COM-001/CA-1 y F-RES-001/CA-2.
- Guardá cada comentario y respuesta de forma atómica, con su autor y fecha de creación. **Origen:** `requisitos/design.md`, D-01; `requisitos/requirements.md`, RN-003.
- Ordená los comentarios del listado de más nuevos a más viejos en cada consulta. **Origen:** `requisitos/design.md`, D-03; `requisitos/requirements.md`, F-COM-002/CA-1.

### `api/comments.php`, `js/**`

- Mantené deshabilitado el borrado mientras no exista verificación confiable del rol moderador en el servidor: la API debe rechazar `DELETE` con HTTP 405, `Allow: GET, POST` y JSON de error antes de conectarse a la base de datos, y la interfaz no debe mostrar controles ni enviar solicitudes de borrado. **Origen:** `requisitos/requirements.md`, RN-005, F-MOD-001/CA-4 y P-017; `requisitos/design.md`, D-04 y “Contrato actual”.

### `js/**`

- Consumí la API desde la interfaz; no conectes la interfaz directamente a la base de datos ni traslades a ella la responsabilidad de validar entradas persistidas. **Origen:** `requisitos/design.md`, “Arquitectura general” y D-02.

### `sql/**`

- Conservá la relación de las respuestas con su comentario padre y limitá la profundidad a un nivel; no modeles respuestas a respuestas. **Origen:** `requisitos/requirements.md`, RN-004 y entidades del dominio; `requisitos/design.md`, “Arquitectura general”.

## 3. Uso de MCP y memoria

- Para inspeccionar MySQL por MCP, usá una cuenta de solo lectura acotada a la tabla de comentarios y mantené las credenciales en el entorno del host. Cualquier cambio de esquema requiere revisión humana y una cuenta separada.
- En Engram, usá el proyecto `app-comentarios`. Al iniciar, buscá memorias relacionadas y contrastalas con la especificación vigente.
- Registrá decisiones de diseño con qué, por qué y dónde. Al resolver un defecto, registrá la causa, el lugar y la verificación. Al cerrar una sesión, guardá lo hecho, lo pendiente y el siguiente paso.
- Excluí credenciales, secretos y datos personales de la memoria. Si una memoria contradice la especificación, avisá y proponé corregirla. Si Engram no está disponible, informá el estado y consultá los artefactos versionados.
