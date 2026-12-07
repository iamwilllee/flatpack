# NumberInput

Category: Data entry

Numeric input for quantities and prices, with − / + steppers. Arrow keys and the wheel step too; digits use the mono face.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/number-input.json
```

## Usage

```tsx
import { NumberInput } from "@/components/ui/number-input"

<NumberInput defaultValue={1} min={1} max={10} />
```

## Quantity

```tsx
import { NumberInput } from "@/components/ui/number-input"

<NumberInput defaultValue={2} min={1} max={10} aria-label="Quantity" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `value / defaultValue` | `number` |  | Controlled / default value |
| `min / max / step` | `number` |  | Range and step |
| `onValueChange` | `(value: number \| null) => void` |  | Change callback |
| `disabled` | `boolean` | `false` | Disabled |
| `...props` | `Base UI NumberField.Root props` |  | name, required, format, locale, readOnly and more pass through |
| `decrementLabel / incrementLabel` | `string` |  | Accessible names of the step buttons, for localization |
