# Button

Category: General

A button triggers an action. Five visual variants and four sizes; black is the primary color, and data-slot drives theming.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

## Usage

```tsx
import { Button } from "@/components/ui/button"

<Button>Build your interface</Button>
```

## Variants

```tsx
import { Button } from "@/components/ui/button"

<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>
<Button variant="link">Link</Button>
```

## Sizes

```tsx
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Search size={15} /></Button>
```

## Disabled

```tsx
import { Button } from "@/components/ui/button"

<Button disabled>Disabled</Button>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"default" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "link"` | `"default"` | Visual variant. destructive is red text and ring only, never a fill |
| `size` | `"default" \| "sm" \| "lg" \| "icon" \| "icon-sm" \| "icon-lg"` | `"default"` | Size (32 / 40 / 48px) |
| `disabled` | `boolean` | `false` | Disabled state |
| `...props` | `ButtonHTMLAttributes` |  | Native button attributes |
