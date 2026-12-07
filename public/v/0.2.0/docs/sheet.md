# Sheet

Category: Feedback

Right-side drawer rendered in a portal. Suits carts, filter panels and other side content.

## Install

First time only: install the theme, which holds the styles of every component.

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.0/r/flatpack-theme.json
```

Then import it in your entry stylesheet (such as src/index.css). It already includes @import "tailwindcss", so use it in place of your own Tailwind import:

```css
@import "./styles/flatpack.css";
```

Add the component (its dependencies come with it).

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.0/r/sheet.json
```

## Usage

```tsx
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent title="Title">Content</SheetContent>
</Sheet>
```

## Cart

```tsx
<Sheet>
  <SheetTrigger>Cart (2)</SheetTrigger>
  <SheetContent title="Cart">
    {/* Line items */}
    <Button style={{ width: '100%' }}>Checkout</Button>
  </SheetContent>
</Sheet>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | Whether it is open by default |
| `title` | `string` |  | SheetContent: drawer title |
