# ToolCall

Category: AI

A tool call or code edit as one compact chip in the middle of a message: a status icon, a name and a short detail in the mono face.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/tool-call.json
```

## Usage

```tsx
import { ToolCall } from "@/components/ui/tool-call"

<ToolCall name="Searched inventory" detail="3 results" />
```

## The three states

```tsx
import { ToolCall } from "@/components/ui/tool-call"

<ToolCall status="running" name="Searching inventory" />
<ToolCall name="Searched inventory" detail="3 results" />
<ToolCall status="error" name="Edit orders.ts" detail="file is read-only" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` |  | What was called |
| `detail` | `string` |  | The arguments or result: a query, a path, "3 results". Set in the mono face |
| `status` | `"running" \| "done" \| "error"` | `"done"` | Running shows a spinner, done a check, error a cross |
| `statusLabels` | `Record<status, string>` |  | Status text read by screen readers, English by default |
