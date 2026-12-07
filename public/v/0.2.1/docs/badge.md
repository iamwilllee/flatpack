# Badge

Category: Data display

Small label for status and category. Four variants, set in monospace uppercase.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/badge.json
```

## Usage

```tsx
import { Badge } from "@/components/ui/badge"

<Badge>New</Badge>
```

## Variants

```tsx
import { Badge } from "@/components/ui/badge"

<Badge>New</Badge>
<Badge variant="outline">For sale</Badge>
<Badge variant="success">In stock</Badge>
<Badge variant="danger">Sold out</Badge>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"default" \| "outline" \| "success" \| "danger"` | `"default"` | Visual variant: ink fill / outline / success text / danger text. Status colors apply to text only, never a fill |
| `...props` | `HTMLAttributes<HTMLSpanElement>` |  | Native span attributes |
