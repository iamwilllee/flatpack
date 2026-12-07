# VisuallyHidden

Category: Utility

Text hidden on screen but still read by screen readers. Use it to label icon-only buttons.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/visually-hidden.json
```

## Usage

```tsx
import { VisuallyHidden } from "@/components/ui/visually-hidden"

<Button size="icon"><Heart size={16} /><VisuallyHidden>Save</VisuallyHidden></Button>
```

## Icon button

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { VisuallyHidden } from "@/components/ui/visually-hidden"

<Button size="icon" variant="outline">
  <Heart size={16} />
  <VisuallyHidden>Add to favourites</VisuallyHidden>
</Button>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `...props` | `HTMLAttributes<HTMLSpanElement>` |  | Native span attributes |
