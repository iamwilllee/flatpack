# ChipGroup

Category: General

A row of separate filter chips with gaps between them (Segmented is one joined bar). Unselected chips have a light line that turns ink on hover; the selected one is an ink block. A count can follow the label. Single choice by default; multiple allows several.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/chip-group.json
```

## Usage

```tsx
import { ChipGroup } from "@/components/ui/chip-group"

<ChipGroup defaultValue="all" options={[
  { value: 'all', label: '全部作品', count: 11 },
  { value: 'dev', label: '开发与发布' },
]} />
```

## Category filter with a count

```tsx
import { ChipGroup } from "@/components/ui/chip-group"

<ChipGroup
  defaultValue="all"
  options={[
    { value: 'all', label: '全部作品', count: 11 },
    { value: 'dev', label: '开发与发布' },
    { value: 'tools', label: '效率工具' },
    { value: 'research', label: '研究与创作' },
    { value: 'family', label: '亲子与家庭' },
  ]}
/>
```

## Multiple

```tsx
import { ChipGroup } from "@/components/ui/chip-group"

<ChipGroup multiple size="sm" defaultValue={['oak']} options={[
  { value: 'oak', label: 'Oak' },
  { value: 'pine', label: 'Pine' },
  { value: 'walnut', label: 'Walnut' },
]} />
```

## Together: filter, search and a link button

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/input.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { ChipGroup } from "@/components/ui/chip-group"
import { Input } from "@/components/ui/input"
import { Search, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

<ChipGroup defaultValue="all" options={categories} />
<Input variant="filled" leading={<Search size={16} />} placeholder="找一个项目" />
<Button variant="outline">GitHub <ArrowUpRight size={16} /></Button>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value; label; count?; disabled? }[]` |  | Chips |
| `value / defaultValue` | `string \| string[]` |  | Selected value; an array when multiple |
| `multiple` | `boolean` | `false` | Allow several |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height 32 / 40 / 48 |
| `onValueChange` | `(value) => void` |  | Change callback |
