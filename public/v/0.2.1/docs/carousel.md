# Carousel

Category: Data display

Horizontal slides with scroll snapping; swipe, arrow keys or buttons move it. No autoplay; progress is a row of short lines.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/carousel.json
```

## Usage

```tsx
import { Carousel } from "@/components/ui/carousel"

<Carousel slides={photos.map((p) => <Image src={p} ratio="16:9" alt="" />)} />
```

## Product photos

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/image.json
```

```tsx
import { Carousel } from "@/components/ui/carousel"
import { Image } from "@/components/ui/image"

<Carousel
  aria-label="Armchair photos"
  slides={[PHOTOS.armchair, PHOTOS.loungeChair, PHOTOS.chair].map((src) => (
    <Image key={src} src={src} ratio="4:3" alt="Armchair" />
  ))}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `slides` | `ReactNode[]` |  | One node per slide |
| `aria-label` | `string` | `"Carousel"` | Region label |
| `index / defaultIndex / onIndexChange` | `number / (index) => void` |  | Controlled or uncontrolled current slide (0-based) |
| `previousLabel / nextLabel / slideLabel` | `string / (i, n) => string` |  | Accessible names of the buttons and each slide, for localization |
