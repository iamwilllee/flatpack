# InputGroup

Category: Data entry

One frame around an input with icons, units, shortcuts and buttons inside. Focus and error states cover the whole row. For a single icon, Input’s leading / trailing props are shorter.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/input-group.json
```

## Usage

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton } from "@/components/ui/input-group"

<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput aria-label="Site" />
  <InputGroupButton>Copy</InputGroupButton>
</InputGroup>
```

## Icon and shortcut / prefix and button

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/kbd.json
```

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton } from "@/components/ui/input-group"
import { Search } from "lucide-react"
import { KbdGroup } from "@/components/ui/kbd"

<InputGroup>
  <InputGroupAddon aria-hidden="true"><Search size={16} /></InputGroupAddon>
  <InputGroupInput aria-label="Search" placeholder="Search products" />
  <InputGroupAddon><KbdGroup keys={['⌘', 'K']} /></InputGroupAddon>
</InputGroup>

<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput aria-label="Site" defaultValue="flatpack.dev" />
  <InputGroupButton>Copy</InputGroupButton>
</InputGroup>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | InputGroup: same heights as Button and Input |
| `variant` | `"outline" \| "filled"` | `"outline"` | InputGroup: outlined or light grey fill |
| `disabled` | `boolean` |  | InputGroup: dims the row. Also pass disabled to the input |
| `...props` | `InputHTMLAttributes` |  | InputGroupInput: native input attributes; works inside Field |
