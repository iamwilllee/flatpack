# Kbd

Category: Data display

Keyboard key label: mono face in a 1px hairline box, one box per key.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/kbd.json
```

## Usage

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

<KbdGroup keys={['⌘', 'K']} />
```

## Shortcuts

```tsx
import { KbdGroup, Kbd } from "@/components/ui/kbd"

<KbdGroup keys={['⌘', 'K']} /> Search
<KbdGroup keys={['Shift', 'Enter']} /> New line
<Kbd>Esc</Kbd> Close
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `Kbd` | `HTMLAttributes<HTMLElement>` |  | One key |
| `KbdGroup keys` | `string[]` |  | A key combination |
