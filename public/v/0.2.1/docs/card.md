# Card

Category: Data display

Paperboard surface container built from Card, CardHeader, CardTitle, CardDescription, CardContent and CardFooter.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/card.json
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

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/image.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Image } from "@/components/ui/image"
import { Button } from "@/components/ui/button"

<Card>
  <CardHeader>
    <CardTitle>Walnut dining chair</CardTitle>
    <CardDescription>Walnut / natural linen</CardDescription>
  </CardHeader>
  <CardContent>
    <Image ratio="4:3" alt="Walnut dining chair" src="https://iamwilllee.github.io/flatpack/v/0.2.1/examples/chair.webp" />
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
