# Collapse

Category: Data display

Collapsible panels: accordion by default, or enable multiple to keep several panels open at once.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/collapse.json
```

## Usage

```tsx
import { Collapse } from "@/components/ui/collapse"

<Collapse items={[{ key: 'a', title: 'Title', children: 'Content' }]} />
```

## FAQ

```tsx
import { Collapse } from "@/components/ui/collapse"

<Collapse
  defaultActive={['ship']}
  items={[
    { key: 'ship', title: 'Shipping and pickup', children: 'Free shipping over ¥199.' },
    { key: 'return', title: 'Returns and exchanges', children: 'Return or exchange within 365 days.' },
    { key: 'pay', title: 'Payment methods', children: 'We accept Alipay and WeChat Pay.' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `{ key; title; children }[]` |  | Array of panels |
| `defaultActive` | `string[]` |  | Keys expanded by default |
| `multiple` | `boolean` | `false` | Whether several panels can be open at once |
| `active / onActiveChange` | `string[] / (keys) => void` |  | Controlled mode: the open keys |
