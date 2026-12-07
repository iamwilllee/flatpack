# ToggleGroup / ButtonGroup

Category: General

Joined toggle buttons; the pressed one turns into an ink block. multiple allows several (bold + italic). ButtonGroup joins plain buttons so they share one border.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/toggle-group.json
```

## Usage

```tsx
import { ToggleGroup, ButtonGroup } from "@/components/ui/toggle-group"

<ToggleGroup defaultValue={['grid']} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} />
```

## Single, multiple, button group

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { ToggleGroup, ButtonGroup } from "@/components/ui/toggle-group"
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react"
import { Button } from "@/components/ui/button"

<ToggleGroup
  defaultValue={['left']}
  options={[
    { value: 'left', label: <AlignLeft size={16} />, 'aria-label': 'Left' },
    { value: 'center', label: <AlignCenter size={16} />, 'aria-label': 'Center' },
    { value: 'right', label: <AlignRight size={16} />, 'aria-label': 'Right' },
  ]}
/>
<ToggleGroup multiple defaultValue={['b']} options={[{ value: 'b', label: 'B' }, { value: 'i', label: 'I' }, { value: 'u', label: 'U' }]} />
<ButtonGroup>
  <Button variant="outline">Day</Button>
  <Button variant="outline">Week</Button>
  <Button variant="outline">Month</Button>
</ButtonGroup>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value; label; aria-label?; disabled? }[]` |  | Buttons |
| `value / defaultValue` | `string[]` |  | Pressed values |
| `multiple` | `boolean` | `false` | Allow several pressed |
| `size` | `"sm" \| "md"` | `"md"` | Height 32 / 40 |
| `onValueChange` | `(value: string[]) => void` |  | Change callback |
