# Build Modal

## Goal

Build accessible modal/dialog patterns for confirmations, education tips, and multi-step forms using shadcn Dialog or Alert Dialog.

## Constraints

- Use `@/components/ui/dialog` or `alert-dialog` — do not rebuild focus trap
- Client component; lazy load heavy modal content if needed
- Focus trap, Esc to close, restore focus to trigger on close
- `DialogTitle` and `DialogDescription` required
- Destructive actions use Alert Dialog with explicit confirm/cancel
- Scroll lock handled by Radix; long content scrolls inside dialog body
- Follow `.cursor/context/do-not.md`

## Acceptance criteria

- [ ] Opens/closes via trigger button and keyboard
- [ ] Focus trapped while open; returns to trigger on close
- [ ] Screen reader announces title on open
- [ ] Click outside behavior documented (close vs persist)
- [ ] Mobile: dialog fits viewport with internal scroll
- [ ] Default, destructive confirm, and long content states work
- [ ] E2E or unit test for open/close behavior
