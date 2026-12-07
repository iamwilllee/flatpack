# Segmented

Category: Navigation

Segmented control for mutually exclusive choices; lighter than Tabs and ideal for switching views.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/segmented.json
```

## Usage

```tsx
import { Segmented } from "@/components/ui/segmented"

<Segmented options={[{ value: 'a', label: 'A' }]} defaultValue="a" />
```

## Time range

```tsx
import { Segmented } from "@/components/ui/segmented"

<Segmented
  defaultValue="week"
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
    { value: 'year', label: 'Year', disabled: true },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value; label; disabled? }[]` |  | Array of options |
| `value / defaultValue` | `string` |  | Controlled value / default value |
| `onValueChange` | `(value) => void` |  | Change callback |
