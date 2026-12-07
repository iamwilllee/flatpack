# Reveal

Category: Feedback

Entrance motion (opt-in): add data-reveal to an element and it fades in on load or when scrolled to. The theme sets pace and distance; the default theme fades without moving.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/reveal.json
```

## Usage

```tsx
import { RevealGroup } from "@/components/ui/reveal"

<RevealGroup>
  <h2 data-reveal="enter">Hello</h2>
  <p data-reveal="enter" data-reveal-step="1">Plays once, a step later.</p>
  <section data-reveal="scroll">Waits until it scrolls into view.</section>
</RevealGroup>
```

## Staggered entrance

Also install for this example:

```bash
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
```

```tsx
import { RevealGroup } from "@/components/ui/reveal"
import { Button } from "@/components/ui/button"

<RevealGroup>
  <h2 data-reveal="enter">Write it down once.</h2>
  <p data-reveal="enter" data-reveal-step="1">Find it every time.</p>
  <Button data-reveal="enter" data-reveal-step="2">Try it</Button>
</RevealGroup>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `data-reveal` | `"enter" \| "scroll"` |  | enter plays once on load; scroll waits until RevealGroup sees it enter the viewport |
| `data-reveal-step` | `1 \| 2 \| 3 \| 4` |  | Stagger step; the delay is the step times the theme step |
| `RevealGroup` | `HTMLAttributes<div>` |  | Container: observes scroll elements only; content stays readable with reduced motion, keyboard focus or no observer |
| `--fp-reveal-*` | `CSS tokens` |  | duration / step / distance / ease and the -sm versions for phones, set by the theme |
