# Semana 10 · Memoria y Human in the Loop

**Iván Alejandro Martínez · 28/11/2026 · app-comentarios**  
Agente: OpenCode 2.1.4 con Engram 3.7.2 por MCP.

## 1. Laboratorio

| Paso | Resultado y evidencia |
|---|---|
| Instalar y verificar | Funcionó. El binario oficial de Windows pasó la comprobación SHA-256 y respondió engram 3.7.2. |
| Conectar por MCP | Funcionó. OpenCode mostró Engram conectado. Un cliente stdio enumeró 23 herramientas, incluidas mem_save y mem_search. |
| Sesión inicial | Funcionó. Guardé las tres memorias técnicas en el proyecto app-comentarios mediante mem_save. |
| Cierre y nueva sesión | Funcionó. Cerré el primer proceso stdio y abrí otro con el mismo almacén. |
| Recuperación | Funcionó. mem_search recuperó la decisión. En una sesión nueva de OpenCode pedí consultar el tema sin indicar el comportamiento acordado. El agente buscó y leyó la observación #1, recuperó el rechazo de DELETE con HTTP 405 antes de PDO y citó RN-005 y P-017. La consulta no editó archivos. |

El protocolo se incorporó a AGENTS.md. Los controles de la matriz son propuestas para los futuros flujos de integración y publicación.

## 2. Memorias

| Tipo y título | Qué | Por qué | Dónde |
|---|---|---|---|
| Decisión · Borrado bloqueado en v1 | Admitir GET y POST. Rechazar DELETE con 405 y Allow antes de abrir PDO. | El servidor aún no verifica el rol de moderador. | api/comments.php, AGENTS.md, RN-005 y P-017. |
| Causa raíz · Límites de contenido | El guard actual usa strlen con 1000 bytes y carece del mínimo de 3. | El ensayo de la semana 6 mostró que 2 y 251 caracteres ASCII pasan la condición vigente. | api/comments.php, P-001 y entregas-certificacion/comprobar-rango.php. |
| Callejón sin salida · Duplicar endpoints a partir de stubs | Se evaluó la idea de poner a funcionar los stubs como nuevas rutas para separar creación y listado. El andamiaje de Semana 5 conservó el endpoint operativo. | El diseño exige separación lógica y la interfaz depende de GET/POST sobre una misma URL. Abrir dos rutas no resuelve el defecto de validación. | api/comments/create.php, api/comments/list.php y js/app.js. |

## 3. Protocolo para AGENTS.md

- Proyecto Engram: app-comentarios.
- Al iniciar, buscar memorias del proyecto y contrastarlas con la spec vigente.
- Al cerrar una decisión de diseño, guardar tipo decision con qué, por qué y dónde.
- Al resolver un bug, guardar tipo bugfix con causa raíz, verificación y ubicación.
- Al cerrar la sesión, registrar hecho, pendiente y siguiente paso.
- Excluir secretos, credenciales y datos personales. Si hay contradicción con la spec, avisar y proponer corregir la memoria.
- Si la herramienta no responde, declarar el estado y basar el trabajo en los artefactos versionados.

## 4. Matriz de autonomía

Controles propuestos para el proyecto.

| Acción | Reversible | Autonomía | Control técnico |
|---|---|---|---|
| Leer spec y código | Sí, sin escritura | Autónoma | Sandbox en solo lectura durante planificación. |
| Consultar metadatos MySQL | Sí, sin escritura | Autónoma | Cuenta MCP limitada a SELECT sobre la tabla autorizada. |
| Editar código de aplicación | Sí, con Git | Plan y aprobación | Rama aislada y revisión obligatoria para fusionar. |
| Publicar un cambio | Depende del cambio | Aprobación explícita | Entorno protegido con revisor humano distinto del ejecutor y credencial de despliegue limitada al pipeline. |
| Aplicar migración a producción | Depende de la migración | Aprobación explícita | Cuenta DDL separada en job protegido con revisión de SQL y respaldo comprobado. |
| Borrar comentarios vía API en v1 | No, puede haber cascada | Prohibido | 405 antes de PDO, ausencia de botón y credencial MCP sin DELETE. |

## 5. Reflexión HITL

1. **Moción sobre supervisión y riesgo.** Una consulta reversible puede quedar bajo autonomía del agente. Los cambios con efectos sobre usuarios requieren aprobación de un revisor identificado antes de liberar el pipeline.
2. **Qué habría frenado la aceptación apresurada.** En el sprint inicial, ver el formulario y una respuesta debajo del padre hacía tentador dar el trabajo por terminado. Un gate que exija casos de 2 y 251 caracteres enviados directamente al servidor habría expuesto la brecha antes de aprobar.
3. **Responsabilidad.** La persona que aprueba responde por la decisión de liberar el cambio y el equipo propietario responde por contener y corregir el incidente. El agente entrega evidencia y trazabilidad para que la revisión sea efectiva.

