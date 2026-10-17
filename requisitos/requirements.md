# requirements.md - App de Comentarios 

- **Nombre del proyecto:** App de Comentarios
- **Versión**: 0.1-draft (Semana 3) 
- **Estado**: EN CONSTRUCCIÓN (se completa en el laboratorio) 
- **Semana**: 3 — SDD I (Spec First)


## 1. Contexto y objetivos 

App web para publicar comentarios de lectores sobre artículos. Busca replicar, a escala mínima y educativa, el caso de uso real de comentarios en una publicación digital. 
Funciona 100% en el navegador del alumno, sobre PHP y MySQL locales (WAMPP). 

---

## 2. Glosario 

- **Comentario**: aporte publicado por un lector sobre un artículo. 
- **Respuesta**: aporte publicado y vinculado a un comentario padre. 
- **Autor**: persona que escribe un comentario o respuesta. 

---

## 3. Entidades del dominio 

### Comentario 

- Identificador único: id 
- Autor: *author* - nombre visible, no es un usuario del sistema
- Contenido: *comment* - texto obligatorio de entre 3 a 250 caracteres
- Fecha de creacion: *fechaCreacion* - fecha y hora 

### Respuesta 

- Identificador único: *id* 
- Comentario vinculao, *comentarioPadre*: id del comentario al que responde
- Autor: *author* - nombre visible, no es un usuario del sistema
- Contenido: *comment* - texto obligatorio de entre 3 a 250 caracteres
- Fecha de creacion: *fechaCreacion* - fecha y hora 

---

## 4. Reglas de negocio

- **RN-001** El contenido de un comentario o respuesta nunca supera los 250 caracteres. 
- **RN-002** No se guardan comentarios ni respuestas que sean solo espacios. 
- **RN-003** Todo comentario registra su nombre de autor y su fecha de creación. 
- **RN-004** Las respuestas solo pueden tener un nivel de profundidad (no se responde a una respuesta). 
- **RN-005** Solo un moderador puede borrar un comentario. La verificación del rol no se implementa en v1; su resolución queda para Semana 4, según `architect.md`. Hasta entonces, el borrado permanece deshabilitado.

---

## 5. Features 

### F-COM-001: Crear un comentario 

**Historia de usuario:** Como lector, quiero escribir un comentario en un artículo, para compartir mi opinión. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**
- **CA-1**. Dado que el campo está visible y el texto tiene 3 a 250 caracteres, cuando envío el formulario, entonces el comentario se guarda y se mostrará en el listado con autor y fecha. 
- **CA-2**. Dado que el texto supera los 250 caracteres, cuando envío, entonces se muestra el mensaje "El comentario no puede superar los 250 caracteres". 
- **CA-3**. Dado que el texto esta vacío o es solo espacios, cuando envío, entonces el sistema lo informa y no guarda nada. 

### F-COM-002: Listar comentarios 

**Historia de usuario:** Como lector, quiero ver los comentarios de los artículos, para enterarme de la conversación. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**

- **CA-1**. Dado que existen comentarios, cuando abro el artículo, entonces se muestran ordenados de más nuevo a más viejo. 
- **CA-2**: Dado que la página tiene más de 10 comentarios, cuando se carga, entonces se muestran los 10 más recientes y existe un control "Ver más" que carga los siguientes 10.
- **CA-3**. Dado que no existen comentarios, cuando abro el artículo, entonces se muestra el mensaje "Aún no hay comentarios". 


### F-RES-001: Responder a un comentario 

**Historia de usuario:** Como lector, quiero responder a un comentario existente, para aportar sobre lo que dijo otra persona. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**
- **CA-1**. Dado que existe un comentario padre, cuando envío una respuesta con texto válido, entonces se guarda y se muestra debajo de su comentario padre. 
- **CA-2**. Dado que el texto supera el máximo o está vacío, cuando envío, entonces se rechaza con el mensaje correspondiente. 

### F-MOD-001: Borrar un comentario ofensivo

**Historia de usuario:** Como moderador, quiero borrar un comentario ofensivo, para mantener una conversación respetuosa.

