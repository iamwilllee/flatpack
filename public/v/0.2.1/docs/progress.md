# Progress

Category: Feedback

Progress bar in three sizes, optionally showing a label and a percentage.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/progress.json
```

## Usage

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={64} label="Task progress" showValue />
```

## Three sizes

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={64} label="Task progress" showValue />
<Progress value={30} size="sm" />
<Progress value={90} size="lg" showValue />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` |  | Current value |
| `max` | `number` | `100` | Maximum value |
| `label` | `ReactNode` |  | Label |
| `showValue` | `boolean` |  | Show the percentage |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Size |
| `aria-label` | `string` |  | Names the bar when there is no visible label |
| `...props` | `HTMLAttributes<div>` |  | Other native attributes pass through |
