# Textarea

Category: Data entry

Multi-line input. Same 1px border as Input, ink on focus, resizes vertically.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/textarea.json
```

## Usage

```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Delivery notes" />
```

## Basic

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/input.json
```

```tsx
import { Label } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

<Label>Delivery notes</Label>
<Textarea placeholder="Leave it at the front desk" rows={4} />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `...props` | `TextareaHTMLAttributes` |  | Native textarea attributes |
