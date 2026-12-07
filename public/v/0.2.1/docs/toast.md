# Toast

Category: Feedback

Operation feedback in the bottom-right corner; closes after 4 s and pauses on hover. Mount <Toaster /> once, then call toast() anywhere.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/toast.json
```

## Usage

```tsx
import { Toaster, toast } from "@/components/ui/toast"

// once, near the root
<Toaster />

toast({ title: 'Saved', type: 'success' })
```

## Three types

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Button } from "@/components/ui/button"

<Button variant="outline" onClick={() => toast({ title: 'Added to cart', description: 'Side table × 1' })}>Default</Button>
<Button variant="outline" onClick={() => toast({ title: 'Order placed', type: 'success' })}>Success</Button>
<Button variant="outline" onClick={() => toast({ title: 'Payment failed', description: 'Try another card.', type: 'error' })}>Error</Button>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `toast(options)` | `{ title; description?; type?; timeout?; action? }` |  | Show a toast; returns its id |
| `type` | `"default" \| "success" \| "error"` | `"default"` | Only changes the icon color |
| `action` | `{ label; onClick }` |  | One action button, e.g. Undo |
| `toast.close(id)` | `(id: string) => void` |  | Close programmatically |
| `Toaster` | `{ timeout?: number; limit?: number }` | `4000 / 3` | Mount point: default timeout and max visible |
| `ToastProvider / useToast()` | `() => manager` |  | Request-local toasts: wrap the app in ToastProvider, call useToast().add({ title, type }). Nothing is created at module load, so it suits SSR |
| `dismissLabel / regionLabel` | `string` |  | Accessible names of the close button and the notification region, for localization |
