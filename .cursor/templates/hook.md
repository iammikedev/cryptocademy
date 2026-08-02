# Custom Hook Template

## File: `hooks/use{{HOOK_NAME}}.ts` or `features/{{FEATURE}}/hooks/use{{HOOK_NAME}}.ts`

```tsx
"use client";

import { useCallback, useState } from "react";

export type Use{{HOOK_NAME}}Options = {
  initialValue?: boolean;
};

export type Use{{HOOK_NAME}}Return = {
  value: boolean;
  setValue: (next: boolean) => void;
  toggle: () => void;
};

export function use{{HOOK_NAME}}(
  options: Use{{HOOK_NAME}}Options = {},
): Use{{HOOK_NAME}}Return {
  const { initialValue = false } = options;
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  return { value, setValue, toggle };
}
```

## With TanStack Query

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";

import { fetch{{RESOURCE}} } from "@/features/{{FEATURE}}/lib/api";

export function use{{HOOK_NAME}}(id: string) {
  return useQuery({
    queryKey: ["{{QUERY_KEY}}", id],
    queryFn: () => fetch{{RESOURCE}}(id),
    enabled: Boolean(id),
  });
}
```

## Checklist

- [ ] `"use client"` only when using React hooks in app dir
- [ ] Return type exported
- [ ] Stable callbacks via `useCallback` when returned
- [ ] Query keys centralized or documented
