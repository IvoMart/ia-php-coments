# Semana 9 · Plan de orquestación para la App de Comentarios

**Iván Alejandro Martínez · 28/11/2026**

## Tarea e IDs

Completar la conformidad del listado existente: comprobar el orden descendente en el servidor y corregir el mensaje del listado vacío en la interfaz. **F-COM-002/CA-1 y F-COM-002/CA-3**, respectivamente. Mantener fijo el contrato GET actual. La discrepancia de paginación de F-COM-002/CA-2 y P-020 sigue abierta.

## Prueba de independencia

1. B puede trabajar con una respuesta simulada del contrato vigente y no necesita resultados intermedios de A.
2. No comparten archivos ni cambian la interfaz entre capas. A trabaja en api/comments.php y B en js/app.js. El JSON existente es una entrada fija para ambos.
3. Cada salida tiene prueba propia. A mide orden y desempate con datos de prueba. B verifica el mensaje y contador ante una lista vacía simulada.

## Workers

| Campo | A · Orden de consulta | B · Estado vacío |
|---|---|---|
| Rol | PHP y consulta SQL | JavaScript y comportamiento de interfaz |
| Rama | ivo_mart/sem9-orden-listado | ivo_mart/sem9-estado-vacio |
| Worktree | ../comentarios-sem9-orden | ../comentarios-sem9-vacio |
| Alcance | api/comments.php, F-COM-002/CA-1 y D-03. Verificar primero el ORDER BY existente. | js/app.js, F-COM-002/CA-3. Usar el mismo objeto success/comments vigente. |
| Listo | PHP sin errores de sintaxis. GET entrega fechas descendentes y mayor ID primero ante empate. Si ya cumple, entregar evidencia sin diff de producción. | Con success=true y comments=[], se muestra exactamente “Aún no hay comentarios” y contador (0). Una lista con datos conserva el render previo. |
| Detenerse si | Hace falta alterar esquema, paginar o cambiar la forma del JSON. | El estado vacío requeriría cambiar la API o no puede distinguirse de un error de red. |

Preparación propuesta desde el mismo SHA revisado de la rama de integración:

```powershell
git worktree add -b ivo_mart/sem9-orden-listado ../comentarios-sem9-orden HEAD
git worktree add -b ivo_mart/sem9-estado-vacio ../comentarios-sem9-vacio HEAD
git worktree list
```

## Gate de integración y riesgos

La persona integradora revisa alcance, resultados y diffs. Primero incorpora la evidencia o el cambio de A y luego el cambio de B. En una base descartable ejecuta una prueba de humo con lista vacía y otra con fechas distintas, un empate y una respuesta agrupada bajo un padre. Comprueba que la interfaz distinga el estado vacío de un fallo de API. Corre php -l y git diff --check. Si aparece un conflicto de contrato o significado de “vacío”, se detiene la integración y se resuelve con la spec antes de replanificar.

## Cierre

Lo más difícil fue escribir los contratos. Nombrar carpetas distintas es sencillo, pero la independencia se prueba cuando cada frente puede demostrar su resultado con sus propios datos. La decisión de congelar el contrato GET permitió que la prueba de interfaz no dependa del avance de PHP. Este práctico entrega el plan y sus gates.