**Estado de implementación:** PENDIENTE — el borrado queda deshabilitado hasta implementar la verificación del rol en Semana 4.

**Criterios de aceptación**
- **CA-1**. Dado que quien solicita el borrado tiene el rol de moderador verificado, cuando borra un comentario, entonces el comentario deja de aparecer en el listado.
- **CA-2**. Dado que quien solicita el borrado no tiene el rol de moderador, cuando intenta borrar un comentario, entonces la solicitud se rechaza y el comentario permanece.
- **CA-3**. Dado que se borra un comentario que tiene respuestas, cuando finaliza el borrado, entonces también se eliminan sus respuestas asociadas.
- **CA-4**. Mientras no exista verificación del rol, cuando se solicita un borrado, entonces la API lo rechaza y no elimina ningún dato.

---

## 6. Alcance 

### DENTRO del alcance (v1): 
 - comentarios, 
 - respuestas de 1 nivel, 
 - listado,
 - borrado de comentarios ofensivos por moderadores, una vez habilitada la verificación del rol.

### FUERA del alcance (futuro): 
 - autenticación, 
 - edición,
 - verificación del rol moderador (se resuelve en Semana 4; ver `architect.md`),
 - likes, 
 - reacciones, 
 - rich text, 
 - paginación, 
 - otras capacidades de roles fuera de RN-005.

---

## 7. Pendientes

Los siguientes puntos constituyen trabajo pendiente o propuestas; no representan funcionalidades ya implementadas. Prioridad alta: necesaria para cumplir v1. Prioridad media: mejora de calidad de v1. Las propuestas futuras requieren revisar el alcance de la sección 6 antes de implementarlas.

### 7.1. Correcciones necesarias para cumplir v1 — prioridad alta

- [ ] **P-001 — Validar entre 3 y 250 caracteres.** Aplicar el mismo rango a comentarios y respuestas tanto en la API como en los formularios. La API debe rechazar textos fuera del rango aunque se envíen sin usar la interfaz. Actualmente acepta textos de 1, 2 y 251 caracteres. Referencias: RN-001, entidades del dominio, F-COM-001 y F-RES-001.
- [ ] **P-002 — Definir cómo se cuentan los caracteres.** Contar el contenido después de quitar espacios de los extremos y usar una política Unicode consistente en PHP y JavaScript. Sustituir el conteo actual de bytes (`strlen`) por el mecanismo acordado y documentar cómo se consideran emojis y caracteres combinados. Verificar textos con tildes, ñ y emojis en ambos formularios.
- [ ] **P-003 — Unificar las validaciones y mensajes.** Para comentarios mayores a 250 caracteres, mostrar exactamente "El comentario no puede superar los 250 caracteres". Definir mensajes equivalentes para respuestas, contenido menor a 3 caracteres y campos obligatorios; mostrarlos junto al formulario correspondiente sin borrar lo escrito. Referencias: F-COM-001/CA-2 y CA-3; F-RES-001/CA-2.
- [ ] **P-004 — Corregir el estado vacío.** Cuando no existan comentarios, mostrar exactamente "Aún no hay comentarios". Verificarlo con datos simulados o una base de pruebas, sin borrar comentarios reales. Referencia: F-COM-002/CA-2.
- [ ] **P-005 — Comprobar el flujo completo en navegador.** Verificar abrir y cancelar el formulario de respuesta, publicar, mostrar la respuesta debajo del padre y conservarla al recargar. Comprobar autor y fecha, orden descendente de comentarios y ausencia de un botón para responder a una respuesta. Referencias: RN-003, RN-004 y F-RES-001/CA-1.
- [ ] **P-006 — Actualizar los estados de implementación.** Reemplazar "PENDIENTE" por el estado real de cada feature solo después de verificar todos sus criterios de aceptación. Registrar fecha, pruebas realizadas y limitaciones conocidas.

### 7.2. Mejoras funcionales propuestas para v1 — prioridad media

