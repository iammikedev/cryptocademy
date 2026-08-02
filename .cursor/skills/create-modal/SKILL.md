---
name: create-modal
description: Creates dialogs and modals using shadcn/ui Dialog and AlertDialog patterns. Use when building modals, confirmations, or multi-step overlays; triggers include "modal", "dialog", "popup", "confirmation".
---

# Create Modal

## Purpose

Implement dialogs using Radix-based shadcn components with consistent structure, titles, and mobile-safe layouts.

## When to use

- Confirmations, forms in overlay, detail panels, multi-step wizards
- User mentions: "modal", "dialog", "alert", "overlay", "popup"

## Thinking process

1. Choose component: `Dialog` (general), `AlertDialog` (destructive confirm), `Sheet` (side panel).
2. State: local `open` vs URL-driven (search params) for shareable modals.
3. Forms inside modals: RHF + Zod; submit stays in modal until success.
4. Prevent nested modals unless unavoidable.

## Implementation steps

1. Ensure shadcn Dialog exists: `components/ui/dialog.tsx`; add via shadcn CLI if missing.
2. Create feature modal in `features/[feature]/components/[name]-dialog.tsx`.
3. Structure:

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>...</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>...</DialogTitle>
      <DialogDescription>...</DialogDescription>
    </DialogHeader>
    {/* body */}
    <DialogFooter>...</DialogFooter>
  </DialogContent>
</Dialog>
```

4. Wire controlled state from parent or Zustand UI slice.
5. For destructive actions, use `AlertDialog` with explicit Confirm/Cancel.
6. Close on Escape; confirm unsaved changes if form is dirty.
7. Mobile: full-width content, max-h with scroll, safe-area padding.
8. Lazy-load heavy modal content with dynamic import when modal opens.

## Best practices

- Always provide `DialogTitle` and `DialogDescription`.
- Use `asChild` on triggers to avoid nested buttons.
- Do not put page-level navigation inside modals.
- Match design-system spacing in `DialogContent` via `className`.

## Output format

```
## Modal: [name]

**Component path:** ...
**Variant:** Dialog | AlertDialog | Sheet
**State:** local | URL | store
```
