# Semana 6 · Registro del Bucle del Agente

**Iván Alejandro Martínez · 28/11/2026 · App de Comentarios**  
Herramienta: Codex y PHP 8.4. Spec: requisitos/requirements.md.

## 1. Consigna y criterio

Agregar la posibilidad de responder a un comentario. Revisé el flujo existente y probé su brecha de validación.

- **F-RES-001/CA-1 y RN-003.** CUANDO se envíe una respuesta válida a un comentario raíz existente, el sistema DEBERÁ guardar autor, fecha y referencia al padre y mostrar la respuesta debajo del comentario.
- **F-RES-001/CA-2, RN-001 y RN-002.** CUANDO se envíe contenido fuera del rango de 3 a 250 caracteres o compuesto por espacios, la API DEBERÁ rechazarlo sin guardar.
- **RN-004.** CUANDO se intente responder a una respuesta, la API DEBERÁ rechazar la operación.
- **Condición de corte.** Máximo dos iteraciones. Cerrar por objetivo si se verifica el flujo completo. Registrar resultado parcial si al llegar al límite solo se comprobó el validador aislado.

## 2. Iteraciones

### 1 · Línea base

- **Planificación.** Leer requirements, design y AGENTS. Seguir el recorrido desde el formulario hasta el INSERT y evaluar primero los valores de frontera, aplicando D-02.
- **Acción.** Revisé js/app.js, api/comments.php y sql/schema.sql. Ejecuté en PHP una reproducción de la condición actual, tomando del endpoint su límite. El formulario envía parent_id, el PHP comprueba que el padre sea raíz y la interfaz agrupa por ese ID.
- **Evaluación — No pasa.** La regla vigente acepta 2 y 251 caracteres ASCII, en contra de F-RES-001/CA-2 y RN-001. Usa strlen con tope de 1000 bytes y carece de mínimo. Rechazó el caso de espacios.
- **Ajuste.** Probar un guard aislado con conteo UTF-8 y límites inclusivos 3 y 250. Usar también caracteres de cuatro bytes.

### 2 · Corrección y prueba integral

- **Planificación.** Integrar el conteo Unicode de 3 a 250 caracteres en api/comments.php. Probar contra una base MySQL descartable y luego desde Edge.
- **Acción.** Integré el guard con mb_strlen y mensajes de rechazo. Apliqué el esquema a MySQL 8.4.13 y ejecuté la API en PHP 8.4. Probé por HTTP y desde el formulario en Edge.
- **Evaluación — Pasa.** Comentarios y respuestas aceptaron 3 y 250 caracteres ASCII y 250 Unicode. Rechazaron 2, 251, espacios comunes y espacios Unicode. GET recuperó solo las filas válidas con autor, fecha y relación al padre. Un padre inexistente y una respuesta como padre devolvieron 400. En Edge pude abrir y cancelar, ver el error de 251 conservando el texto, publicar y ver la respuesta bajo su padre al recargar. Ninguna respuesta presenta otro botón Responder. DELETE siguió devolviendo 405 con Allow: GET, POST.
- **Ajuste.** Cerré por criterio cumplido. Conservé los casos límite y de profundidad como evidencia de regresión.

## 3. Cierre y contraste

Dos iteraciones. Objetivo verificado en laboratorio. En Semana 1 el pedido abierto dependía del contexto que el agente recordaba del chat. Ahora la evaluación convirtió un flujo aparentemente funcional en casos medibles. Las fronteras ASCII y Unicode localizaron la causa. La segunda vuelta confirmó persistencia y comportamiento de interfaz.
