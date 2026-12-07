# ScrollArea

Category: Layout

Custom scroll container: a thin square scrollbar that appears on hover or while scrolling and takes no content width.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/scroll-area.json
```

## Usage

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea style={{ height: 200 }}>{longList}</ScrollArea>
```

## Long list

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea style={{ height: 180 }}>
  {orders.map((o) => <div key={o}>{o}</div>)}
</ScrollArea>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `style` | `CSSProperties` |  | Give it a height |
| `horizontal` | `boolean` | `false` | Also show a horizontal scrollbar |
