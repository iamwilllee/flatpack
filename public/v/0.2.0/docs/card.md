# Card

Category: Data display

Paperboard surface container built from Card, CardHeader, CardTitle, CardDescription, CardContent and CardFooter.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.0/r/card.json
```

## Usage

```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

## Product card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Minimal side table</CardTitle>
    <CardDescription>Aluminum / 65 × 65 cm</CardDescription>
  </CardHeader>
  <CardContent>
    <Image ratio="4:3" alt="Side table" src="/product.jpg" />
  </CardContent>
  <CardFooter>
    <strong>¥ 499</strong>
    <Button size="sm">Add to cart</Button>
  </CardFooter>
</Card>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| ` children` | `ReactNode` |  | Any child nodes |
| `className` | `string` |  | Extra style classes |
| `...props` | `HTMLAttributes<HTMLDivElement>` |  | Native div attributes (same for every subcomponent) |
