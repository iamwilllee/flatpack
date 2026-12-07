# Alert

Category: Feedback

Inline alert with four semantic variants; a 3px color bar on the left marks the type and the primary color stays untouched.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/alert.json
```

## Usage

```tsx
import { Alert } from "@/components/ui/alert"

<Alert variant="info" title="Note">Content</Alert>
```

## Four variants

```tsx
import { Alert } from "@/components/ui/alert"

<Alert variant="info" title="Delivery">Estimated delivery on the 20th.</Alert>
<Alert variant="success" title="Added to cart">Your side table has been added.</Alert>
<Alert variant="warning" title="Low stock">Only 3 left.</Alert>
<Alert variant="error" title="Address missing" onClose={() => {}}>Please add a shipping address.</Alert>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Semantic variant |
| `title` | `ReactNode` |  | Title |
| `onClose` | `() => void` |  | Shows a close button when provided |
| `closeLabel` | `string` |  | Accessible name of the close button, for localization |
| `...props` | `HTMLAttributes<div>` |  | Other native attributes pass through (id, className, data-*) |
