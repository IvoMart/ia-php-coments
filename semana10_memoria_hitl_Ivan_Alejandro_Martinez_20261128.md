# Actividad Semana 10 — Memoria y HITL

**Trayecto:** Arquitectos de Orquestación e Ingeniería IA  
**Estudiante:** Iván Alejandro Martínez  
**Fecha:** 2026-11-28  
**Repositorio / equipo:** app-comentarios  
**Agente / IDE:** OpenCode 2.1.4 con Engram 3.7.2 por MCP; cliente stdio para el ensayo reproducible

## 1. Resultado del laboratorio

| Paso | Resultado |
|---|---|
| 1. Instalar y verificar | Funcionó |
| 2. Conectar por MCP | Funcionó |
| 3. Sesión del lunes | Funcionó |
| 4. Cierre de sesión | Funcionó |
| 5. Prueba del martes | Funcionó |

**Observaciones:** 1) Instalé Engram 3.7.2 y verifiqué engram version. 2) El cliente MCP enumeró 23 herramientas y OpenCode mostró Engram conectado. 3) Guardé tres memorias técnicas mediante mem_save en app-comentarios. 4) Cerré el primer proceso stdio y abrí otro con el mismo almacén. 5) mem_search recuperó la decisión de borrado. En una sesión nueva de OpenCode pedí consultar el tema sin adelantar el resultado: el agente buscó y leyó la observación #1, recuperó el rechazo HTTP 405 antes de PDO, citó RN-005 y P-017 y no editó archivos. El protocolo quedó incorporado a AGENTS.md.

## 2. Memorias de calidad

### Memoria 1: Borrado bloqueado en v1

- **Tipo:** Decisión de diseño
- **Qué:** Admitir GET y POST. Rechazar DELETE con 405 y Allow antes de abrir PDO.
- **Por qué:** El servidor aún no verifica el rol de moderador.
- **Dónde:** api/comments.php, AGENTS.md, RN-005 y P-017.

### Memoria 2: La condición de longitud usa bytes y un máximo incorrecto

- **Tipo:** Causa raíz de un bug
- **Qué:** El guard original usaba strlen, admitía hasta 1000 bytes y carecía de mínimo. El guard corregido cuenta caracteres Unicode y exige entre 3 y 250.
- **Por qué:** El ensayo de Semana 6 mostró que 2 y 251 caracteres ASCII pasaban el guard original. Las pruebas HTTP de la versión corregida confirmaron que ambos casos se rechazan.
- **Dónde:** api/comments.php, P-001 y entregas-certificacion/comprobar-rango.php.

### Memoria 3: Duplicar endpoints a partir de stubs

- **Tipo:** Callejón sin salida
- **Qué:** Se evaluó activar los stubs como rutas para separar creación y listado. El andamiaje de Semana 5 conservó el endpoint operativo.
- **Por qué:** El diseño exige separación lógica. La interfaz usa GET y POST sobre la misma URL. Abrir nuevas rutas no resuelve la brecha de validación.
- **Dónde:** api/comments/create.php, api/comments/list.php, js/app.js y registro de Semana 5.

## 3. Protocolo de memoria para AGENTS.md

```md
## Protocolo de memoria (Engram)
- Proyecto: app-comentarios
- AL INICIAR una sesión: buscar memorias del proyecto relacionadas con la tarea antes de proponer nada.
- AL DECIDIR algo de diseño: guardar tipo "decision" con qué, por qué y dónde.
- AL RESOLVER un bug: guardar tipo "bugfix" con causa raíz y cómo se detectó.
- AL TERMINAR una sesión: guardar un resumen (hecho, pendiente, próximos pasos).
- NUNCA guardar secretos, credenciales ni datos personales.
- Si una memoria contradice la spec, gana la spec: avisar y proponer corregir la memoria.
- Si Engram no responde, registrar el estado y continuar con los artefactos versionados. Guardar solo evidencia técnica necesaria y verificarla contra el requisito vigente.
```

## 4. Matriz de autonomía

| Acción | Reversible | Nivel sugerido | Control técnico |
|---|---|---|---|
| Leer spec y código | Sí, sin escritura | Autónomo | Sandbox en solo lectura durante planificación. |
| Consultar metadatos MySQL | Sí, sin escritura | Autónomo | Cuenta MCP con SELECT acotado a app_comentarios.comments. |
| Editar código | Sí, con Git | Plan + aprobación | Rama aislada y revisión obligatoria antes de fusionar. |
| Publicar un cambio | Depende del cambio | Aprobación explícita | Entorno protegido con revisor humano distinto del ejecutor y credencial de despliegue limitada al pipeline. |
| Aplicar migración a producción | Depende de la migración | Aprobación explícita | Cuenta DDL separada en job protegido con revisión del SQL y respaldo comprobado. |
| Borrar comentarios vía API en v1 | No, puede haber cascada | Prohibido para el agente | 405 antes de PDO, ausencia de botón y cuenta MCP sin DELETE. |
| Borrar datos o usar credenciales de producción | No | Prohibido para el agente | Sin permisos de escritura ni credenciales en el entorno del agente. |

## 5. Reflexión HITL

**1. Moción y regla del equipo:** Moción sobre supervisión y riesgo. Una consulta reversible puede quedar bajo autonomía del agente. Los cambios con efectos sobre usuarios requieren la aprobación de un revisor identificado antes de liberar el pipeline.

**2. Automation bias:** En el sprint inicial, ver el formulario y una respuesta debajo del padre hacía tentador dar el trabajo por terminado. Un gate con casos de 2 y 251 caracteres enviados directamente al servidor habría expuesto la brecha antes de aprobar.

**3. Responsabilidad:** La persona que aprueba responde por la decisión de liberar el cambio. El equipo propietario responde por contener y corregir el incidente. El agente aporta evidencia y trazabilidad para la revisión.

---

Generado el 28/11/2026, 09:27:19  
> La actividad documenta el laboratorio y el diseño de supervisión; no reemplaza la revisión del docente.
