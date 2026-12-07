# Composer

Category: AI

The message box of a chat or assistant screen: a textarea that grows with its text, an action bar and a send button. Enter sends, Shift+Enter adds a line. Enter during IME composition (pinyin, kana) only confirms the text.

## Install

First time only: install the theme, which holds the styles of every component.

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.0/r/flatpack-theme.json
```

Then import it in your entry stylesheet (such as src/index.css). It already includes @import "tailwindcss", so use it in place of your own Tailwind import:

```css
@import "./styles/flatpack.css";
```

Add the component (its dependencies come with it).

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.0/r/composer.json
```

## Usage

```tsx
import { Composer } from "@/components/ui/composer"

<Composer placeholder="Ask anything" onSubmit={(text) => send(text)} />
```

## With a hint and an attach button

```tsx
<Composer
  placeholder="Ask anything"
  loading={busy}
  onStop={() => abort()}
  onSubmit={(text) => send(text)}
  leading={<><Kbd>⏎</Kbd> send · <Kbd>⇧⏎</Kbd> new line</>}
  actions={<Button size="icon" variant="ghost" aria-label="Attach file"><Paperclip size={16} /></Button>}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSubmit` | `(text: string) => void` |  | Called on Enter or the send button with trimmed text. Empty text never fires |
| `value / onValueChange` | `string / (value) => void` |  | Controlled mode. Without value, defaultValue is used |
| `loading / onStop` | `boolean / () => void` |  | While a reply is being produced the send button becomes a stop button |
| `leading / actions` | `ReactNode` |  | Left of the bar (hint, model picker) and right, before the send button (attach, etc.) |
| `maxRows` | `number` | `8` | Lines the input grows to before it scrolls |
| `clearOnSubmit` | `boolean` | `true` | Clear after submit; set false when the parent clears it |
| `inputLabel / sendLabel / stopLabel` | `string` |  | Accessible names, English by default |
