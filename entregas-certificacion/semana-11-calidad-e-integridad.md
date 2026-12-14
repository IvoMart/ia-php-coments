# Semana 11 · Calidad e Integridad

## Pipeline implementado

Los workflows de GitHub Actions se ejecutan en cada Pull Request hacia `main`.
La integración continua verifica:

- Sintaxis de todos los archivos PHP con PHP 8.4 y `mbstring`.
- Sintaxis de los archivos JavaScript con Node.js 22.
- Contrato HTTP de la API: rechazo de `DELETE` con 405, `Allow: GET, POST` y
  JSON; y rechazo de contenido vacío, menor a 3 caracteres o mayor a 250.

El workflow de seguridad agrega estas auditorías:

- **SAST:** CodeQL para JavaScript y Semgrep para PHP. CodeQL no analiza PHP.
- **SCA:** Dependency Review falla ante vulnerabilidades altas o críticas en
  dependencias del Pull Request; Dependabot revisa semanalmente las acciones de
  GitHub utilizadas por los workflows.
- **Secretos:** Gitleaks analiza el historial completo en Pull Requests y en el
  escaneo semanal.

`.gitlab-ci.yml` replica los gates de lint y contrato API y ejecuta Semgrep y
Gitleaks en pipelines de Merge Request y en la rama predeterminada. El archivo
raíz `CODEOWNERS` asigna a `@IvoMart` la revisión de la configuración de CI/CD;
`.github/CODEOWNERS` conserva la regla específica para GitHub.

Actualmente no hay `composer.json`, `package.json` ni archivos lock de
dependencias de la aplicación; por eso no se inventó ni agregó una biblioteca
de runtime para habilitar una auditoría de paquetes.

## Configuración requerida en GitHub

La configuración del repositorio no se puede versionar junto a los workflows:

1. En **Settings → Rules → Rulesets** (o protección de ramas), proteger `main`,
   exigir Pull Request y al menos una aprobación de otra persona.
2. Marcar como obligatorios los checks de calidad y seguridad que aparecen en
   el primer Pull Request: los jobs `quality`, `CodeQL (JavaScript)`,
   `Semgrep (PHP)`, `Dependency Review` y `Gitleaks`.
3. En **Settings → Environments**, crear `production`, restringir las ramas de
   despliegue a `main` y configurar revisores obligatorios antes de entregar
   cambios a producción.
4. Mantener el repositorio público si se quieren usar sin costo las funciones
   de seguridad de GitHub mencionadas en la clase; revisar la disponibilidad
   actual de cada función en GitHub Docs.
5. En GitLab, proteger la rama predeterminada, exigir que pase el pipeline para
   fusionar y configurar la aprobación por Code Owners si el plan del proyecto
   ofrece esa regla.

`.github/CODEOWNERS` y `CODEOWNERS` asignan revisiones a `@IvoMart`. Los
archivos de pipeline no contienen secretos.

## Límite actual de CD

Los remotos GitHub y GitLab son repositorios de código, no destinos de
despliegue. No se agregó un paso ficticio de publicación: el Environment de
GitHub queda documentado para proteger el futuro job de producción, que requiere
definir servidor/proveedor, protocolo y ruta. No se deben guardar credenciales
de producción en el repositorio; usá los secretos protegidos del Environment o
las variables CI/CD protegidas de GitLab.
