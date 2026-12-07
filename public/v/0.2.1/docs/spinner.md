# Spinner

Category: Feedback

Loading: three small squares light up in turn, opacity only. It only exists while loading, so it is the one allowed loop; it stays still with reduced motion.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/spinner.json
```

## Usage

```tsx
import { Spinner } from "@/components/ui/spinner"

<Spinner />
```

## Sizes and in a button

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"

<Spinner />
<Spinner size="lg" />
<Button disabled><Spinner /> Saving</Button>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"md" \| "lg"` | `"md"` | 4px / 6px squares |
| `label` | `string` | `"Loading"` | Screen reader label |
