---
name: api-route
description: Implements Next.js App Router route handlers and server actions with Zod validation. Use when building API endpoints, server actions, or backend-for-frontend layers; triggers include "API route", "route handler", "server action", "endpoint".
---

# API Route

## Purpose

Create type-safe, validated server endpoints using Next.js Route Handlers (`app/api/`) and Server Actions (`"use server"`) following `architecture/api.md` and `.cursor/rules/api.md`.

## When to use

- REST endpoints for client features
- Server Actions for form mutations
- BFF layer for external data (market education content, user progress)
- User mentions: "API", "route handler", "server action", "endpoint", "POST", "GET"

## Thinking process

1. Route Handler vs Server Action:
   - **Route Handler**: external clients, webhooks, explicit HTTP semantics
   - **Server Action**: form mutations from React components, progressive enhancement
2. Validate all inputs with Zod — never trust client.
3. Return consistent error shape; use proper HTTP status codes.
4. Auth/session checks at handler entry (when auth exists).
5. No trading execution or real broker calls in education platform APIs unless explicitly scoped.

## Implementation steps

### Route Handler

1. Create `app/api/[resource]/route.ts` or nested dynamic routes.
2. Export named HTTP methods: `GET`, `POST`, `PATCH`, `DELETE`.
3. Pattern:

```ts
import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({ /* ... */ });

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    // business logic
    return NextResponse.json({ data: result });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

4. Colocate schemas in `lib/schemas/` or `features/[name]/schemas/`.
5. Share types: `z.infer<typeof schema>`.
6. React Query client hooks in `features/[name]/hooks/`.

### Server Action

1. Create `features/[name]/actions/[action].ts` with `"use server"` at top.
2. Validate with Zod; call `revalidatePath` / `revalidateTag` when mutating cached data.
3. Return `{ success: true, data } | { success: false, error }` for client handling.
4. Wire to forms via RHF `action` prop or `useTransition`.

### Testing

- Validate schemas locally; keep handlers typed and Zod-gated

## Best practices

- Never expose secrets; use `process.env` server-side only.
- Rate-limit public endpoints when documented in architecture.
- Use `NextResponse.json` with explicit status; no thrown errors to client unhandled.
- Idempotent mutations where possible; document side effects.
- Log errors server-side; generic message to client.
- CORS: default Next.js same-origin; configure only if required.

## Output format

```markdown
# API: [Resource/Action]

## Type
- Route Handler | Server Action

## Endpoint
- `POST /api/...` or `actionName`

## Schema
```ts
// zod schema
```

## Response
- 200: `{ data: ... }`
- 400: validation error shape
- 401/403: auth (if applicable)

## Client integration
- Hook: `features/.../hooks/use-...`

## Files
- [list]

## Tests
- [files]
```
