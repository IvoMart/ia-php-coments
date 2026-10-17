# Instrucciones del proyecto

## Contexto y arquitectura

- Esta es una aplicación educativa de comentarios construida con HTML, CSS y JavaScript vanilla, PHP 8 y MySQL 8. No agregues frameworks, bundlers ni dependencias externas sin un requisito explícito.
- `index.html` es la página principal; `js/app.js` gestiona la interfaz y consume `api/comments.php`; `config.php` configura la conexión PDO; `sql/schema.sql` define la base de datos. Mantén cada cambio en la capa correspondiente y conserva el estilo existente.
- Lee `README.md` para preparar y ejecutar la aplicación, `requisitos/requirements.md` para los criterios funcionales y `architect.md` para las decisiones de arquitectura y moderación. Si esos documentos o el código discrepan, señala la discrepancia y resuélvela según el requisito aplicable; no inventes comportamiento.
- Las respuestas admiten un solo nivel de profundidad. No habilites edición, autenticación u otras funciones fuera del alcance sin que se soliciten.

## Seguridad y datos

- Valida en el servidor toda entrada que afecte a la persistencia; la validación del navegador no sustituye la de PHP.
- Usa consultas PDO preparadas para valores externos y conserva el escape del contenido antes de insertarlo en el DOM.
- El borrado está deshabilitado: `DELETE` debe seguir rechazándose con HTTP 405, `Allow: GET, POST` y JSON de error, antes de conectar a la base de datos. No añadas controles ni solicitudes de borrado en la interfaz hasta que exista una verificación confiable del rol moderador en el servidor y se actualice la arquitectura.
- No registres ni publiques credenciales o datos sensibles. Mantén la configuración local fuera de cambios no relacionados y no introduzcas secretos en el repositorio.

## Cambios y validación

- Haz cambios pequeños y compatibles con la estructura actual. Actualiza los requisitos o la documentación relacionada cuando cambie el comportamiento.
- No hay un framework de pruebas configurado. Para cambios PHP, ejecuta `php -l` sobre cada archivo PHP modificado; cuando el cambio afecte el comportamiento, prueba también la API y la interfaz con PHP y MySQL locales, según el `README.md`.
- Si no puedes ejecutar una validación por falta del entorno local o de la base de datos, indícalo claramente en el resumen; no afirmes que pasó.
