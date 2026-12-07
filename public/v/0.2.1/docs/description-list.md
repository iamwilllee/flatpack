# DescriptionList

Category: Data display

Key / value list (Metadata List in Astryx): grey term on the left, value on the right, hairlines between rows. stacked puts the term above.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/description-list.json
```

## Usage

```tsx
import { DescriptionList } from "@/components/ui/description-list"

<DescriptionList items={[{ term: 'Order', value: '#1042' }]} />
```

## Order details

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/status-dot.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/timestamp.json
```

```tsx
import { DescriptionList } from "@/components/ui/description-list"
import { StatusDot } from "@/components/ui/status-dot"
import { Timestamp } from "@/components/ui/timestamp"

<DescriptionList
  items={[
    { term: 'Order', value: <span className="fp-num">#1042</span> },
    { term: 'Status', value: <StatusDot status="success">Delivered</StatusDot> },
    { term: 'Placed', value: <Timestamp date={placedAt} format="datetime" /> },
    { term: 'Address', value: '88 Century Ave, Shanghai' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `{ term: ReactNode; value: ReactNode }[]` |  | Pairs |
| `layout` | `"inline" \| "stacked"` | `"inline"` | Side by side or stacked |
