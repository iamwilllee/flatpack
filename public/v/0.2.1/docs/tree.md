# Tree

Category: Data display

File tree. Click a folder to expand it; the selected row is an ink block. Up / down move, left / right collapse and expand.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/tree.json
```

## Usage

```tsx
import { Tree } from "@/components/ui/tree"

<Tree nodes={nodes} defaultExpanded={['src']} />
```

## Project files

```tsx
import { Tree } from "@/components/ui/tree"

<Tree
  aria-label="Files"
  defaultExpanded={['src', 'ui']}
  defaultSelected="button"
  nodes={[
    { id: 'src', label: 'src', children: [
      { id: 'ui', label: 'components/ui', children: [
        { id: 'button', label: 'button.tsx' },
        { id: 'card', label: 'card.tsx' },
      ] },
      { id: 'css', label: 'flatpack.css' },
    ] },
    { id: 'tokens', label: 'tokens', children: [{ id: 'json', label: 'flatpack.tokens.json' }] },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `nodes` | `{ id; label; children?; icon? }[]` |  | Tree data |
| `defaultExpanded` | `string[]` |  | Ids expanded by default |
| `selected / defaultSelected` | `string \| null` |  | Controlled / default selection |
| `onSelect` | `(id: string) => void` |  | Selection callback |
| `expanded / onExpandedChange` | `string[] / (ids) => void` |  | Controlled expansion: the ids of the open folders |
| `className / aria-labelledby` | `string` |  | Passed to the root |
