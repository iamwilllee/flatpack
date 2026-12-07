# Empty

Category: Data display

Empty state with a built-in line illustration and customizable title, description and action button.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/empty.json
```

## Usage

```tsx
import { Empty } from "@/components/ui/empty"

<Empty title="Nothing here yet" description="Try a different filter" />
```

## No results

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Empty } from "@/components/ui/empty"
import { Button } from "@/components/ui/button"

<Empty
  title="No matching results"
  description="Try another category, or adjust your size filters."
  action={<Button size="sm">Clear filters</Button>}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `"这里还空着"` | Title |
| `description` | `string` |  | Description text |
| `action` | `ReactNode` |  | Action area, usually a button |
| `icon` | `ReactNode` |  | Custom illustration |
