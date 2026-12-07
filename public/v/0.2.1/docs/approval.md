# Approval

Category: AI

A question the assistant asks before it acts, placed in the message flow. It shows two buttons until the user decides, then the buttons give way to the result so the history reads correctly.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/approval.json
```

## Usage

```tsx
import { Approval } from "@/components/ui/approval"

<Approval
  title="Delete 12 draft orders?"
  description="This cannot be undone."
  onApprove={() => run()}
  onDeny={() => cancel()}
/>
```

## Confirm before acting

```tsx
import { Approval } from "@/components/ui/approval"

<Approval
  title="Delete 12 draft orders?"
  description="The assistant wants to remove every draft older than 30 days. This cannot be undone."
  onApprove={() => run()}
  onDeny={() => cancel()}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `title / description` | `ReactNode` |  | What the assistant wants to do, and a note |
| `children` | `ReactNode` |  | Details to check before deciding: a code block, the items affected |
| `onApprove / onDeny` | `() => void` |  | Called when a button is pressed |
| `status / defaultStatus` | `"pending" \| "approved" \| "denied"` | `"pending"` | Controlled status, or the uncontrolled start. Once decided it shows only the result |
| `approveLabel / denyLabel / approvedLabel / deniedLabel` | `string` |  | Button and result text, English by default |
