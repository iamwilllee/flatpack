# Lightbox

Category: Data display

Full-screen image viewer: title and count on top, a thumbnail strip below, ← / → to switch, Esc to close. LightboxGallery is a ready-made thumbnail grid.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/lightbox.json
```

## Usage

```tsx
import { LightboxGallery } from "@/components/ui/lightbox"

<LightboxGallery images={[{ src: '/a.jpg', alt: 'Sofa' }]} />
```

## Gallery

```tsx
import { LightboxGallery } from "@/components/ui/lightbox"

<LightboxGallery
  columns={3}
  images={[
    { src: PHOTOS.livingRoom, alt: 'Living room' },
    { src: PHOTOS.bedroom, alt: 'Bedroom' },
    { src: PHOTOS.office, alt: 'Office' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `images` | `{ src; alt; thumb? }[]` |  | Images |
| `open / index` | `boolean / number` |  | Lightbox: open state / current index |
| `onOpenChange / onIndexChange` | `(v) => void` |  | Lightbox: callbacks |
| `columns` | `number` | `3` | LightboxGallery: columns |
| `label / closeLabel / previousLabel / nextLabel` | `string` |  | Accessible names, for localization. label is the dialog's role description; its name is the current image's alt |
| `openLabel` | `(alt) => string` |  | LightboxGallery: accessible name of each thumbnail button |
