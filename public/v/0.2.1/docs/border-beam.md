# BorderBeam

Category: Layout

Optional decorative component: an ink line that travels along a container border. The design rules have no looping animation, so no page on this site uses it; add it only when one panel truly needs attention.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/border-beam.json
```

## Usage

```tsx
import { BorderBeam } from "@/components/ui/border-beam"

<BorderBeam>
  <Card>Workspace overview</Card>
</BorderBeam>
```

## Basic

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/card.json
```

```tsx
import { BorderBeam } from "@/components/ui/border-beam"
import { Card } from "@/components/ui/card"

<BorderBeam>
  <Card style={{ padding: 20 }}>
    Deliveries, invoices and returns in one panel.
  </Card>
</BorderBeam>
```

## Speed & width

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/card.json
```

```tsx
import { BorderBeam } from "@/components/ui/border-beam"
import { Card } from "@/components/ui/card"

<BorderBeam duration={3} lineWidth={2} size={140}>
  <Card style={{ padding: 20 }}>Faster, thicker beam</Card>
</BorderBeam>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` |  | The decorated content |
| `color` | `string \| { color: string; percent: number }[]` |  | A color, or gradient stops (0–100) |
| `count` | `number` | `1` | Number of beams, spread evenly |
| `items` | `BorderBeamItem[]` |  | Per-beam config; length overrides count |
| `duration` | `number` | `6` | Seconds per lap |
| `lineWidth` | `number \| string` | `1` | Beam stroke width |
| `size` | `number \| string` | `100` | Visible segment length (px) |
| `outset` | `number \| string` | `0` | Expansion outside the container edge |
| `radius` | `number \| string` |  | Path radius; inherits the container by default |
