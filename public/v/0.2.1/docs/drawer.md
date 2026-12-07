# Drawer

Category: Feedback

A panel that slides in from a screen edge and closes with a swipe. Bottom by default, or any of the four edges. A bottom drawer can rest at preset heights with snapPoints. Use Sheet when you only need a plain side panel with no gestures.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/drawer.json
```

## Usage

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerFooter, DrawerClose } from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent title="Title" description="Optional">
    Content
    <DrawerFooter><DrawerClose>Close</DrawerClose></DrawerFooter>
  </DrawerContent>
</Drawer>
```

## Bottom drawer

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerFooter, DrawerClose } from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

<Drawer>
  <DrawerTrigger>Open drawer</DrawerTrigger>
  <DrawerContent title="Add to cart" description="Swipe down to close.">
    Oak side table, 45 × 45 cm.
    <DrawerFooter>
      <DrawerClose>Keep browsing</DrawerClose>
      <DrawerClose render={<Button />}>Add to cart</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
```

## From the right

```tsx
import { Drawer, DrawerTrigger, DrawerContent } from "@/components/ui/drawer"

<Drawer side="right">
  <DrawerTrigger>Open from the right</DrawerTrigger>
  <DrawerContent title="Filters">
    {/* Fields */}
  </DrawerContent>
</Drawer>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `side` | `"bottom" \| "top" \| "left" \| "right"` | `"bottom"` | Drawer: the edge it slides in from, and the swipe direction that closes it |
| `open / onOpenChange` | `boolean / (open, details) => void` |  | Controlled mode. Without open, defaultOpen is used |
| `snapPoints` | `(number \| string)[]` |  | Drawer: heights a bottom drawer can rest at. 0 to 1 is a fraction of the viewport, above 1 is pixels, or write "148px" / "30rem" |
| `snapPoint / onSnapPointChange` | `number \| string / (point) => void` |  | Controlled current snap point |
| `title / description` | `string / ReactNode` |  | DrawerContent: title (required, read by screen readers) and description |
| `showHandle` | `boolean` | `true` | DrawerContent: grab bar on a bottom drawer |
| `showCloseButton / closeLabel` | `boolean / string` |  | DrawerContent: corner × and its accessible name, off by default |
| `render` | `ReactElement` |  | DrawerTrigger / DrawerClose: use your own element |
