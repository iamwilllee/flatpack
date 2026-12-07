# AvatarGroup

Category: Data display

Overlapping avatars; anything past max collapses into +N. A background-colored ring separates them, no shadow.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/avatar-group.json
```

## Usage

```tsx
import { AvatarGroup } from "@/components/ui/avatar-group"

<AvatarGroup people={team} max={4} />
```

## Team

```tsx
import { AvatarGroup } from "@/components/ui/avatar-group"

<AvatarGroup
  max={4}
  people={[
    { name: 'Alex Wang' }, { name: 'Lea Li' }, { name: 'Ming Zhao' },
    { name: 'Anna Chen' }, { name: 'Tom Xu' }, { name: 'Yu Sun' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `people` | `{ name: string; src?: string }[]` |  | People |
| `max` | `number` | `4` | How many to show |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size |
