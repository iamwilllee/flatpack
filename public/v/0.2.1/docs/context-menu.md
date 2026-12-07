# ContextMenu

Category: Navigation

Right-click menu (long-press on touch). Shares its item list with Menubar: icons, shortcuts, separators, red text for danger.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/context-menu.json
```

## Usage

```tsx
import { ContextMenu } from "@/components/ui/context-menu"

<ContextMenu entries={[{ label: 'Rename' }, { type: 'separator' }, { label: 'Delete', danger: true }]}>
  Right-click here
</ContextMenu>
```

## File actions

```tsx
import { ContextMenu } from "@/components/ui/context-menu"

<ContextMenu
  entries={[
    { label: 'Open', shortcut: '↵' },
    { label: 'Rename', shortcut: 'F2' },
    { label: 'Duplicate', shortcut: '⌘D' },
    { type: 'separator' },
    { label: 'Delete', shortcut: '⌫', danger: true },
  ]}
>
  Right-click this area
</ContextMenu>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `entries` | `MenuEntry[]` |  | { label; shortcut?; icon?; danger?; disabled?; onSelect? } or { type: "separator" } |
| `children` | `ReactNode` |  | The right-clickable area |
| `open / defaultOpen / onOpenChange` | `boolean / (open) => void` |  | Controlled or uncontrolled open state |
| `className` | `string` |  | Class of the trigger area |
