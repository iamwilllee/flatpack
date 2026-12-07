# RadioGroup

Category: Data entry

Radio group with mutually exclusive options inside the group; individual options can be disabled.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/radio.json
```

## Usage

```tsx
import { RadioGroup } from "@/components/ui/radio"

<RadioGroup
  options={[{ value: 'a', label: 'A' }]}
  defaultValue="a"
/>
```

## Delivery options

```tsx
import { RadioGroup } from "@/components/ui/radio"

<RadioGroup
  defaultValue="standard"
  options={[
    { value: 'standard', label: 'Standard delivery (3-5 days)' },
    { value: 'express', label: 'Express delivery (next day)' },
    { value: 'pickup', label: 'Store pickup', disabled: true },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value; label; disabled? }[]` |  | Array of options |
| `value / defaultValue` | `string` |  | Controlled value / default value |
| `onValueChange` | `(value: string) => void` |  | Change callback |
| `name` | `string` |  | Native radio group name |
