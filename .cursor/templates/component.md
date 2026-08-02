# Component Template

Use for shared or feature-local React components.

## File: `{{COMPONENT_PATH}}.tsx`

```tsx
import { cn } from "@/lib/utils";

export type {{COMPONENT_NAME}}Props = {
  className?: string;
  children?: React.ReactNode;
};

export function {{COMPONENT_NAME}}({ className, children }: {{COMPONENT_NAME}}Props) {
  return (
    <div className={cn("", className)} data-slot="{{KEBAB_NAME}}">
      {children}
    </div>
  );
}
```

## Client component variant

Add `"use client";` as the first line only if the component uses hooks, events, or browser APIs.

## With shadcn composition

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type {{COMPONENT_NAME}}Props = {
  title: string;
  className?: string;
};

export function {{COMPONENT_NAME}}({ title, className }: {{COMPONENT_NAME}}Props) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{/* content */}</CardContent>
    </Card>
  );
}
```

## Checklist

- [ ] Props interface exported
- [ ] `cn()` for className merging
- [ ] Semantic HTML (button vs div)
- [ ] Storybook story if reusable
- [ ] No `any`
