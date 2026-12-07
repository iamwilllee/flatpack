# Sidebar

Category: Navigation

Side navigation, composed of Sidebar / SidebarSection / SidebarItem. Each group sits under a small grey caption, the current item carries aria-current="page", and render turns an item into a router link.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/sidebar.json
```

## Usage

```tsx
import { Sidebar, SidebarSection, SidebarItem } from "@/components/ui/sidebar"

<Sidebar>
  <SidebarSection label="Workspace">
    <SidebarItem active>Overview</SidebarItem>
    <SidebarItem>Orders</SidebarItem>
  </SidebarSection>
</Sidebar>
```

## Workspace navigation

```tsx
import { Sidebar, SidebarSection, SidebarItem } from "@/components/ui/sidebar"
import { LayoutGrid, BookOpen, Heart, Moon } from "lucide-react"

<Sidebar aria-label="Workspace">
  <SidebarSection label="Workspace">
    <SidebarItem icon={<LayoutGrid size={16} />} active>Overview</SidebarItem>
    <SidebarItem icon={<BookOpen size={16} />}>Library</SidebarItem>
    <SidebarItem icon={<Heart size={16} />}>Saved</SidebarItem>
  </SidebarSection>
  <SidebarSection label="Account">
    <SidebarItem icon={<Moon size={16} />}>Appearance</SidebarItem>
  </SidebarSection>
</Sidebar>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `Sidebar` | `HTMLAttributes<HTMLElement>` |  | The frame: renders an <aside> and forwards HTML attributes |
| `SidebarSection label` | `string` |  | Required: the grey caption above the group. Other HTML attributes go to the wrapping div |
| `SidebarItem active` | `boolean` | `false` | The current item: sets data-active and aria-current="page" |
| `SidebarItem icon` | `ReactNode` |  | Icon before the text (lucide, 16px) |
| `SidebarItem render` | `ReactElement` |  | Render another element, such as a router link: render={<Link to="/x" />}. Defaults to <button type="button"> |
| `SidebarItem ...props` | `ButtonHTMLAttributes<HTMLButtonElement>` |  | onClick and other attributes are forwarded; a string label is also used as the title |
