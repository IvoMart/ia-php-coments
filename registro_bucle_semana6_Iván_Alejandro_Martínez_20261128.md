========================================================================
TRAYECTO ARQUITECTOS DE ORQUESTACIÓN E INGENIERÍA IA
ACTIVIDAD · SEMANA 6 — Registro del Bucle del Agente
========================================================================

> Alumno: Iván Alejandro Martínez
> Fecha: 2026-11-28 · Herramienta: OpenCode
> Spec de referencia: requisitos/requirements.md

------------------------------------------------------------------------
1. CONSIGNA Y CRITERIO DE EVALUACIÓN
------------------------------------------------------------------------

Consigna (la misma del sprint fallido de la Semana 1):
"Agregá la posibilidad de responder a un comentario."

Criterio de evaluación (EARS):
> F-RES-001/CA-1 y RN-003: CUANDO se envíe una respuesta válida a un comentario raíz existente, el sistema DEBERÁ guardarla con autor, fecha y padre y mostrarla debajo del comentario. F-RES-001/CA-2, RN-001 y RN-002: CUANDO el texto sea solo espacios o quede fuera de 3 a 250 caracteres, la API DEBERÁ rechazarlo sin persistir. RN-004: CUANDO el padre sea una respuesta, la API DEBERÁ rechazar la operación.

Condición de corte declarada:
> Máximo 2 iteraciones. Cerrar por objetivo si se verifica el flujo completo. Si al llegar al límite solo se comprueba el validador aislado, registrar resultado parcial y la prueba integral pendiente.

------------------------------------------------------------------------
2. REGISTRO DE ITERACIONES
------------------------------------------------------------------------

ITERACIÓN 1
  01. Planificación: Leer requirements, design y AGENTS. Seguir el formulario hasta el INSERT y evaluar primero los límites conforme a D-02. Herramientas: OpenCode y PHP 8.4.
  02. Acción: Revisé js/app.js, api/comments.php y sql/schema.sql. Corrí en PHP una reproducción de la condición actual con el límite tomado del endpoint. El formulario envía parent_id, PHP comprueba que el padre sea raíz y la interfaz agrupa por ese ID.
  03. Evaluación: F-RES-001/CA-2 y RN-001: la condición actual aceptó 2 y 251 caracteres ASCII. Usa `strlen` con tope de 1000y carece de mínimo. El caso de espacios sí se rechazó.
      Resultado: No pasa
  04. Ajuste: Probar un guard aislado con conteo UTF-8 y límites inclusivos 3 y 250. Incluir caracteres de cuatro bytes.

ITERACIÓN 2
  01. Planificación: Aplicar en api/comments.php un guard de 3 a 250 caracteres Unicode. Mantener GET/POST y la comprobación del padre. Probar primero por HTTP contra MySQL descartable y después en Edge.
  02. Acción: Integré el guard con mb_strlen. Inicialicé una base MySQL 8.4.13 aislada, apliqué sql/schema.sql y levanté PHP 8.4. Ejecuté las fronteras por HTTP y probé el formulario real desde Edge.
  03. Evaluación: Pasa. Para comentarios y respuestas, HTTP aceptó 3 y 250 ASCII y 250 caracteres Unicode, y rechazó 2, 251, espacios comunes y espacios Unicode. GET confirmó que solo se guardaron casos válidos, con autor, fecha y padre. Padre inexistente y respuesta como padre devolvieron 400. En Edge abrí y cancelé, vi el error de 251 sin perder el texto, publiqué una respuesta bajo su padre y confirmé que reapareció al recargar. Las respuestas no muestran otro botón Responder. DELETE devolvió 405 y Allow: GET, POST.
      Resultado: Pasa
  04. Ajuste: Cerrar por criterio cumplido en la segunda vuelta. Conservar los casos de rango y profundidad como evidencia de regresión.

------------------------------------------------------------------------
3. CIERRE Y CONTRASTE
------------------------------------------------------------------------

Total de iteraciones hasta aprobar: 2
Cómo cerró el ciclo: Objetivo cumplido: la evaluación pasó

Síntesis final:
> En Semana 1, el pedido abierto dependía del contexto que el agente recordaba del chat. La evaluación tuvo el mayor impacto esta vez porque convirtió una respuesta aparentemente funcional en casos medibles. Las fronteras de longitud y Unicode permitieron ubicar la causa y probar una corrección puntual antes de tocar persistencia.

========================================================================
Generado el 28/11/2026, 09:24:56
