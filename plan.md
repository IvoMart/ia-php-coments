# Plan: Andamiaje inicial para publicar comentarios

## Problema y enfoque propuesto

La solicitud referencia `specs/001-publicar-comentarios/requirements.md` y
`design.md`, que no existen en la rama actual. El usuario autorizó basarse en
`requisitos/requirements.md` y `requisitos/design.md`. Esos documentos describen
la arquitectura cliente-servidor y dos componentes lógicos, pero no especifican
los nombres ni la disposición física de los módulos.

Proponer el andamiaje sin comportamiento y mantener la aplicación actual intacta:
agregar dos stubs públicos vacíos para los componentes de crear y listar;
conservar `api/comments.php`; dejar `sql/schema.sql` con DDL solamente y mover
sus tres INSERT de ejemplo a un archivo seed independiente. No implementar
validación, persistencia, consultas, respuestas HTTP, ni conectar la interfaz a
los nuevos stubs.

**Decisión arquitectónica propuesta para revisión:** materializar los dos
componentes lógicos como endpoints separados en `api/comments/create.php` y
`api/comments/list.php`. `design.md` permite que convivan en el mismo servicio y
no exige endpoints públicos separados; esta separación es una propuesta de
andamiaje, no un requisito explícito. `api/comments.php` conserva toda su lógica
y sigue siendo la ruta usada por la interfaz existente.

## Estructura objetivo propuesta

```text
api/
├── comments.php                 # existente; no modificar
└── comments/
    ├── create.php               # nuevo; stub vacío
    └── list.php                 # nuevo; stub vacío
sql/
├── schema.sql                   # conservar solo DDL
├── seed.sql                     # nuevos INSERT de ejemplo trasladados
└── add_replies.sql              # existente; no modificar
```

No se incorporan carpetas o archivos de interfaz adicionales: la estructura
actual ya contiene `index.html`, `js/app.js` y `css/style.css`, y el diseño no
ordena subdividirlos.

## Tareas

1. Agregar los dos stubs vacíos en `api/comments/`, preservando `api/comments.php`
   y sin cambiar el flujo que consume la interfaz. **Reglas aplicadas:**
   `AGENTS.md`, “Alcance y arquitectura” (mantener API como frontera de la
   interfaz y separar componentes lógicos); `AGENTS.md`, `api/comments.php`,
   `js/**` (mantener deshabilitado el borrado); instrucción del usuario de dejar
   los endpoints vacíos.
2. Separar los tres INSERT de ejemplo de `sql/schema.sql` y ubicarlos en
   `sql/seed.sql`; no agregar lógica de aplicación al esquema. **Regla aplicada:**
   instrucción explícita del usuario de dejar solo DDL en el esquema. Mantener el
   DDL existente y la compatibilidad del esquema con la aplicación.
3. Actualizar el README para indicar que la instalación nueva ejecuta `schema.sql`
   y luego `seed.sql` cuando se quieran cargar los ejemplos; conservar la
   instrucción de migración existente. **Regla aplicada:** mantener la
   documentación de instalación coherente con los archivos SQL que se entregan.
4. Verificar que los endpoints nuevos sigan vacíos, que `schema.sql` contenga
   solo DDL y que los INSERT estén en el archivo seed; revisar el diff para
   confirmar que no se alteraron archivos funcionales existentes.
   **Reglas aplicadas:** `AGENTS.md`, “Alcance y arquitectura” (no introducir
   comportamiento ni alcance ajeno); regla de no modificar la ruta existente
   acordada con el usuario.

## Límites y consideraciones

- No agregar autenticación, moderación activa, edición, reacciones ni
  paginación. La discrepancia entre F-COM-002/CA-2 y el alcance/P-020 ya consta
  en `AGENTS.md`; este andamiaje no la resuelve.
- No habilitar ni añadir una ruta de borrado. Conservar la conducta actual de
  `DELETE` en `api/comments.php`.
- La base instalada no cambia por editar `schema.sql`; la separación de seed
  afecta el procedimiento de instalación nueva. No modificar la migración
  `sql/add_replies.sql`.
- Los nuevos stubs no se enlazan desde `js/app.js` ni se presentan como API
  funcional.
- Validar por inspección que los stubs estén vacíos y que el diff no contenga
  cambios de comportamiento; no hay lógica nueva que requiera una prueba de
  ejecución.

## Trazabilidad usada

- `AGENTS.md`: reglas de arquitectura cliente-servidor, separación lógica de
  creación/listado, validación del lado servidor y restricción de borrado.
- `requisitos/requirements.md`: alcance v1, RN-004, RN-005 y F-MOD-001/CA-4.
- `requisitos/design.md`: arquitectura general, estructura de módulos y D-04.
- Instrucciones específicas de esta tarea: scaffolding sin comportamiento,
  endpoints vacíos y esquema SQL con solo DDL.

## Ejecución

- Completado: stubs vacíos creados en `api/comments/create.php` y
  `api/comments/list.php`; `api/comments.php` y el flujo existente se preservaron.
- Completado: `sql/schema.sql` contiene creación de base y tabla sin INSERT; los
  tres registros de ejemplo están en `sql/seed.sql`.
- Completado: README actualizado con el procedimiento de instalación y el árbol
  de archivos.
- Verificado: `php -l` en los dos stubs, `git diff --check`, contenido estructural
  de schema/seed y ausencia de cambios en archivos funcionales existentes.
- Limitación: no se ejecutó el DDL contra MySQL porque el cliente MySQL no está
  disponible en el entorno.
