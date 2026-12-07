# TaskList

Category: AI

What an agent is working on, one row per task with its state: queued, running, done or failed. The right side can hold a duration or an error.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/task-list.json
```

## Usage

```tsx
import { TaskList } from "@/components/ui/task-list"

<TaskList
  aria-label="Agent tasks"
  tasks={[
    { id: '1', title: 'Read the order export', status: 'done', detail: '2.1s' },
    { id: '2', title: 'Update reorder rules', status: 'running' },
  ]}
/>
```

## The progress of one run

```tsx
import { TaskList } from "@/components/ui/task-list"

<TaskList
  aria-label="Agent tasks"
  tasks={[
    { id: '1', title: 'Read the order export', status: 'done', detail: '2.1s' },
    { id: '2', title: 'Check stock levels', status: 'failed', detail: 'Timed out' },
    { id: '3', title: 'Update reorder rules', status: 'running' },
    { id: '4', title: 'Write the summary', status: 'queued' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `tasks` | `Task[]` |  | Each task: id, title, status (queued / running / done / failed) and an optional detail |
| `statusLabels` | `Record<status, string>` |  | Status text read by screen readers, English by default |
| `aria-label` | `string` |  | The list name |