- [ ] **P-007 — Contador de caracteres.** Mostrar la cantidad utilizada sobre 250 en ambos formularios, con indicación accesible de errores. Mantener una validación explícita para contenido pegado o enviado directamente a la API.
- [ ] **P-008 — Prevenir envíos repetidos.** Deshabilitar el botón de publicación mientras se procesa cada solicitud y mostrar un estado de envío. Restaurarlo ante errores y conservar el texto para reintentar. El formulario principal todavía no bloquea envíos repetidos.
- [ ] **P-009 — Separar errores de publicación y de actualización.** Si se guarda un aporte pero falla la recarga del listado, informar que la publicación se guardó y ofrecer reintentar la carga. Evitar mensajes que induzcan a publicar nuevamente el mismo contenido.
- [ ] **P-010 — Mejorar accesibilidad y uso móvil.** Comprobar navegación por teclado, foco al abrir y cerrar respuestas, anuncios de éxito y error, contraste y formularios en pantallas pequeñas. Mantener etiquetas asociadas a sus campos.
- [ ] **P-011 — Precisar el comportamiento del listado.** Documentar si el contador incluye respuestas y confirmar el orden de estas dentro de cada comentario. Mantener un desempate estable para comentarios creados en el mismo segundo.

### 7.3. Mejoras técnicas propuestas — prioridad media

- [ ] **P-012 — Pruebas de aceptación reproducibles.** Cubrir comentarios y respuestas de 0, 1, 2, 3, 250 y 251 caracteres; espacios; Unicode; autor ausente; padre inexistente; respuesta a respuesta; listado vacío y orden. Usar una base aislada o datos simulados y limpiar únicamente los registros de prueba.
- [ ] **P-013 — Respuestas de error consistentes en la API.** Manejar JSON inválido, tipos incorrectos y errores de consulta con códigos HTTP adecuados y JSON válido. Registrar los detalles técnicos en el servidor sin enviarlos al navegador.
- [ ] **P-014 — Centralizar límites y reglas.** Evitar valores distintos entre API y formularios. Definir también el límite del autor, el tratamiento de espacios y los nombres utilizados en el contrato de la API (`content`, `created_at`, `parent_id`) frente a los términos del documento.
- [ ] **P-015 — Hacer eficiente la agrupación de respuestas.** Agruparlas por `parent_id` una sola vez al renderizar, evitando recorrer la lista completa por cada comentario. Mantener el orden y la relación con el padre.
- [ ] **P-016 — Revisar instalación y migraciones.** Documentar instalación nueva y actualización de una base existente; evitar cargas accidentales repetidas de datos de ejemplo. Verificar la clave foránea, los índices y la conservación de comentarios durante la migración.
- [x] **P-017 — Alinear el endpoint de borrado con el alcance.** El `DELETE` queda deshabilitado hasta que se implemente la verificación del rol moderador en Semana 4; no se incorpora un control de borrado a la interfaz en v1.
- [ ] **P-018 — Documentar ejecución local y fechas.** Explicar cómo obtener la URL y el puerto configurados en WAMP, y cómo actualizar recursos estáticos tras cambios. Definir la zona horaria y el formato de fecha intercambiado por la API para evitar diferencias entre PHP, MySQL y navegador.

### 7.4. Ideas para versiones futuras — fuera del alcance de v1

- [ ] **P-019 — Conversaciones por artículo.** Si se incorporan varios artículos, añadir su identificador a los comentarios, filtrar el listado y asegurar que las respuestas pertenezcan al mismo artículo que su padre. Definir primero el modelo de artículos y sus criterios de aceptación.
- [ ] **P-020 — Paginación o carga incremental.** Definir el tamaño de página y cómo cargar respuestas sin separarlas visualmente de su comentario padre.
- [ ] **P-021 — Otras capacidades de moderación y control de abuso.** Evaluar reportes, límites de frecuencia y revisión de contenido antes de una eventual publicación fuera del entorno educativo local. El borrado por moderadores se especifica en F-MOD-001.
- [ ] **P-022 — Identidad y edición.** Diseñar autenticación y permisos antes de permitir que una persona modifique sus aportes. F-MOD-001 define el borrado por moderadores y su verificación en Semana 4; al borrar un comentario también se eliminan sus respuestas.
- [ ] **P-023 — Reacciones.** Evaluar likes u otras reacciones solo después de definir su propósito, reglas de conteo y prevención de duplicados.
