# Combobox

Category: Data entry

A select you can type into (Typeahead). Filters as you type and shows an empty state when nothing matches.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/combobox.json
```

## Usage

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox options={cities} placeholder="Search a city" />
```

## City search

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox
  placeholder="Search a city"
  options={[
    { value: 'sh', label: 'Shanghai' },
    { value: 'bj', label: 'Beijing' },
    { value: 'sz', label: 'Shenzhen' },
    { value: 'hz', label: 'Hangzhou' },
  ]}
  onValueChange={(v) => console.log(v)}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `{ value: string; label: string }[]` |  | Options |
| `value / defaultValue` | `string \| null` |  | Controlled / default value |
| `onValueChange` | `(value: string \| null) => void` |  | Selection callback |
| `placeholder / emptyText` | `string` |  | Placeholder / no-match text |
| `name / required / id` | `string \| boolean` |  | Submit with a form, mark required, set the input id |
| `open / onOpenChange / onInputValueChange` | `` |  | Controlled open state; listen to the typed text |
| `clearLabel / openLabel` | `string` |  | Accessible names of the clear and open buttons, for localization |
