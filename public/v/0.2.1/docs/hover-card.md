# HoverCard

Category: Data display

A preview card that appears when hovering a link. Touch users may never see it, so keep essential content out of it.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/hover-card.json
```

## Usage

```tsx
import { HoverCard } from "@/components/ui/hover-card"

<HoverCard trigger="@alex" href="#">Profile preview</HoverCard>
```

## Profile preview

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/avatar.json
```

```tsx
import { HoverCard } from "@/components/ui/hover-card"
import { Avatar } from "@/components/ui/avatar"

<p>Assembled by <HoverCard trigger="Alex Wang" href="#">
  <Avatar name="Alex Wang" />
  <strong>Alex Wang</strong>
  <p>Product designer. 42 reviews.</p>
</HoverCard>.</p>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `ReactNode` |  | Trigger text, rendered as an underlined link |
| `href` | `string` |  | Link target |
| `side` | `"top" \| "bottom"` | `"bottom"` | Placement |
| `delay` | `number` | `300` | Hover delay in ms |
