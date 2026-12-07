# Avatar

Category: Data display

Avatar. Uses the initials of the name when there is no image, and degrades gracefully if the image fails to load.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/avatar.json
```

## Usage

```tsx
import { Avatar } from "@/components/ui/avatar"

<Avatar name="Alex Wang" />
```

## Sizes & initials

```tsx
import { Avatar } from "@/components/ui/avatar"

<Avatar size="sm" name="Ann" />
<Avatar size="md" name="Alex Wang" />
<Avatar size="lg" name="Anna" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Size |
| `name` | `string` | `""` | Name used for the initials and the title |
| `src` | `string` |  | Avatar image URL |
