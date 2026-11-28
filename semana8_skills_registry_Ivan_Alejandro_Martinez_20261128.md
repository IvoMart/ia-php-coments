# Skills Registry — Semana 8

**Actividad:** Conocimiento modular · Agent Skills  
**Estudiante:** Iván Alejandro Martínez  
**Fecha:** 2026-11-28

## 1. Auditoría del AGENTS.md

AGENTS.md debe mantener el límite 3–250 y la validación en servidor. La secuencia para comprobar esos límites, preparar casos Unicode y registrar el diagnóstico es una capacidad puntual. El borrador local comentarios menciona el formulario. El Skill amplía la comprobación al endpoint.

## 2. Skills Registry

| Skill | ¿Cuándo se activa? |
|---|---|
| `validar-contenido-comentarios` | Al verificar cambios en longitud, mensajes o campos obligatorios de comentarios y respuestas. |
| `contrastar-esquema-comentarios` | Al contrastar DDL, migraciones y catálogo real con requisitos de integridad y relaciones. |
| `probar-flujo-respuestas` | Al comprobar abrir, cancelar, publicar, agrupar bajo el padre, recargar o rechazar una segunda profundidad. |

## 3. SKILL.md completo

```yaml
---
name: validar-contenido-comentarios
description: Verifica la validación de contenido de la App de Comentarios al revisar cambios o investigar fallas en longitud, espacios y campos obligatorios de comentarios y respuestas. Contrasta el endpoint PHP y los formularios con RN-001, RN-002, F-COM-001 y F-RES-001.
---
```

# Instrucciones

1. Leer AGENTS.md y requisitos/requirements.md. Revisar api/comments.php, index.html y js/app.js.
2. Identificar la normalización y el conteo en servidor. Preparar espacios y casos de 2, 3, 250 y 251 caracteres ASCII y multibyte. Usar un autor sintético y un padre raíz de prueba para las respuestas.
3. Con una base descartable, enviar los casos a POST directamente, verificar HTTP y JSON y confirmar que los inválidos no se guardan. Comprobar el mensaje del formulario y que el texto se conserve ante el error.
4. Si falta la base de prueba, correr el ensayo PHP aislado y registrar qué quedó sin comprobar.
5. Informar por caso entrada, esperado, observado y requisito. Citar archivo y condición ante diferencias.

**No debería activarse cuando:** Tareas de estilos, orden del listado, migraciones y moderación.

## 4. Cierre — síntesis final

La descripción fue lo más difícil. “Revisar comentarios” se activaría en cualquier ajuste de la app. Nombrar longitud, espacios y campos obligatorios delimita la tarea. Mencionar tanto PHP como los formularios deja explícita la evidencia que el agente debe buscar.

---

Generado el 28/11/2026, 09:27:03  
> La sección 3 puede guardarse directamente como `SKILL.md` dentro de la carpeta del skill.
