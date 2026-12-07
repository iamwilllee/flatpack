# Menubar

Category: Navigation

Desktop-style menu bar: File, Edit, View… Once one is open, hovering moves to its neighbours. The open item is an ink block.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/menubar.json
```

## Usage

```tsx
import { Menubar } from "@/components/ui/menubar"

<Menubar menus={[{ label: 'File', entries: [{ label: 'New' }] }]} />
```

## Editor menus

```tsx
import { Menubar } from "@/components/ui/menubar"

<Menubar
  menus={[
    { label: 'File', entries: [{ label: 'New', shortcut: '⌘N' }, { label: 'Open…', shortcut: '⌘O' }, { type: 'separator' }, { label: 'Export' }] },
    { label: 'Edit', entries: [{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }] },
    { label: 'View', entries: [{ label: 'Zoom in', shortcut: '⌘+' }, { label: 'Zoom out', shortcut: '⌘−' }] },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `menus` | `{ label: string; entries: MenuEntry[] }[]` |  | Menus; entries as in ContextMenu |
| `aria-label / className / orientation / loop` | `` |  | Passed to the Base UI Menubar |
