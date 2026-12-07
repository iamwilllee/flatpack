# Masonry

Category: Layout

Waterfall layout: each item drops into the shortest column, with responsive columns and gutters.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/masonry.json
```

## Usage

```tsx
import { Masonry } from "@/components/ui/masonry"

<Masonry
  columns={3}
  gutter={12}
  items={items}
  itemRender={({ data }) => <Card>{data}</Card>}
/>
```

## Basic

```tsx
import { Masonry } from "@/components/ui/masonry"

<Masonry
  columns={3}
  gutter={12}
  items={[
    { key: 1, height: 120 },
    { key: 2, height: 80 },
    { key: 3, height: 160 },
  ]}
  itemRender={({ height }) => <div style={{ height }} />}
/>
```

## Responsive

```tsx
import { Masonry } from "@/components/ui/masonry"

<Masonry
  columns={{ xs: 1, sm: 2, md: 3 }}
  gutter={{ xs: 8, md: 16 }}
  items={items}
  itemRender={renderCard}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `MasonryItem[]` |  | Items (key / data / height / column / children) |
| `columns` | `number \| { xs, sm, md, lg, xl, xxl }` | `3` | Column count, optionally per breakpoint |
| `gutter` | `number \| Responsive \| [horizontal, vertical]` | `0` | Gap between items |
| `itemRender` | `(item, index) => ReactNode` |  | Custom item renderer |
| `onLayoutChange` | `(layout: { key, column }[]) => void` |  | Called with each item’s column after layout |
| `fresh` | `boolean` | `false` | Keep re-measuring item heights |
