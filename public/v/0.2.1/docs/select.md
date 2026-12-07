# Select

Category: Data entry

Select menu with a custom listbox that closes on an outside click or ESC; supports controlled and uncontrolled use.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/select.json
```

## Usage

```tsx
import { Select } from "@/components/ui/select"

<Select
  options={[{ value: 'a', label: 'A' }]}
  defaultValue="a"
/>
```

## Room picker

```tsx
import { Select } from "@/components/ui/select"

<Select
  options={[
    { value: 'living', label: 'Living room' },
    { value: 'bedroom', label: 'Bedroom' },
    { value: 'kitchen', label: 'Kitchen' },
  ]}
  defaultValue="living"
  onValueChange={(value) => console.log(value)}
/>
```

## Placeholder

```tsx
import { Select } from "@/components/ui/select"

<Select
  options={[{ value: 'a', label: 'A' }]}
  placeholder="Select a room"
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value: string; label: string }[]` |  | Array of options |
| `value / defaultValue` | `string` |  | Controlled value / default value |
| `onValueChange` | `(value: string) => void` |  | Select callback |
| `placeholder` | `string` | `"请选择"` | Placeholder shown when nothing is selected |
| `disabled` | `boolean` | `false` | Disabled |
| `name / required / id` | `string \| boolean` |  | Submit with a form, mark required, set the trigger id |
| `aria-label / aria-labelledby` | `string` |  | Accessible name of the trigger |
| `open / onOpenChange` | `boolean / (open) => void` |  | Control the open state |
| `SelectRoot, SelectTrigger, SelectContent, SelectItem, SelectValue` | `compound` |  | The full Base UI compound form, for what options cannot express |
