# Tooltip

Category: Feedback

Tooltip that appears on hover or focus, with top and bottom placement.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/tooltip.json
```

## Usage

```tsx
import { Tooltip } from "@/components/ui/tooltip"

<Tooltip content="Tooltip text">
  <Button>Hover me</Button>
</Tooltip>
```

## Top & bottom

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Tooltip } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

<Tooltip content="Tooltip on top">
  <Button size="sm" variant="outline">Top tooltip</Button>
</Tooltip>
<Tooltip content="Tooltip on bottom" side="bottom">
  <Button size="sm" variant="outline">Bottom tooltip</Button>
</Tooltip>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode` |  | Tooltip content |
| `side` | `"top" \| "bottom"` | `"top"` | Placement |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` |  | Controlled or uncontrolled visibility |
| `side / align / sideOffset / delay / disabled` | `string / number / boolean` |  | Placement, delay, disabled |
| `TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent` | `compound` |  | Compound form: the trigger gets aria-describedby pointing at the content, and render swaps in your own element |
