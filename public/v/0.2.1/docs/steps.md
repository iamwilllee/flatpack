# Steps

Category: Navigation

Step indicator with done / current / upcoming states and a vertical rail — the core component for task flows.

## Install

First time only: install the theme, which holds the styles of every component.

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/flatpack-theme.json
```

Then import it in your entry stylesheet (such as src/index.css). It already includes @import "tailwindcss", so use it in place of your own Tailwind import:

```css
@import "./styles/flatpack.css";
```

Add the component (its dependencies come with it).

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/steps.json
```

## Usage

```tsx
import { Steps } from "@/components/ui/steps"

<Steps current={0} steps={[{ title: 'Create project' }, { title: 'Publish' }]} />
```

## Task flow

```tsx
import { Steps } from "@/components/ui/steps"

<Steps
  current={1}
  steps={[
    { title: 'Create project', description: 'Enter the basic project details' },
    { title: 'Configure', description: 'Set the core parameters' },
    { title: 'Go live', description: 'Review and save' },
    { title: 'Done' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` | `{ title: string; description?: string }[]` |  | Array of steps |
| `current` | `number` |  | Current step index (0-based) |
