# Toolbar

Category: General

Action bar above an editor or table. Quiet borderless buttons, hairline separators, arrow keys move between items.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/toolbar.json
```

## Usage

```tsx
import { Toolbar, ToolbarButton, ToolbarToggle, ToolbarSeparator } from "@/components/ui/toolbar"

<Toolbar>
  <ToolbarToggle aria-label="Bold"><Bold size={16} /></ToolbarToggle>
  <ToolbarSeparator />
  <ToolbarButton>Share</ToolbarButton>
</Toolbar>
```

## Editor toolbar

```tsx
import { Toolbar, ToolbarGroup, ToolbarToggle, ToolbarSeparator, ToolbarButton, ToolbarSpacer } from "@/components/ui/toolbar"
import { Bold, Italic, Underline, Link2 } from "lucide-react"

<Toolbar aria-label="Formatting">
  <ToolbarGroup>
    <ToolbarToggle aria-label="Bold" defaultPressed><Bold size={16} /></ToolbarToggle>
    <ToolbarToggle aria-label="Italic"><Italic size={16} /></ToolbarToggle>
    <ToolbarToggle aria-label="Underline"><Underline size={16} /></ToolbarToggle>
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarButton aria-label="Link"><Link2 size={16} /></ToolbarButton>
  <ToolbarSpacer />
  <ToolbarButton>Share</ToolbarButton>
</Toolbar>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `Toolbar` | `Toolbar.Root props` |  | Container; orientation defaults to horizontal |
| `ToolbarButton` | `Toolbar.Button props` |  | Plain button |
| `ToolbarToggle` | `{ pressed?; defaultPressed?; onPressedChange? }` |  | Button that stays pressed |
| `ToolbarGroup / ToolbarSeparator / ToolbarSpacer` | `—` |  | Group / hairline separator / push the rest to the end |
