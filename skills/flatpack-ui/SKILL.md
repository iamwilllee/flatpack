---
name: flatpack-ui
description: Build interfaces with Flatpack UI, a React component library whose design idea is tools on paper: square to read, round to touch (square content, round controls and floating layers), black and white, and whitespace. Use when a user asks to build a page, screen, dashboard, prototype, or UI with Flatpack UI, or mentions Flatpack or the black-and-white component library. Provides component inventory, import paths, design-language rules, and copy-paste patterns so an agent produces on-brand, working UI without inventing APIs.
---

# Build with Flatpack UI

Flatpack UI is a React 19 + Tailwind CSS 4 component library. Interactive components are built on **Base UI** primitives (unstyled, accessible); the visual layer is a single stylesheet. Its idea is **tools on paper**: the interface is a printed page, content is printed on it, controls are tools placed on it. The rules: **square to read, round to touch; black and white; whitespace**. Build screens by composing the library's components; do not hand-roll styled `<div>`s when a component exists.

## When to use

- User asks to build a page / screen / dashboard / prototype and mentions Flatpack UI or this black-and-white component library.
- User wants a UI in this project's established visual language.
- Do **not** use for a generic "make me a website" request unless the user names this library or the project already uses it.

## Setup (do this first)

Flatpack UI installs through the shadcn CLI. In a target project that has Tailwind CSS 4 and TypeScript:

1. Install the theme once. It writes `src/styles/flatpack.css`, which holds the styles of every component:
   ```bash
   npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/flatpack-theme.json
   ```
2. Import it in the entry stylesheet. The file already contains `@import "tailwindcss"`, so use it **in place of** your own Tailwind import:
   ```css
   @import "./styles/flatpack.css";
   ```
3. Add each component or block you need. Its dependencies (other Flatpack components, `@base-ui/react`, `lucide-react`, `clsx`, `tailwind-merge`) come with it, with the versions this repo is tested against:
   ```bash
   npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/button.json
   npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/login-01.json
   ```
4. Remove any stock shadcn `:root` / `.dark` color variables. Flatpack defines its own.

Interactive components are built on Base UI primitives; purely visual ones are self-contained. Working inside this repository instead? The sources are already in `src/components/ui/`.

If the project already has the library wired, skip setup and go straight to composing components.

## The one rule that matters

**Never hardcode colors, sizes, spacing, radii, or shadows.** Every visual decision comes from a CSS variable in `flatpack.css`, generated from `tokens/flatpack.tokens.json`. Inline styles reference tokens only: `var(--fp-text-*)` for font size, `var(--fp-space-*)` for spacing, and the color tokens `--fp-bg`, `--fp-surface`, `--fp-line`, `--fp-line-strong`, `--fp-muted`, `--fp-ink`, `--fp-danger`, `--fp-success`. `npm run check:design` fails on anything else.

The size and spacing tokens are named by step, not by pixel value. `var(--fp-space-48)` and `var(--fp-text-28)` do not exist; an unknown variable makes the whole declaration invalid, so the spacing silently disappears. Values below are the default density (compact and roomy shift the space steps):

| Token | `--fp-text-` | px | | Token | `--fp-space-` | px |
|---|---|---|---|---|---|---|
| `xs` | `--fp-text-xs` | 12 | | `1` | `--fp-space-1` | 4 |
| `sm` | `--fp-text-sm` | 14 | | `2` | `--fp-space-2` | 8 |
| `base` | `--fp-text-base` | 16 | | `3` | `--fp-space-3` | 12 |
| `lg` | `--fp-text-lg` | 20 | | `4` | `--fp-space-4` | 16 |
| `xl` | `--fp-text-xl` | 28 | | `5` | `--fp-space-5` | 24 |
| `2xl` | `--fp-text-2xl` | 40 | | `6` | `--fp-space-6` | 32 |
| `3xl` | `--fp-text-3xl` | 64 | | `7` | `--fp-space-7` | 48 |
| `4xl` | `--fp-text-4xl` | 96 | | `8` | `--fp-space-8` | 64 |
| | | | | `9` | `--fp-space-9` | 96 |
| | | | | `10` | `--fp-space-10` | 128 |

Use `--fp-space-9` or larger between page sections.

