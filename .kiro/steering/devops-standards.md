# Estándares DevOps del Equipo

## GitHub Actions

- **Todos los pipelines deben usar GitHub Actions** como sistema de CI/CD.
- Los workflows deben estar ubicados en `.github/workflows/`.

## Naming Convention

- **Los workflows deben tener nombres descriptivos en español**.
- Ejemplos: `ci.yml`, `despliegue.yml`, `pruebas.yml`.

## Estructura de Workflows

- **Siempre incluir steps de lint, test y build** en todos los workflows.
- Orden recomendado: lint → test → build.

## Versión de Node.js

- **Usar Node.js 20 como versión por defecto**.
- Configurar en los workflows:
```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
```

## Secrets

- **Los secrets se referencian con el prefijo `CARVAJAL_`**.
- Ejemplo: `secrets.CARVAJAL_NPM_TOKEN`
- No usar prefijos como `SECRET_`, `API_`, u otros.

## Notificaciones

- **Incluir notificación a Slack en caso de fallo**.
- Configurar using GitHub Actions' slack notification action.
- Canal objetivo: #devops-alerts
- Incluir información del workflow, job, y enlace al log.

## Ejemplo de Workflow Estándar

```yaml
name: Integraión Continua

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Configurar Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Instalar dependencias
        run: npm ci
        
      - name: Lint
        run: npm run lint
        
      - name: Test
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Notificar fallo a Slack
        if: failure()
        uses: slackapi/slack-github-action@v1
        with:
          webhook: ${{ secrets.CARVAJAL_SLACK_WEBHOOK }}
          message: "Fallo en el workflow ${{ github.workflow }}"
```