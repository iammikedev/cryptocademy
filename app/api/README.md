# API Routes

Next.js Route Handlers (`app/api/**/route.ts`).

## Purpose

HTTP endpoints for server-side operations that are not Server Actions. Prefer Server Actions for mutations from the UI when possible.

## Rules

- Validate input with Zod
- Never return secrets
- See `.cursor/rules/api.mdc` and `.cursor/skills/api-route/`
