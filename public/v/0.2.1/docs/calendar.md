# Calendar

Category: Data entry

Month grid for a single date or a range. Selected days are ink blocks, the span between is a light surface, today has a hairline. Arrow keys move by day / week, PageUp / PageDown by month. No third-party library.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/calendar.json
```

## Usage

```tsx
import { Calendar } from "@/components/ui/calendar"

<Calendar value={date} onValueChange={setDate} />
```

## Single date

```tsx
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"

const [date, setDate] = useState<Date | null>(new Date())

<Calendar value={date} onValueChange={setDate} />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `"single" \| "range"` | `"single"` | Single date or range |
| `value` | `Date \| null \| { from; to }` |  | Selected value |
| `onValueChange` | `(value) => void` |  | Selection callback |
| `min / max` | `Date` |  | Selectable range |
| `weekStartsOn` | `0 \| 1` | `1` | Week starts on Sunday or Monday |
| `locale` | `string` |  | Locale for month and weekday names |
| `month / onMonthChange` | `Date / (month) => void` |  | Controlled visible month |
| `previousMonthLabel / nextMonthLabel` | `string` |  | Accessible names of the month buttons, for localization |
