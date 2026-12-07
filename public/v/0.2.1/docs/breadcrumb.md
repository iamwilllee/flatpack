# Breadcrumb

Category: Navigation

Breadcrumb navigation that shows where the current page sits in the hierarchy.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/breadcrumb.json
```

## Usage

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbCurrent, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink>Home</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbCurrent>Current</BreadcrumbCurrent></BreadcrumbItem>
</Breadcrumb>
```

## Hierarchy

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbCurrent } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink>Home</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbLink>Bedroom</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbCurrent>Beds and mattresses</BreadcrumbCurrent></BreadcrumbItem>
</Breadcrumb>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` | `string` | `"#"` | BreadcrumbLink: link target |
