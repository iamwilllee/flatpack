# DatePicker / DateRange

Category: Data entry

An input-style trigger with a popover calendar. For a range, the first click sets the start and the second the end; it closes when done.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/date-picker.json
```

## Usage

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

<DatePicker onValueChange={setDate} />
```

## Date and range

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

<DatePicker placeholder="Delivery date" min={new Date()} />
<DateRangePicker placeholder="Stay" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `value / defaultValue` | `Date \| null  ·  { from; to }` |  | Controlled / default value |
| `onValueChange` | `(value) => void` |  | Selection callback |
| `placeholder` | `string` |  | Text when empty |
| `min / max / locale / disabled` | `—` |  | Same as Calendar |
| `open / onOpenChange` | `boolean / (open) => void` |  | Control the popover |
| `name` | `string` |  | A hidden input carries the ISO date (from/to for a range) so it submits with a <form> |
| `id / aria-label / aria-labelledby / className / weekStartsOn` | `` |  | Trigger id, accessible name, class and week start |
