# Pagination

Category: Navigation

Pagination that computes page numbers and inserts ellipses; supports controlled and uncontrolled use.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/pagination.json
```

## Usage

```tsx
import { Pagination } from "@/components/ui/pagination"

<Pagination total={96} pageSize={10} />
```

## With ellipsis

```tsx
import { Pagination } from "@/components/ui/pagination"

<Pagination
  total={96}
  pageSize={10}
  defaultValue={4}
  onValueChange={(page) => console.log(page)}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `total` | `number` |  | Total number of items |
| `pageSize` | `number` | `10` | Items per page |
| `value / defaultValue` | `number` |  | Controlled page / default page |
| `siblingCount` | `number` | `1` | Page numbers shown on each side of the current page |
| `onValueChange` | `(page: number) => void` |  | Page change callback |
| `label / previousLabel / nextLabel` | `string` |  | Accessible names of the nav and its buttons, for localization |
| `...props` | `HTMLAttributes<nav>` |  | Other native attributes pass through |
