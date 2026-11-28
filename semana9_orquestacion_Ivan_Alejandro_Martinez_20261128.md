# Plan de orquestación — Semana 9

**Actividad:** Sistemas multi-agente · Git Worktrees  
**Estudiante:** Iván Alejandro Martínez  
**Fecha:** 2026-11-28

## 1. Tarea y frentes

**Tarea:** Completar la conformidad del listado: verificar orden descendente en servidor y corregir el mensaje del estado vacío en interfaz. Mantener el contrato GET actual.

**IDs de la spec:** F-COM-002/CA-1 (orden descendente), F-COM-002/CA-3 (estado vacío) y D-03 (orden en cada consulta).

## 2. Prueba de independencia

| Pregunta | Respuesta |
|---|---|
| ¿B necesita el resultado parcial de A? | No |
| ¿Comparten archivo o contrato crítico? | No |
| ¿Cada worker tiene salida verificable? | Sí |

**Justificación:** A trabaja sobre api/comments.php y B sobre js/app.js. El GET vigente es una entrada fija. A verifica con datos sintéticos el orden y desempate. B usa una respuesta simulada success=true, comments=[] para probar el mensaje y el contador, sin esperar el resultado de A.

## 3. Workers, ramas y worktrees

### Worker 1: A · Orden de consulta

- **Rol:** PHP y SQL
- **Rama:** `ivo_mart/sem9-orden-listado`
- **Worktree:** `../comentarios-sem9-orden`
- **Alcance:** api/comments.php. F-COM-002/CA-1 y D-03. Verificar primero el ORDER BY existente.
- **Criterio de listo:** PHP sin errores de sintaxis. GET entrega fechas descendentes y mayor ID primero ante empate. Si ya cumple, entregar evidencia sin diff de producción.
- **Detenerse si:** Hace falta alterar esquema, paginar o cambiar el JSON.

### Worker 2: B · Estado vacío

- **Rol:** JavaScript e interfaz
- **Rama:** `ivo_mart/sem9-estado-vacio`
- **Worktree:** `../comentarios-sem9-vacio`
- **Alcance:** js/app.js, F-COM-002/CA-3. Consumir el objeto success/comments vigente.
- **Criterio de listo:** Con lista vacía exitosa se muestra exactamente “Aún no hay comentarios” y contador (0). Una lista con datos conserva el render previo.
- **Detenerse si:** El estado vacío requeriría cambiar la API o no puede distinguirse del error de red.

## 4. Integración y riesgos

**Plan de integración:** Crear ambas ramas desde el mismo SHA revisado con git worktree add -b y verificar git worktree list. El integrador revisa evidencia y diffs. Primero incorpora A, luego B. Antes de fusionar, correr php -l y git diff --check. En una base descartable, probar lista vacía y lista con fechas distintas, un empate y una respuesta agrupada bajo el padre. Verificar también un error de API. Si hay incompatibilidad se detiene el merge y se aclara el contrato con la spec.

**Riesgos y decisiones implícitas:** Confundir una lista vacía exitosa con un fallo de API o dejar que la discrepancia de paginación de F-COM-002/CA-2 y P-020 se cuele en el alcance. Fijar el JSON vigente y dejar la discrepancia para una decisión de requisitos.

## 5. Cierre — síntesis final

Lo más difícil fue escribir los contratos. Trabajar en carpetas distintas no garantiza independencia. Cada frente necesita una salida medible con sus propios datos. Fijar el contrato GET permitió que la prueba de interfaz sea independiente del avance de PHP.

---

Generado el 28/11/2026, 09:26:04  
> El plan es un documento de diseño: no reemplaza la ejecución real de los worktrees.
