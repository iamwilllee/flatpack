# Field / Fieldset

Category: Data entry

Wraps one control with its label, help text and error, wiring up aria for you. Fieldset titles a group of fields; space groups them, with no box.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/field.json
```

## Usage

```tsx
import { Field, Fieldset, FieldControl } from "@/components/ui/field"

<Field label="Email" description="We only use it for receipts.">
  <FieldControl render={<Input />} />
</Field>
```

## Help and error

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/input.json
```

```tsx
import { Fieldset, Field, FieldControl } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Fieldset legend="Shipping">
  <Field label="Name" required description="As on your ID.">
    <FieldControl render={<Input />} />
  </Field>
  <Field label="Postcode" error="Enter a 6-digit postcode.">
    <FieldControl render={<Input defaultValue="1000" />} />
  </Field>
</Fieldset>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` |  | Label |
| `description` | `ReactNode` |  | Help text (hidden while there is an error) |
| `error` | `ReactNode` |  | Error text in red; also marks the field invalid |
| `required` | `boolean` | `false` | Adds a red asterisk after the label |
| `disabled / name` | `boolean / string` |  | Passed to Base UI Field.Root |
| `FieldControl` | `Field.Control` |  | Wrap a native control via render so the label and description connect |
