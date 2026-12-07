# Input / Label

Category: Data entry

Text input and label. The default is a 1px border that darkens on hover and turns ink on focus; variant="filled" is a light grey fill with no border, good for search. leading / trailing hold icons. size matches Button heights.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/input.json
```

## Usage

```tsx
import { Input, Label } from "@/components/ui/input"

<Label>Room name</Label>
<Input placeholder="e.g. Living room" />
```

## Basic form

```tsx
import { Label, Input } from "@/components/ui/input"

<Label>Room name</Label>
<Input placeholder="e.g. Living room" />

<Label>Dimensions (cm)</Label>
<Input defaultValue="65 × 65" />
```

## Search: filled with a leading icon

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/kbd.json
```

```tsx
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Kbd } from "@/components/ui/kbd"

<Input variant="filled" leading={<Search size={16} />} placeholder="找一个项目" />

<Input leading={<Search size={16} />} trailing={<Kbd>⌘K</Kbd>} placeholder="Search docs" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"outline" \| "filled"` | `"outline"` | Outlined, or a light grey fill with no border |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height 32 / 40 / 48, same as Button |
| `leading / trailing` | `ReactNode` |  | Icon or short text before / after |
| `...props` | `InputHTMLAttributes / LabelHTMLAttributes` |  | Native input / label attributes |
