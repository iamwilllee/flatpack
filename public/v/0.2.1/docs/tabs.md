# Tabs

Category: Navigation

Tab switching, composed of Tabs / TabsList / TabsTrigger / TabsContent.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/tabs.json
```

## Usage

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="a">
  <TabsList>
    <TabsTrigger value="a">A</TabsTrigger>
  </TabsList>
  <TabsContent value="a">Content</TabsContent>
</Tabs>
```

## Three panels

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="spec">
  <TabsList>
    <TabsTrigger value="spec">Specs</TabsTrigger>
    <TabsTrigger value="review">Reviews</TabsTrigger>
    <TabsTrigger value="care">Care</TabsTrigger>
  </TabsList>
  <TabsContent value="spec">Solid pine frame.</TabsContent>
  <TabsContent value="review">Takes ten minutes to assemble.</TabsContent>
  <TabsContent value="care">Wipe with a soft cloth.</TabsContent>
</Tabs>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `defaultValue` | `string` |  | Tabs root: tab active by default |
| `value` | `string` |  | Matching value for Trigger / Content |
| `value / onValueChange` | `string / (value) => void` |  | Controlled mode. Without value, defaultValue is used |
| `keepMounted` | `boolean` |  | TabsContent: keep inactive panels mounted, default true |
