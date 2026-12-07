# AlertDialog

Category: Feedback

A modal that needs an explicit answer, such as "Delete this?". Clicking the backdrop does not close it. Destructive confirms are an outline with red text, never a red fill.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/alert-dialog.json
```

## Usage

```tsx
import { AlertDialog } from "@/components/ui/alert-dialog"

<AlertDialog
  trigger={<Button variant="outline">Delete</Button>}
  title="Delete project?"
  danger
  onConfirm={remove}
/>
```

## Delete confirm

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { AlertDialog } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

<AlertDialog
  trigger={<Button variant="outline">Delete project</Button>}
  title="Delete this project?"
  description="Its 12 pages and all comments go with it. This cannot be undone."
  confirmLabel="Delete"
  cancelLabel="Keep"
  danger
  onConfirm={() => toast({ title: 'Project deleted' })}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `ReactElement` |  | The element that opens it |
| `title / description` | `ReactNode` |  | Title / description |
| `confirmLabel / cancelLabel` | `ReactNode` | `"Confirm" / "Cancel"` | Button labels |
| `danger` | `boolean` | `false` | Destructive: red-text outline confirm |
| `open / onOpenChange` | `boolean / (open) => void` |  | Controlled open state |
| `onConfirm` | `() => void` |  | Confirm callback |
