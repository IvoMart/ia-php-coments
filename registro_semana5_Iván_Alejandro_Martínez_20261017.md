# Registro de configuración y despliegue — App de Comentarios


## 1. Herramienta y modo de trabajo

- Herramienta:
- Modo para planificar: copilot
- Modo para ejecutar: copilot
- En qué momento cambiaste de modo y por qué: siguiendo los pasos, al solicitar la proposión del andamiaje, el paso 5 revisar los spec y la covertura


## 2. AGENTS.md destilado

### Reglas
```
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

```

### Regla que acota alcance
```
## 1. Alcance y arquitectura

- No agregues autenticación, edición, reacciones, rich text ni capacidades de roles distintas de la moderación descrita sin un requisito vigente. No implementes paginación hasta resolver la discrepancia entre F-COM-002/CA-2, que pide cargar de diez en diez, y la sección 6 y P-020, que la excluyen de v1 y la ubican a futuro. **Origen:** `requisitos/requirements.md`, sección 6, F-COM-002/CA-2 y P-020.
- Conservá la aplicación como un sistema cliente-servidor: hacé que la interfaz consuma la API y que la API valide y persista los comentarios en la base de datos. **Origen:** `requisitos/design.md`, “Arquitectura general”.
- Mantené separados, al menos como componentes lógicos, la recepción/validación/persistencia de comentarios y la consulta/ordenamiento del listado; pueden convivir en el mismo servicio. **Origen:** `requisitos/design.md`, “Estructura de módulos”.
- Calculá el orden cronológico del listado en cada consulta; no lo precalcules ni agregues caché. **Origen:** `requisitos/design.md`, D-03 y “Fuera de alcance técnico”.
```


### Lo que le pediste al agente que NO haga

- No hacer cambios, preguntar primero o sugerir cambios a aplicarse


## 3. Prompt de Plan Mode

```
En base al spec requisitos\requirements.md, extraé las reglas. Para cada decisión técnica que se sostenga en todo el proyecto, escribí una regla en imperativo y en segunda persona, con su origen.

Origen en el requirements.md → límite de alcance: qué no se agrega sin requisito.
Origen en el design.md → regla de arquitectura: qué módulo habla con cuál y por qué.
Regla acotada → si solo aplica a una parte, usá globs de archivo en lugar de una instrucción general.
Dejá el archivo en la raíz del repositorio, versionado. Un AGENTS.md que vive solo en tu máquina no es una regla del proyecto.

```


## 4. Revisión del plan
```
El plan va a plantear, para revisión, dos stubs públicos separados para creación y listado, preservando la API actual, y moverá los datos de ejemplo a un archivo independiente. Señalaré que separar los endpoints es una propuesta —el diseño solo exige separación lógica— y dejaré claro que aún no se implementa lógica.
```
### Corrección 1
- Pedí cambiar:`sql/schema.sql` 
- Motivo: conservará solo DDL y que los INSERT se separarán en un archivo
- Resultado: agregado al plan


## 5. Ejecución del andamiaje
```
Voy a ejecutar el plan aprobado: conservaré  api/comments.php , crearé los stubs sin lógica, separaré el seed del DDL y ajustaré la instrucción de instalación para que los ejemplos sigan disponibles al preparar una base nueva. Primero reviso el plan guardado y el estado del repositorio para no pisar cambios ajenos.
```
```
Ejecuté el plan: agregué  api/comments/create.php  y  api/comments/list.php  como stubs vacíos, preservé  api/comments.php , dejé  sql/schema.sql  con DDL solamente y trasladé los tres ejemplos a  sql/seed.sql . Actualicé el README con el procedimiento de instalación y la nueva estructura.

Pasaron  php -l  para ambos stubs y  git diff --check ; también confirmé que no cambiaron los archivos de la API funcional ni de la interfaz. No pude probar el DDL contra MySQL, porque el cliente no está disponible en el entorno.
```
- api/comments/create.php
- api/comments/list.php
- sql/seed.sql


### Desvíos entre el plan revisado y lo que se generó

- Para implementar las tareas del plan, se realizaron consultas, elegir el alcance de la implementación de tareas es el momento en donde se define el resultado esperado.
Resolviendo la tarea de los stubs creados en vacio sin modificar la logica base de 'api/comments.php' generó lo necesario, y se finaliza sin desvíos.


## 6. Contraste con el sprint de la Semana 1

- Problema que pasó en la Semana 1: Escribir al agente lo que se quiere, y tener que redactar un papiro de indicaciones, con alta probabilidad de que se pierda el papiro de inicio en la tercer pregunta.
- Regla que lo habría evitado: (origen: F-001 CA-001 D-002) esto evita desvinculación de avance con requerimiento o las redunciancias de un criterio repetido en varios lugares
- Evidencia de que hoy funciona: No es necesario indicar todo el contexto, sino solamente el punto al que se requiere atender, y siempre el agente recorre el camino indicado


## 7. Conclusión

- al conocer el repositorio y los alcances de cada regla o funciones verificadas, se vuelve más simple implementar cambios o nuevos features sin tener que aclarar todo en el chat y tambien conociendo tareas no cubiertas y tareas completadas de base para lo continúe
