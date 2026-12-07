# Meter

Category: Data display

A value inside a known range, such as disk used or a score. Use Progress for a task that runs to completion; a meter does not.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/meter.json
```

## Usage

```tsx
import { Meter } from "@/components/ui/meter"

<Meter label="Storage used" value={68} showValue />
```

## Values and formats

```tsx
import { Meter } from "@/components/ui/meter"

<Meter label="Storage used" value={68} max={100} showValue format={{ style: 'unit', unit: 'gigabyte' }} />
<Meter label="Review score" value={0.9} min={0} max={1} showValue format={{ style: 'percent' }} size="lg" />
<Meter aria-label="Battery" value={20} size="sm" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` |  | Current value |
| `min / max` | `number` | `0 / 100` | Range |
| `label / showValue` | `ReactNode / boolean` |  | Label and the formatted value on the right. Pass aria-label when there is no visible label |
| `format` | `Intl.NumberFormatOptions` |  | Number format, e.g. { style: "percent" } |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Bar thickness |
