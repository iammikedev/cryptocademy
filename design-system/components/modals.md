# Modals & Dialogs

Primitives: `Dialog`, `AlertDialog` in `components/ui/`.

## Material

- Overlay: `--overlay`
- Content: `--modal` or `.glass-strong`
- Radius: `lg`
- Elevation: `--elevation-large`
- Blur: overlay may blur backdrop lightly

## Behavior

| Action | Spec |
|--------|------|
| Open | Fade + scale 0.98→1, `--duration-moderate`, ease-out |
| Close | Reverse, faster (`--duration-fast`) |
| Escape | Closes (Radix default) |
| Click outside | Closes unless destructive confirm |
| Focus | Trap inside; restore on close |

## Anatomy

Title (`type-h4`) · Description · Body · Footer actions (cancel secondary, confirm primary/destructive)

## Rules

- One primary action
- Destructive confirms use AlertDialog
- No nested modals if avoidable
- Long content: scroll body, pin header/footer
