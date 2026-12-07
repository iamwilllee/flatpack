# Statistic

Category: Data display

Statistic value with a large number, prefix/suffix and trend marker, built for dashboard data.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/statistic.json
```

## Usage

```tsx
import { Statistic } from "@/components/ui/statistic"

<Statistic label="Orders" value="1,472" />
```

## Metric cards

```tsx
import { Statistic } from "@/components/ui/statistic"

<Statistic
  label="Orders"
  value="1,472"
  trend={{ value: 12.4 }}
  hint="vs last month"
/>
<Statistic label="Avg. order" value="899" prefix="¥" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Label |
| `value` | `ReactNode` |  | Primary value |
| `prefix / suffix` | `string` |  | Prefix / suffix |
| `trend` | `{ value: number; direction? }` |  | Trend |
| `hint` | `string` |  | Supporting note |