The three rules:
- **Square to read, round to touch**: clickable single-line parts (Button, ChipGroup, Input, Select, Segmented, Badge, Switch, Tooltip, pagination) use `--fp-radius-control` (a pill by default); surfaces that show content (Card, Image, Table, code) use `--fp-radius-surface` (0); layers that float above the page (Dialog, AlertDialog, Popover, Select and Dropdown menus, Combobox, CommandPalette, DatePicker, HoverCard, Toast, Drawer) and multi-line fields (Textarea, Composer, a multi-select box), which cannot be pills, use `--fp-radius-floating` (20px). Menu options are controls, so they are pills. No in-between radii. The "All square" preset (`data-fp-shape="square"` or shape: square in overrides) makes controls and floating layers 0 too.
  To pick the shape of anything not listed, ask in order: (1) Can you act on it (press, type, drag, remove)? Round: a pill on one line, `--fp-radius-floating` over several. (2) Does it float above the page? `--fp-radius-floating` and the shadow. (3) Neither, only there to be read? Square, `--fp-radius-surface`.
  Exceptions: Badge stays a pill though it cannot be pressed; checkboxes are square and radio dots round, by convention; avatars are round.
- **Filters and search**: separate filter chips are `<ChipGroup options={[{ value, label, count? }]} />`; a search box is `<Input variant="filled" leading={<Search size={16} />} />`; a secondary link button is `<Button variant="outline">` (ink ring).
- **Black and white**: one accent per theme, and in the default theme it is ink (`--fp-accent`). No blue links (links are underlined ink), no cyan, no gradients. Red and green appear in status text and icons only, never as a fill.
- **Whitespace**: separate sections with space (at least 96px between page sections). One 1px border. A card never contains a second bordered box. Only floating layers (Dialog, Popover, Select, Dropdown) have a shadow.

Type: body 16px at 1.6, headings 1.1, weights 400/500/600. Monospace only for numbers, IDs and code (`.fp-num`), never for section titles; no uppercase labels. Icons are lucide at 16px. Interaction changes color only, never position; no looping animation.

To render a block in the opposite theme (for example an ink banner whose primary button must stay visible), add `className="fp-invert"`.

Use the `.fp-label` class for a small grey caption; use `<Kicker>` for a plain grey line above a heading.

## Component inventory

All imports are from `@/components/ui/<name>` (adjust the alias to the target project).

| Need | Component |
|---|---|
| Actions | `Button`, `ButtonGroup` / `ToggleGroup` / `Toggle` (`toggle-group`), `Toolbar` + `ToolbarButton/ToolbarToggle/ToolbarGroup/ToolbarSeparator/ToolbarSpacer` |
| Containers | `Card` + `CardHeader/CardTitle/CardDescription/CardContent/CardFooter` |
| Labels / status | `Badge`, `StatusDot` (8px square: default / success / danger / idle), `Kbd` / `KbdGroup`, `Kicker` (from `primitives`) |
| Text input | `Input`, `Label`, `Textarea`, `NumberInput`, `Field` / `Fieldset` / `FieldControl` (label + help + error; `validate`), `Form` (`onFormSubmit(values)`, server `errors`), `InputGroup` + `InputGroupAddon/InputGroupInput/InputGroupButton`, `OtpField` (one-time code) |
| Choice | `Select`, `Combobox` (typeahead), `MultiSelect` (chips), `Checkbox`, `RadioGroup`, `Switch`, `Segmented`, `Slider` (single or range) |
| Dates / files | `Calendar`, `DatePicker`, `DateRangePicker`, `FileInput` (collects files only) |
| Overlays | `Dialog`, `AlertDialog` (confirm; `danger` for destructive), `Sheet`, `Drawer` (swipe to close; `side`, `snapPoints`), `Popover`, `HoverCard`, `DropdownMenu`, `ContextMenu`, `Menubar`, `Tooltip`, `CommandPalette` (⌘K), `Lightbox` / `LightboxGallery` |
| Feedback | `Alert`, `Toast` (mount `<Toaster />` once, call `toast({ title, type })`), `Spinner`, `Skeleton` + `SkeletonText`, `Progress`, `Meter` (value in a range), `Steps` |
| Navigation | `Tabs`, `Breadcrumb`, `Pagination`, `Sidebar` + `SidebarSection/SidebarItem` |
| Data display | `DataTable` (sort, select, page; `columns`, `getRowId`), `Table` (+ parts), `DescriptionList`, `Tree`, `Image`, `Carousel`, `Avatar`, `AvatarGroup`, `Statistic`, `Timestamp`, `Collapse`, `Empty`, `CodeBlock` / `Code` |
| Layout / utility | `Divider`, `Separator` (from `primitives`), `ScrollArea`, `Masonry` (waterfall), `VisuallyHidden`, `Reveal` (opt-in entrance fade: add `data-reveal` to an element), `BorderBeam` (optional decorative border line; not used by default because the rules have no looping animation) |
| AI | `Composer` (message box; `onSubmit(text)`, `loading` + `onStop`), `Message` (`role` user or assistant; children stack), `Thinking` (folded reasoning; `status`, `duration`), `ToolCall` (compact chip; `name`, `detail`, `status`), `TaskList` (`tasks` with `status` queued / running / done / failed), `Approval` (ask before acting; `onApprove`, `onDeny`), `Diff` (`patch` in unified diff form, `file`; `DiffValue from to` for a table cell), `Sources` + `Citation` (numbered source list and the inline `[1]` chip) |
| Whole screens (blocks, `@/components/blocks/<name>`) | `Login01` (`onSignIn` may return field errors), `Settings01` (`onSave`), `DataTable01` (orders list, `onDelete`), `Chat01` (`onSend(text, signal)` returns the reply), `Agent01` (agent run with a plan, an approval before the destructive step and a cited summary; `onApprove` runs the step, `onDeny`). Start from one of these before composing a screen by hand |

