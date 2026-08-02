# Forms

Form patterns using React Hook Form, Zod, and shadcn/ui inputs.

## Stack

| Layer | Library |
|-------|---------|
| Form state | React Hook Form |
| Validation | Zod + `@hookform/resolvers/zod` |
| UI | shadcn `Form`, `Input`, `Select`, `Checkbox`, `Switch` |

## Structure

```tsx
const schema = z.object({
  symbol: z.string().min(1),
  timeframe: z.enum(['1h', '4h', '1d']),
});

const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema),
});
```

Wrap fields with shadcn `<FormField>` for label/error/id wiring.

## Field layout

```html
<div class="space-y-2">
  <Label />
  <Input />
  <FormMessage /> <!-- error text -->
</div>
```

Form-level spacing: `space-y-6` between fields.

## Input styling

- Border: `border-input`
- Radius: `rounded-md`
- Focus: ring via `--ring`
- Invalid: `aria-invalid` + `border-destructive`

## Selects and comboboxes

- Symbol picker: searchable combobox (future)
- Timeframe: `Select` with fixed options

## Settings vs lesson forms

| Type | Pattern |
|------|---------|
| Chart settings | Inline compact controls in toolbar |
| User preferences | Dialog or settings page |
| Lesson quiz (future) | Card-embedded fields |

## Validation UX

- Validate on blur for text; on change for selects
- Error messages: concise, actionable (`"Symbol is required"`)
- Do not clear unrelated fields on error

## Accessibility

- Every input has `<Label htmlFor>`
- Errors linked via `aria-describedby`
- Required fields: visual indicator + `aria-required`

## Server Actions (future)

Submit via Server Action; return `{ errors }` shape for RHF `setError`.

## Do not

- Store form draft in Zustand unless multi-step wizard requires it
- Disable submit without explaining validation failures
