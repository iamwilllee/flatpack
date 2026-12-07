# Skeleton

Category: Feedback

Skeleton placeholder with a subtle shimmer; SkeletonText quickly builds multi-line text placeholders.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/skeleton.json
```

## Usage

```tsx
import { Skeleton, SkeletonText } from "@/components/ui/skeleton"

<Skeleton circle width={44} height={44} />
<SkeletonText lines={3} />
```

## Loading

```tsx
import { Skeleton, SkeletonText } from "@/components/ui/skeleton"

<Skeleton circle width={44} height={44} />
<SkeletonText lines={3} />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `width / height` | `number \| string` |  | Size |
| `circle` | `boolean` | `false` | Circle shape (avatar placeholder) |
| `lines` | `number` | `3` | SkeletonText: number of lines |
