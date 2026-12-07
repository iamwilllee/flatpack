# Diff

Category: AI

What the assistant changed. Pass a unified diff: removed lines are struck out and added lines are green, each with a +/- marker so colour is not the only signal. For a changed cell in a table, DiffValue shows the old value struck out and the new one after it.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/diff.json
```

## Usage

```tsx
import { Diff, DiffValue } from "@/components/ui/diff"

<Diff file="rules/armchair.json" patch={patch} />
<DiffValue from="10" to="6" />
```

## A code change and a changed cell

```tsx
import { Diff, DiffValue } from "@/components/ui/diff"

<Diff
  file="rules/armchair.json"
  patch={[
    '@@ -1,3 +1,3 @@',
    ' {',
    '-  "reorderPoint": 10,',
    '+  "reorderPoint": 6,',
    '   "supplier": "Nordic Wood"',
    ' }',
  ].join('\n')}
/>

<DiffValue from="10" to="6" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `patch` | `string` |  | A unified diff: "+" adds, "-" removes, a space leaves a line as is, and an @@ line starts a section. When the patch has an @@ line, the leading --- / +++ file headers are dropped |
| `file` | `string` |  | File name shown above the lines |
| `labels` | `{ add, del }` |  | Text read by screen readers for added and removed lines, English by default |
| `DiffValue: from / to` | `ReactNode` |  | The value before and after, for a table cell |
