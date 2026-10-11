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
- Contenido: *comment* - texto obligatorio de entre 3 a 500 caracteres
- Fecha de creacion: *fechaCreacion* - fecha y hora 

### Respuesta 

- Identificador único: *id* 
- Comentario vinculao, *comentarioPadre*: id del comentario al que responde
- Autor: *author* - nombre visible, no es un usuario del sistema
- Contenido: *comment* - texto obligatorio de entre 3 a 500 caracteres
- Fecha de creacion: *fechaCreacion* - fecha y hora 

---

## 4. Reglas de negocio

- **RN-001** El contenido de un comentario o respuesta nunca supera los 500 caracteres. 
- **RN-002** No se guardan comentarios ni respuestas que sean solo espacios. 
- **RN-003** Todo comentario registra su nombre de autor y su fecha de creación. 
- **RN-004** Las respuestas solo pueden tener un nivel de profundidad (no se responde a una respuesta). 

---

## 5. Features 

### F-COM-001: Crear un comentario 

**Historia de usuario:** Como lector, quiero escribir un comentario en un artículo, para compartir mi opinión. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**
- **CA-1**. Dado que el campo está visible y el texto tiene 3 a 500 caracteres, cuando envío el formulario, entonces el comentario se guarda y se mostrará en el listado con autor y fecha. 
- **CA-2**. Dado que el texto supera los 500 caracteres, cuando envío, entonces se muestra el mensaje "El comentario no puede superar los 500 caracteres". 
- **CA-3**. Dado que el texto esta vacío o es solo espacios, cuando envío, entonces el sistema lo informa y no guarda nada. 

### F-COM-002: Listar comentarios 

**Historia de usuario:** Como lector, quiero ver los comentarios de los artículos, para enterarme de la conversación. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**

- **CA-1**. Dado que existen comentarios, cuando abro el artículo, entonces se muestran ordenados de más nuevo a más viejo. 
- **CA-2**. Dado que no existen comentarios, cuando abro el artículo, entonces se muestra el mensaje "Aún no hay comentarios". 


### F-RES-001: Responder a un comentario 

**Historia de usuario:** Como lector, quiero responder a un comentario existente, para aportar sobre lo que dijo otra persona. 

**Estado de implementación:** PENDIENTE

**Criterios de aceptación**
- **CA-1**. Dado que existe un comentario padre, cuando envío una respuesta con texto válido, entonces se guarda y se muestra debajo de su comentario padre. 
- **CA-2**. Dado que el texto supera el máximo o está vacío, cuando envío, entonces se rechaza con el mensaje correspondiente. 

---

## 6. Alcance 

### DENTRO del alcance (v1): 
 - comentarios, 
 - respuestas de 1 nivel, 
 - listado. 

### FUERA del alcance (futuro): 
 - autenticación, 
 - edición/borrado, 
 - moderación, 
 - likes, 
 - reacciones, 
 - rich text, 
 - paginación, 
 - roles.