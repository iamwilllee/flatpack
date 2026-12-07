# Table

Category: Data display

Table with monospace uppercase headers and hover highlight, built for list-style data such as item lists.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/table.json
```

## Usage

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow><TableHead>Column</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Value</TableCell></TableRow>
  </TableBody>
</Table>
```

## Item list

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/badge.json
```

```tsx
import { Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

<Table>
  <TableCaption>ITEM LIST</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead><TableHead>Qty</TableHead><TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Monitor</TableCell><TableCell>1</TableCell>
      <TableCell><Badge variant="outline">Done</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `...props` | `Native table attributes` |  | Each subcomponent forwards HTML attributes |