77 components total. If a need isn't in the table, compose from these before adding new source. Not provided on purpose: rich text editor, Markdown renderer, Cascader, Transfer. For a whole AI chat screen start from `Chat01`; for one with tool calls and a diff, copy the `assistant` block in `src/blocks/BlockScreens.tsx`.

Density, fonts and the optional warm gray are token-level: set `data-fp-density="compact"` (or `data-fp-font`, `data-fp-heading`, `data-fp-gray`) on any element, or write a preset code into `tokens/overrides.json` and run `npm run build:tokens`. Themes (`flatpack`, `industrial`, `verdant`, `cream`, `bauhaus`, `paperink`) swap palette, accent, surface radius and font stack as one unit: set `data-fp-theme="bauhaus"` on any element. Fill and selected states use `--fp-accent` / `--fp-on-accent`, text uses `--fp-ink`. Never add one-off radius, accent colors, shadows or blur outside a theme.

## Copy-paste patterns

These are the exact props. Use them as-is; do not guess prop names.

```tsx
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Kicker, Separator } from '@/components/ui/primitives'

// Buttons — variant: default | secondary | outline | ghost | link; size: default | sm | lg | icon
<Button>Primary</Button>
<Button variant="outline" size="sm">Secondary</Button>
<Button size="icon" aria-label="Search"><Search size={16}/></Button>

// Badge — variant: default | outline | success | danger
<Badge>New</Badge><Badge variant="success">In stock</Badge>

// Form
<Label>Name</Label>
<Input placeholder="Type here" />

// Card
<Card>
  <CardHeader><CardTitle>Title</CardTitle><CardDescription>Subtitle</CardDescription></CardHeader>
  <CardContent>...</CardContent>
  <CardFooter><Button size="sm">Action</Button></CardFooter>
</Card>

<Kicker>Section eyebrow</Kicker>
<Separator />
```

```tsx
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup } from '@/components/ui/radio'
import { Switch } from '@/components/ui/switch'
import { Segmented } from '@/components/ui/segmented'

<Select
  options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
  defaultValue="a"
  onValueChange={(v) => {}}
/>

<Checkbox defaultChecked label="Enabled" />
<Checkbox indeterminate label="Partial" />
<Checkbox disabled defaultChecked label="Locked" />

<RadioGroup defaultValue="a" options={[
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B', disabled: true },
]} />

<Switch defaultChecked label="Notifications" />

<Segmented defaultValue="day" options={[
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
]} />
```

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbCurrent, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Pagination } from '@/components/ui/pagination'
import { Alert } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Steps } from '@/components/ui/steps'
import { Empty } from '@/components/ui/empty'
import { Statistic } from '@/components/ui/statistic'
import { Collapse } from '@/components/ui/collapse'
import { Divider } from '@/components/ui/divider'

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader><DialogTitle>Title</DialogTitle><DialogDescription>Details</DialogDescription></DialogHeader>
    <DialogFooter><DialogClose>Close</DialogClose></DialogFooter>
  </DialogContent>
</Dialog>

<Sheet>
  <SheetTrigger>Cart (2)</SheetTrigger>
  <SheetContent title="Cart">...</SheetContent>
</Sheet>

<Tabs defaultValue="a">
  <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList>
  <TabsContent value="a">...</TabsContent>
  <TabsContent value="b">...</TabsContent>
</Tabs>

<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink>Home</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbCurrent>Current</BreadcrumbCurrent></BreadcrumbItem>
</Breadcrumb>

<Pagination total={96} pageSize={10} defaultValue={1} onValueChange={(p) => {}} />
<Alert variant="success" title="Saved">Your changes are live.</Alert>
<Progress value={64} label="Progress" showValue />
<Steps current={1} steps={[{ title: 'Start' }, { title: 'Configure' }, { title: 'Done' }]} />
<Empty title="Nothing here" action={<Button size="sm">Create</Button>} />
<Statistic label="Orders" value="1,472" trend={{ value: 12.4 }} />
{/* The sign of trend.value sets the arrow (↑ or ↓); direction only sets the color: up = green, down = red. */}
<Statistic label="Open tasks" value="186" trend={{ value: -4.1, direction: 'up' }} />
<Collapse items={[{ key: 'a', title: 'Question', children: 'Answer' }]} />
<Divider label="or" />
```

```tsx
import { Composer } from '@/components/ui/composer'
import { Message } from '@/components/ui/message'
import { Thinking } from '@/components/ui/thinking'
import { ToolCall } from '@/components/ui/tool-call'
import { TaskList } from '@/components/ui/task-list'
import { Approval } from '@/components/ui/approval'
import { Diff, DiffValue } from '@/components/ui/diff'
import { Citation, Sources } from '@/components/ui/sources'

