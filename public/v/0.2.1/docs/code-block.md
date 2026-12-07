# CodeBlock

Category: Data display

Code sample with a copy button on a light surface, no border. Code is the inline version. The docs site uses it itself.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/code-block.json
```

## Usage

```tsx
import { CodeBlock, Code } from "@/components/ui/code-block"

<CodeBlock code={source} label="TSX" />
```

## Block and inline

```tsx
import { CodeBlock, Code } from "@/components/ui/code-block"

<CodeBlock label="Terminal" code="npm run build:tokens -- --preset fp1-c-i-s-15-6-2-n" />
<p>Run <Code>npm run dev</Code> to start.</p>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` |  | Source text |
| `label` | `string` | `"TSX"` | Label at the top left |
| `copyLabel` | `string` | `"Copy"` | Copy button title |
