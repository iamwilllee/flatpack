# Image

Category: Data display

Image container with fixed-ratio cropping that falls back to a placeholder when loading fails.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/image.json
```

## Usage

```tsx
import { Image } from "@/components/ui/image"

<Image ratio="4:3" alt="Side table" src="/product.jpg" />
```

## Four ratios

```tsx
import { Image } from "@/components/ui/image"

<Image ratio="square" alt="Square" src="/a.jpg" />
<Image ratio="4:3" alt="Four by three" src="/b.jpg" />
<Image ratio="16:9" alt="Widescreen" src="/c.jpg" />
<Image ratio="3:4" alt="Portrait" src="/d.jpg" />
```

## Fallback

```tsx
import { Image } from "@/components/ui/image"

<Image ratio="4:3" alt="No image yet" />
{/* Shows the alt text placeholder when src is empty or fails to load */}
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `ratio` | `"square" \| "4:3" \| "16:9" \| "3:4"` | `"4:3"` | Aspect ratio |
| `fallback` | `ReactNode` |  | Custom fallback content |
| `...props` | `ImgHTMLAttributes` |  | Native img attributes (src / alt, etc.) |