// A conversation: messages stack their children in the order the assistant produced them.
<Message role="user">Which chairs are low on stock?</Message>
<Message>
  <Thinking duration={3}>Checked stock for every chair.</Thinking>
  <ToolCall name="Searched inventory" detail="3 results" />
  <p>Three chairs are below 10 units.</p>
</Message>
// While the reply is running: <Thinking status="thinking" /> or a ToolCall with status="running".

<TaskList aria-label="Agent tasks" tasks={[
  { id: '1', title: 'Read the order export', status: 'done', detail: '2.1s' },
  { id: '2', title: 'Update reorder rules', status: 'running' },
]} />

// Ask before a destructive step. It shows the result after the user decides.
<Approval title="Delete 12 draft orders?" description="This cannot be undone." onApprove={() => {}} onDeny={() => {}} />

// Show an edit as a unified diff (+ added, - removed, space unchanged). A changed table cell: <DiffValue from="10" to="6" />.
<Diff file="rules/armchair.json" patch={'-  "reorderPoint": 10,\n+  "reorderPoint": 6,'} />

// Cite what the answer rests on: numbered chips in the text, the matching list below.
<p>Four units left <Citation n={1} title="Inventory export" href="https://example.com/stock" />.</p>
<Sources items={[{ title: 'Inventory export', href: 'https://example.com/stock' }]} />

<Composer placeholder="Ask anything" loading={false} onSubmit={(text) => {}} onStop={() => {}} />
```

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from '@/components/ui/table'
import { Image } from '@/components/ui/image'
import { Avatar } from '@/components/ui/avatar'
import { Skeleton, SkeletonText } from '@/components/ui/skeleton'

<Table>
  <TableCaption>Items</TableCaption>
  <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Qty</TableHead></TableRow></TableHeader>
  <TableBody><TableRow><TableCell>Widget</TableCell><TableCell>1</TableCell></TableRow></TableBody>
</Table>

<Image ratio="4:3" alt="Preview" src="/x.jpg" />   {/* ratios: square | 4:3 | 16:9 | 3:4 */}
<Avatar size="md" name="Alice" />
<Skeleton circle width={40} height={40} />
<SkeletonText lines={3} />
```

Full API tables for every component live in the library's `src/site/componentDocs.ts` and the rendered docs at `#/docs/components/:id`. Read that file when you need a prop that isn't shown above.

## Theming

Light is the default; dark is `data-theme="dark"` on `<html>`. The stylesheet does not read the system setting itself: to follow it, set the attribute from `matchMedia('(prefers-color-scheme: dark)')` before first paint, as the docs site's index.html does (it also saves the user's choice in localStorage as `fp-theme`):

```ts
document.documentElement.setAttribute('data-theme', 'dark')  // or 'light'
```

Never write theme-specific CSS in components. If you need to change the look globally, edit `tokens/flatpack.tokens.json` and run `npm run build:tokens`.

## Anti-patterns (do not do these)

- Inventing a new colored primary action (e.g. a blue or green CTA). Primary is black/near-white only.
- Adding shadows outside floating layers, gradients, glass effects, colored fills, or a second border inside a card.
- Mid-size rounded corners (the radius is only `--fp-radius-control`, `--fp-radius-surface` or `--fp-radius-floating`), uppercase monospace section labels.
- Hardcoding hex values in JSX instead of using `var(--fp-*)`.
- Reimplementing `Button` / `Card` / `Input` as styled `<div>`s — always import the component.
- Guessing props (`<Button color="red">`, `<Select items={...}>`). Use the exact props in this skill.
- Adding e-commerce-specific components (price tags, product tiles) to the base library. Scenario-specific UI belongs in Blocks, not in the component set.

## Workflow

1. Confirm the target project has Flatpack wired (setup above); if not, wire it.
2. Read `src/site/componentDocs.ts` for any component whose props you're unsure of — it is the source of truth.
3. Compose the screen from the inventory. Use Tailwind only for layout/spacing.
4. Check the result against the three rules and run `npm run check:design`. Remove any hardcoded value, shadow, or decorative accent you introduced.
5. Verify it builds. If you added a component not in the inventory, say so explicitly and keep it scenario-local rather than adding it to the base set.
