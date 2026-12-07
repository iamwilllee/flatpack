# OtpField

Category: Data entry

One-time code entry: a row of single-character boxes. Typing moves forward, Backspace moves back and pasting a whole code fills every box.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/otp-field.json
```

## Usage

```tsx
import { OtpField } from "@/components/ui/otp-field"

<OtpField aria-label="Verification code" length={6} onValueComplete={(code) => verify(code)} />
```

## Six digits in two groups

```tsx
import { OtpField } from "@/components/ui/otp-field"

<OtpField
  aria-label="Verification code"
  length={6}
  groupSize={3}
  onValueComplete={(code) => verify(code)}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `length` | `number` | `6` | Number of boxes |
| `groupSize` | `number` |  | Boxes per group; a short dash is drawn between groups |
| `value / onValueChange` | `string / (value) => void` |  | Controlled mode. Without value, defaultValue is used |
| `onValueComplete` | `(value) => void` |  | Called once every box is filled |
| `validationType` | `"numeric" \| "alpha" \| "alphanumeric" \| "none"` | `"numeric"` | Allowed characters |
| `mask` | `boolean` |  | Hide typed characters |
| `size / invalid` | `"sm" \| "md" \| "lg" / boolean` |  | Box size, same heights as Input; error state |
