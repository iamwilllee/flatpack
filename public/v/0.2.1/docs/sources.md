# Sources

Category: AI

The sources an answer was built from. Put a numbered Citation chip inside a sentence to point at one source, and list the numbered sources at the end with Sources. The numbers match.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/sources.json
```

## Usage

```tsx
import { Citation, Sources } from "@/components/ui/sources"

<p>Oak stools are low <Citation n={1} title="Inventory export" href="https://example.com/stock" />.</p>
<Sources items={[{ title: "Inventory export", href: "https://example.com/stock" }]} />
```

## Inline citations and the list

```tsx
import { Citation, Sources } from "@/components/ui/sources"

<p>
  The armchair is down to 4 units <Citation n={1} title="Inventory export" href="https://example.com/stock" />
  and the supplier needs two weeks <Citation n={2} title="Supplier terms" href="https://example.org/terms" />.
</p>
<Sources
  items={[
    { title: 'Inventory export', href: 'https://example.com/stock' },
    { title: 'Supplier terms', href: 'https://example.org/terms' },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `Citation: n` | `number` |  | The source number, as in the Sources list |
| `Citation: title / href` | `string` |  | Source title (for screen readers and the hover hint) and link. Without href the chip is plain text |
| `Sources: items` | `{ title, href?, note? }[]` |  | The sources, numbered in order. note defaults to the host of href |
| `Sources: label` | `string` | `"Sources"` | The heading above the list and its accessible name |
