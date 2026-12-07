# Popover

Category: Feedback

Popover card anchored to its trigger that closes on an outside click.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/popover.json
```

## Usage

```tsx
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent title="Title">Content</PopoverContent>
</Popover>
```

## Delivery details

```tsx
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger>Delivery details</PopoverTrigger>
  <PopoverContent title="Estimated delivery">
    Your order arrives on Nov 20.
  </PopoverContent>
</Popover>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | Popover root: open by default |
| `title` | `string` |  | PopoverContent: title |
| `side` | `"top" \| "bottom"` | `"bottom"` | PopoverContent: placement |
| `open / onOpenChange` | `boolean / (open) => void` |  | Popover: controlled mode |
| `side / align / sideOffset` | `string / number` |  | PopoverContent: placement |
