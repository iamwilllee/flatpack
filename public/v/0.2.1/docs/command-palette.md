# CommandPalette

Category: Navigation

Search panel opened with ⌘K / Ctrl+K. Arrow keys move, Enter runs, Esc closes; supports groups and shortcut hints.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/command-palette.json
```

## Usage

```tsx
import { CommandPalette } from "@/components/ui/command-palette"

<CommandPalette commands={[{ id: 'new', label: 'New project', onSelect: create }]} />
```

## ⌘K search

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/kbd.json
```

```tsx
import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import { CommandPalette } from "@/components/ui/command-palette"
import { useState } from "react"

const [open, setOpen] = useState(false)

<Button variant="outline" onClick={() => setOpen(true)}>Search <KbdGroup keys={['⌘', 'K']} /></Button>
<CommandPalette
  open={open}
  onOpenChange={setOpen}
  commands={[
    { id: 'new', group: 'Actions', label: 'New project', shortcut: 'N', onSelect: create },
    { id: 'theme', group: 'Actions', label: 'Toggle theme', onSelect: toggleTheme },
    { id: 'docs', group: 'Go to', label: 'Docs', onSelect: () => go('docs') },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `commands` | `{ id; label; group?; icon?; shortcut?; keywords?; onSelect }[]` |  | Commands, grouped in order of appearance |
| `open / onOpenChange` | `boolean / (open) => void` |  | Controlled open state |
| `hotkey` | `boolean` | `true` | Bind ⌘K / Ctrl+K |
| `placeholder / emptyText` | `string` |  | Input placeholder / no-results text |
| `label / closeHint` | `string` |  | Dialog accessible name and the key hint, for localization |
| `filter` | `(command, query) => boolean` |  | Custom matching, replacing the default contains-match |
| `hotkeyKey / className` | `string` |  | The key that opens it with ⌘/Ctrl (default k), and a class |
