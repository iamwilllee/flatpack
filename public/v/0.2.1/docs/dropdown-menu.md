# DropdownMenu

Category: Navigation

Dropdown menu that closes on an outside click; composed of Trigger / Content / Item / Separator.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/dropdown-menu.json
```

## Usage

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Categories

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger>Category</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Living room</DropdownMenuItem>
    <DropdownMenuItem>Bedroom</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Office and study</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSelect` | `() => void` |  | DropdownMenuItem: select callback |
| `open / onOpenChange` | `boolean / (open) => void` |  | DropdownMenu: controlled mode |
| `render / hideChevron` | `ReactElement / boolean` |  | DropdownMenuTrigger: use your own trigger, or hide the chevron |
| `destructive / disabled / onClick` | `boolean` |  | DropdownMenuItem: red text, disabled, click |
