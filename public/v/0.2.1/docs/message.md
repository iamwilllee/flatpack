# Message

Category: AI

One turn of a conversation: an avatar and the content. The user's message sits on the right with a grey ground; the assistant's is plain text on the left. The content can be text, or Thinking, ToolCall and a code block stacked in the order they were produced.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/message.json
```

## Usage

```tsx
import { Message } from "@/components/ui/message"

<Message role="user">Which chairs are low on stock?</Message>
<Message>Three chairs are below 10 units.</Message>
```

## A question and an answer

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/tool-call.json
```

```tsx
import { Message } from "@/components/ui/message"
import { ToolCall } from "@/components/ui/tool-call"

<Message role="user">Which chairs are low on stock?</Message>
<Message>
  <ToolCall name="Searched inventory" detail="3 results" />
  <p>Three chairs are below 10 units.</p>
</Message>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `role` | `"user" \| "assistant"` | `"assistant"` | Who wrote it. Sets the side and the ground |
| `name` | `string` |  | Name for the default avatar (its first two letters). Without it the assistant shows "AI" and the user a person icon |
| `avatar` | `ReactNode` |  | Replaces the default avatar |
| `children` | `ReactNode` |  | The content. Several children stack vertically |
