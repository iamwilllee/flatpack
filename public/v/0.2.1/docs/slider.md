# Slider

Category: Data entry

Range input. A 2px track, ink fill and a square thumb. Pass an array for a two-thumb range.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/slider.json
```

## Usage

```tsx
import { Slider } from "@/components/ui/slider"

<Slider defaultValue={40} label="Volume" showValue />
```

## Single and range

```tsx
import { Slider } from "@/components/ui/slider"

<Slider defaultValue={40} label="Seat height" showValue format={(v) => v + ' cm'} />
<Slider defaultValue={[200, 800]} min={0} max={1000} step={50} label="Price" showValue format={(v) => '¥' + v} />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `value / defaultValue` | `number \| number[]` |  | Single value or range |
| `min / max / step` | `number` | `0 / 100 / 1` | Range and step |
| `label` | `ReactNode` |  | Label above the track |
| `showValue` | `boolean` | `false` | Show the current value |
| `format` | `(v: number) => string` |  | Format the shown value |
| `onValueChange` | `(value) => void` |  | Change callback |
