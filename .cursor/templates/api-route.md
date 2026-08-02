# API Route Handler Template

## File: `app/api/{{ROUTE}}/route.ts`

```ts
import { NextResponse } from "next/server";
import { z } from "zod";

const {{SCHEMA_NAME}} = z.object({
  // fields
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = {{SCHEMA_NAME}}.safeParse(Object.fromEntries(searchParams));

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    // TODO: fetch or compute data
    const data = { ok: true };

    return NextResponse.json(data);
  } catch (error) {
    console.error("[{{ROUTE}} GET]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = {{SCHEMA_NAME}}.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    // TODO: handle mutation
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[{{ROUTE}} POST]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

## Checklist

- [ ] Zod validation on all inputs
- [ ] Typed response shapes (shared in `types/` or feature schema)
- [ ] No secrets in responses or logs
- [ ] Appropriate HTTP status codes
- [ ] Rate limiting / auth when handling real data (future)
