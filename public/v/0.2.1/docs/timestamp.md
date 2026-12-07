# Timestamp

Category: Data display

Relative time ("3 minutes ago") or a localized date. Renders a <time> element with the full date on hover.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/timestamp.json
```

## Usage

```tsx
import { Timestamp } from "@/components/ui/timestamp"

<Timestamp date={comment.createdAt} />
```

## Three formats

```tsx
import { Timestamp } from "@/components/ui/timestamp"

<Timestamp date={Date.now() - 3 * 60 * 1000} />
<Timestamp date={Date.now() - 2 * 86400 * 1000} locale="zh-CN" />
<Timestamp date="2026-11-20T09:30:00" format="datetime" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `date` | `Date \| string \| number` |  | The time |
| `format` | `"relative" \| "date" \| "datetime"` | `"relative"` | Display format |
| `locale` | `string` |  | Locale; defaults to the browser |
| `refreshMs` | `number` |  | Refresh interval for relative text; off by default |
