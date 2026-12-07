# Divider

Category: Layout

Divider in horizontal, vertical and labeled forms.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/divider.json
```

## Usage

```tsx
import { Divider } from "@/components/ui/divider"

<Divider />
<Divider label="Or pick a room" />
<Divider orientation="vertical" />
```

## Three forms

```tsx
import { Divider } from "@/components/ui/divider"

<Divider />
<Divider label="Or pick a room" />
<div>
  <span>Living room</span><Divider orientation="vertical" /><span>Bedroom</span>
</div>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Centered text on a horizontal divider |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Orientation |
