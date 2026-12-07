# Form

Category: Data entry

A form with validation. On submit it checks every Field, focuses the first error and, when all pass, calls onFormSubmit with values keyed by control name. Server errors go in through errors and clear when the user edits that field.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/form.json
```

## Usage

```tsx
import { Form } from "@/components/ui/form"
import { Field, FieldControl } from "@/components/ui/field"

<Form onFormSubmit={(values) => save(values)}>
  <Field label="Email" name="email" required>
    <FieldControl render={<Input type="email" required />} />
  </Field>
  <Button type="submit">Save</Button>
</Form>
```

## Built-in checks and a server error

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/field.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/input.json https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Form } from "@/components/ui/form"
import { Field, FieldControl } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

<Form errors={errors} onFormSubmit={(v) => submit(v)}>
  <Field label="Email" name="email" required>
    <FieldControl render={<Input type="email" required />} />
  </Field>
  <Field
    label="Password"
    name="password"
    validate={(v) => (String(v ?? '').length < 8 ? 'Use at least 8 characters.' : null)}
  >
    <FieldControl render={<Input type="password" required />} />
  </Field>
  <Button type="submit">Create account</Button>
</Form>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `onFormSubmit` | `(values, details) => void` |  | Called once every check passes; values are keyed by control name |
| `errors` | `Record<string, string \| string[]>` |  | External (e.g. server) errors by control name |
| `validationMode` | `"onSubmit" \| "onBlur" \| "onChange"` | `"onSubmit"` | When to validate. A single Field can override |
| `Field validate` | `(value, formValues) => string \| string[] \| null` |  | Field: custom check; return the message, or null when valid |
