# StatusDot

Category: Data display

Status mark. Per the rules it is an 8px square in ink, red or green; idle is an empty outline. Color only tints the mark and text, never a fill.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/status-dot.json
```

## Usage

```tsx
import { StatusDot } from "@/components/ui/status-dot"

<StatusDot status="success">Online</StatusDot>
```

## Four states

```tsx
import { StatusDot } from "@/components/ui/status-dot"

<StatusDot>Running</StatusDot>
<StatusDot status="success">Delivered</StatusDot>
<StatusDot status="danger">Failed</StatusDot>
<StatusDot status="idle">Paused</StatusDot>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"default" \| "success" \| "danger" \| "idle"` | `"default"` | Status |
| `children` | `ReactNode` |  | Status text |
