# Switch

Category: Data entry

Switch for boolean settings that take effect immediately.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/switch.json
```

## Usage

```tsx
import { Switch } from "@/components/ui/switch"

<Switch label="Receive notifications" />
```

## Settings

```tsx
import { Switch } from "@/components/ui/switch"

<Switch defaultChecked label="New product alerts" />
<Switch label="Price alerts" />
<Switch disabled label="Locked" />
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked / defaultChecked` | `boolean` |  | Controlled value / default value |
| `label` | `ReactNode` |  | Adjacent label text |
| `onCheckedChange` | `(checked: boolean) => void` |  | Change callback |
| `disabled` | `boolean` | `false` | Disabled |
| `id / name / required` | `string \| boolean` |  | Passed to the form control |
| `...props` | `Base UI Switch.Root props` |  | Other Base UI root props pass through |
