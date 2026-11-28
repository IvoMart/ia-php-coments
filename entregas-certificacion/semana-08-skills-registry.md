# Semana 8 · Skills Registry de la App de Comentarios

**Iván Alejandro Martínez · 28/11/2026**

## Auditoría de AGENTS.md

El límite 3–250 y la validación en servidor son reglas que deben mantenerse en AGENTS.md. La secuencia para comprobar esos límites, preparar casos Unicode y registrar el diagnóstico corresponde a una capacidad que se activa por tarea. El borrador local comentarios solo describía la comprobación del formulario. El candidato lo reemplaza como propuesta de procedimiento.

## Registro

| Skill | Activación |
|---|---|
| validar-contenido-comentarios | Verificar una modificación a la longitud, mensajes o campos obligatorios de comentarios y respuestas. |
| contrastar-esquema-comentarios | Comparar schema.sql, migraciones y catálogo real con requisitos de relaciones, tipos o integridad. |
| probar-flujo-respuestas | Comprobar abrir/cancelar, publicar, agrupar bajo el padre, recargar y rechazar un segundo nivel. |

## Primer SKILL.md

```markdown
---
name: validar-contenido-comentarios
description: Verifica la validación de contenido de la App de Comentarios al revisar cambios o investigar fallas en longitud, espacios y campos obligatorios de comentarios y respuestas. Contrasta el endpoint PHP y los formularios con RN-001, RN-002, F-COM-001 y F-RES-001.
---

# Verificar validación de contenido

1. Leer AGENTS.md y los criterios citados en requisitos/requirements.md. Revisar api/comments.php, index.html y js/app.js.
2. Identificar la normalización y el conteo en el servidor. Preparar casos con espacios y con 2, 3, 250 y 251 caracteres ASCII y multibyte. Usar un autor sintético válido. Para respuestas, preparar un padre raíz de prueba.
3. Si existe una base descartable, enviar los casos directamente a POST, comprobar el estado HTTP y el JSON, y verificar que los casos inválidos no se guarden. Comprobar también los formularios y que conserven lo escrito ante un error.
4. Si falta la base de prueba, ejecutar en PHP el ensayo aislado disponible y registrar qué quedó sin verificar.
5. Informar por caso entrada, esperado, observado y requisito. Citar archivo y condición que expliquen cualquier diferencia.

## Exclusiones

El Skill queda fuera de tareas de estilos, orden del listado, migraciones y moderación.
```

## Cierre

La descripción fue lo más difícil. “Revisar comentarios” se activaría en cualquier ajuste de la app. Nombrar longitud, espacios y campos obligatorios delimita la tarea, y mencionar tanto PHP como los formularios hace explícita la evidencia que debe buscar el agente.
