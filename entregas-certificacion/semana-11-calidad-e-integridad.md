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

## Estado remoto verificado

- **GitHub `main`:** protegido. Requiere Pull Request y los checks `quality`,
  `CodeQL (JavaScript)`, `Semgrep (PHP)`, `Dependency Review` y `Gitleaks`.
  Las alertas de vulnerabilidades están habilitadas para que Dependency Review
  pueda ejecutarse.
- **GitHub PR #6:** los checks de calidad y seguridad pasaron. La aprobación
  independiente se quitó de la protección de `main` porque el repositorio tiene
  una sola persona propietaria; los checks automáticos siguen siendo
  obligatorios.
- **GitLab `main`:** protegido, sin push directo. El merge requiere que pase el
  pipeline.
- **GitLab MR !1:** los cuatro jobs pasaron. El job de Gitleaks se corrigió en
  `f313dfa` al usar la imagen publicada `zricethezav/gitleaks`.
- **Aprobación en GitLab:** no es obligatoria. `@IvoMart` es el único miembro
  actual del proyecto; se conserva el gate automático de pipeline.

Actualmente no hay `composer.json`, `package.json` ni archivos lock de
dependencias de la aplicación; por eso no se inventó ni agregó una biblioteca
de runtime para habilitar una auditoría de paquetes.

## Configuración pendiente

- Cuando se defina un hosting y una persona revisora de despliegue, crear el
  Environment `production` en GitHub con ramas permitidas y aprobación
  obligatoria.
- Mantener el repositorio público si se quieren usar sin costo las funciones
  de seguridad de GitHub mencionadas en la clase; revisar su disponibilidad
  actual en GitHub Docs.

`.github/CODEOWNERS` y `CODEOWNERS` asignan revisiones de la configuración a
`@IvoMart`. Los archivos de pipeline no contienen secretos.

## Límite actual de CD

Los remotos GitHub y GitLab son repositorios de código, no destinos de
despliegue. No se agregó un paso ficticio de publicación: el Environment de
GitHub queda documentado para proteger el futuro job de producción, que requiere
definir servidor/proveedor, protocolo y ruta. No se deben guardar credenciales
de producción en el repositorio; usá los secretos protegidos del Environment o
las variables CI/CD protegidas de GitLab.
