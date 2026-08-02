# Storybook Story Template

## File: `{{COMPONENT_PATH}}.stories.tsx`

```tsx
import type { Meta, StoryObj } from "@storybook/react";

import { {{COMPONENT_NAME}} } from "./{{COMPONENT_FILE}}";

const meta = {
  title: "{{STORY_PATH}}/{{COMPONENT_NAME}}",
  component: {{COMPONENT_NAME}},
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof {{COMPONENT_NAME}}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // default props
  },
};

export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
  args: {
    // props
  },
};
```

## Run Storybook

```bash
pnpm storybook
```

## Checklist

- [ ] `title` follows folder hierarchy
- [ ] Default story covers primary use case
- [ ] Story renders default and edge states
- [ ] Dark mode variant if theme-dependent
- [ ] Interaction test for critical behavior (optional)
