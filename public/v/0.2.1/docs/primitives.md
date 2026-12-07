# Primitives

Category: General

Two small parts: Separator, a plain 1px horizontal rule, and Kicker, the grey line of text above a heading. For a rule with a label, or a vertical one, use Divider.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/primitives.json
```

## Usage

```tsx
import { Separator, Kicker } from "@/components/ui/primitives"

<Kicker>Autumn collection</Kicker>
<h2>Quiet rooms, fewer things</h2>
<Separator />
```

## Section heading

```tsx
import { Kicker, Separator } from "@/components/ui/primitives"

<div>
  <Kicker>Autumn collection</Kicker>
  <h2>Quiet rooms, fewer things</h2>
</div>
<Separator />
<p>Twelve pieces, each sized for a small flat.</p>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `Separator` | `HTMLAttributes<HTMLHRElement>` |  | Renders an <hr>: a 1px rule in --fp-line. HTML attributes are forwarded |
| `Kicker` | `HTMLAttributes<HTMLDivElement>` |  | Renders a <div> in 14px, weight 500, --fp-muted grey. HTML attributes are forwarded |
