# Dialog

Category: Feedback

Modal dialog rendered into a portal on body; closes on ESC or an overlay click.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/dialog.json
```

## Usage

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogClose } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogTitle>Title</DialogTitle>
    <DialogClose>Close</DialogClose>
  </DialogContent>
</Dialog>
```

## Instructions

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

<Dialog>
  <DialogTrigger>Open instructions</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm configuration</DialogTitle>
      <DialogDescription>Follow the prompts to finish setup.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose>Back</DialogClose>
      <DialogClose><Button>Next</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | Dialog root: whether it is open by default |
| `...props` | `Native attributes` |  | Trigger / Close accept button attributes; the rest accept div / heading attributes |
| `open / onOpenChange` | `boolean / (open) => void` |  | Dialog: controlled mode; defaultOpen for uncontrolled |
| `showCloseButton / closeLabel` | `boolean / string` |  | DialogContent: corner close button and its accessible name, off by default |
| `render` | `ReactElement` |  | DialogTrigger / DialogClose: use your own element, e.g. <Button variant="destructive" /> |
