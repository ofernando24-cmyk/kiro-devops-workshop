# Kiro DevOps Workshop

[![CI Pipeline](https://github.com/ofernando24-cmyk/kiro-devops-workshop/actions/workflows/ci.yml/badge.svg)](https://github.com/ofernando24-cmyk/kiro-devops-workshop/actions/workflows/ci.yml)

Workshop práctico para aprender DevOps con Kiro y GitHub Actions.

## Stack Tecnológico

- **Runtime**: Node.js 20
- **Testing**: Jest
- **Linting**: ESLint
- **CI/CD**: GitHub Actions
- **Deploy**: AWS (Lambda/ECS)

## Requisitos Previos

- Node.js 20 o superior
- Cuenta de GitHub
- Cuenta de AWS (para deploy)

## Instalación

```bash
npm install
```

## Scripts Disponibles

```bash
# Ejecutar tests
npm test

# Ejecutar tests con coverage
npm run test:coverage

# Lint
npm run lint

# Build
npm run build
```

## Estructura del Workshop

- **Day 1**: Introducción y laboratorios básicos
- **Day 2**: Avanzado y code challenges

## Pipeline CI

El pipeline se define en `.github/workflows/ci.yml` y ejecuta:
- Lint con ESLint
- Tests con Jest
- Build

Se activa en:
- Push a main
- Pull requests

## Secrets Requeridos

Configura en GitHub Settings → Secrets:
- `CARVAJAL_SLACK_WEBHOOK` - Webhook de Slack para notificaciones