# MultiSelect

Category: Data entry

Multi-value tag input (Tokenizer). Choices become small ink chips; typing filters; Backspace removes the last chip.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/multi-select.json
```

## Usage

```tsx
import { MultiSelect } from "@/components/ui/multi-select"

<MultiSelect options={rooms} defaultValue={['living']} />
```

## Room tags

```tsx
import { MultiSelect } from "@/components/ui/multi-select"

<MultiSelect
  placeholder="Add rooms"
  defaultValue={['living', 'study']}
  options={[
    { value: 'living', label: 'Living room' },
    { value: 'bedroom', label: 'Bedroom' },
    { value: 'kitchen', label: 'Kitchen' },
    { value: 'study', label: 'Study' },
    { value: 'bath', label: 'Bathroom' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value: string; label: string }[]` |  | Options |
| `value / defaultValue` | `string[]` |  | Controlled / default value |
| `onValueChange` | `(value: string[]) => void` |  | Change callback |
| `placeholder / emptyText` | `string` |  | Placeholder / no-match text |
