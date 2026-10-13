# ARQUITECTURA GENERAL: 
sistema cliente-servidor simple; 
una interfaz consume una API que valida y persiste comentarios en una base de datos.

## DECISIONES TÉCNICAS:

- D-01 (F-COM-001, CA-3) — la creación de un comentario es atómica; se descartó permitir guardados parciales por simplicidad de manejo de errores.
- D-02 (F-COM-001, CA-2) — la validación de longitud máxima se ejecuta en el backend; se descartó validar solo en el frontend porque cualquier cliente directo a la API podría saltearla.
- D-03 (F-COM-002, CA-1) — el orden cronológico del listado se calcula en cada consulta, no se guarda precalculado; se descartó precalcularlo para evitar inconsistencias cuando se agregan comentarios nuevos entre lecturas.
- ESTRUCTURA DE MÓDULOS: un módulo de comentarios (recibe, valida, persiste) y un módulo de listado (consulta y ordena) como componentes lógicos separados, aunque convivan en el mismo servicio por ahora.

# FUERA DE ALCANCE TÉCNICO: 
- cachear el listado — evaluado y descartado por la complejidad de invalidación; 
- autenticación de usuarios — fuera de alcance porque el requirements.md tampoco la incluyó.

# DUDAS TÉCNICAS PENDIENTES: 
- qué pasa si dos comentarios se envían al mismo tiempo desde el mismo usuario — no se resolvió hoy, se registra para la Semana 5.