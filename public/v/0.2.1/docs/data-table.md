# DataTable

Category: Data display

A table for one array of rows: click a header to sort (ascending, descending, off), select rows, page through and show an empty state. Sort, selection and page are each controlled or uncontrolled. Selection is kept by row id, so it survives sorting and paging.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/data-table.json
```

## Usage

```tsx
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => money(o.total) },
]

<DataTable aria-label="Orders" columns={columns} data={orders} getRowId={(o) => o.id} />
```

## Sorting, selection and paging

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/badge.json
```

```tsx
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const [selected, setSelected] = useState<string[]>([])

<DataTable
  aria-label="Orders"
  columns={[
    { key: 'id', header: 'Order', sortable: true },
    { key: 'customer', header: 'Customer', sortable: true },
    { key: 'status', header: 'Status', cell: (o) => <Badge variant="outline">{o.status}</Badge> },
    { key: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => money(o.total) },
  ]}
  data={orders}
  getRowId={(o) => o.id}
  defaultSort={{ key: 'total', direction: 'desc' }}
  selectable
  selected={selected}
  onSelectedChange={setSelected}
  pageSize={4}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `DataTableColumn<T>[]` |  | Columns: key and header; optional cell (display), value (what sorting compares), sortable, align, width |
| `data / getRowId` | `T[] / (row) => string` |  | Rows and a stable id per row |
| `sort / defaultSort / onSortChange` | `{ key, direction } \| null` |  | Sort, controlled or uncontrolled. Empty values always go last |
| `selectable` | `boolean` |  | Adds a checkbox column; the header box acts on the current page |
| `selected / defaultSelected / onSelectedChange` | `string[]` |  | Selected row ids |
| `pageSize / page / defaultPage / onPageChange` | `number` |  | Rows per page and the page. Without pageSize there is no paging |
| `empty` | `ReactNode` |  | Shown when there are no rows; an Empty by default |
| `caption / aria-label` | `ReactNode / string` |  | The table name; give one of the two |
| `selectAllLabel / selectRowLabel / paginationLabel` | `string / (row) => string / string` |  | Accessible names, English by default |
