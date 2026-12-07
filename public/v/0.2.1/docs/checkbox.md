# Checkbox

Category: Data entry

Checkbox with checked, unchecked and indeterminate states, plus a disabled state.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/checkbox.json
```

## Usage

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<Checkbox label="Sofa" />
```

## States

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<Checkbox defaultChecked label="Sofa" />
<Checkbox label="Coffee table" />
<Checkbox indeterminate label="Rug" />
<Checkbox disabled defaultChecked label="Discontinued" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked / defaultChecked` | `boolean` |  | Controlled value / default value |
| `indeterminate` | `boolean` | `false` | Indeterminate state |
| `label` | `ReactNode` |  | Adjacent label text |
| `onCheckedChange` | `(checked: boolean) => void` |  | Change callback |
| `id / name / value / required` | `string \| boolean` |  | Passed to the form control, so it submits with a <form> |
| `...props` | `Base UI Checkbox.Root props` |  | Other Base UI root props pass through (inputRef, readOnly, aria-*…) |
