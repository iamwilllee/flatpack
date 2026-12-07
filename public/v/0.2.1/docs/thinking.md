# Thinking

Category: AI

The assistant's reasoning, folded under one line so the answer stays in front. While it works the line shows a spinner and the trace is open; when it finishes it reads "Thought for 12s" and the user can open it to check the steps.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/thinking.json
```

## Usage

```tsx
import { Thinking } from "@/components/ui/thinking"

<Thinking duration={12}>
  Checked stock for the three chairs, then read the reorder rule.
</Thinking>
```

## Working and finished

```tsx
import { Thinking } from "@/components/ui/thinking"

<Thinking status="thinking">
  Looking for chairs with fewer than 10 units.
</Thinking>
<Thinking duration={12}>
  Checked stock for the three chairs, then read the reorder rule.
</Thinking>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"thinking" \| "done"` | `"done"` | While thinking it shows a spinner and starts open |
| `duration` | `number` |  | Seconds it thought for, shown in the finished label |
| `label` | `ReactNode` |  | Replaces the label, for localization |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` |  | Open state, controlled or uncontrolled |
| `children` | `ReactNode` |  | The reasoning. Without children the label is plain text and does not unfold |
