# FileInput

Category: Data entry

Drop zone: a dashed frame that turns solid ink while dragging. It only collects files; uploading is up to your code.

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
npx shadcn@latest add https://iamwilllee.github.io/flatpack/v/0.2.1/r/file-input.json
```

## Usage

```tsx
import { FileInput } from "@/components/ui/file-input"

<FileInput multiple onFilesChange={setFiles} />
```

## Multiple files

```tsx
import { FileInput } from "@/components/ui/file-input"

<FileInput
  multiple
  accept="image/*"
  maxSize={5 * 1024 * 1024}
  hint="PNG or JPG, up to 5 MB"
  onFilesChange={(files) => console.log(files)}
  onReject={(files) => toast({ title: files[0].name + ' is too large', type: 'error' })}
/>
```

## API

| Prop | Type | Default | Description |
|---|---|---|---|
| `accept / multiple` | `string / boolean` |  | Same as native input[type=file] |
| `maxSize` | `number` |  | Byte limit; larger files go to onReject |
| `title / hint` | `ReactNode` |  | Main text / hint |
| `onFilesChange` | `(files: File[]) => void` |  | Current file list |
| `onReject` | `(files: File[]) => void` |  | Rejected files |
| `value / onFilesChange` | `File[] / (files) => void` |  | Controlled file list |
| `name / id / required / aria-label` | `string \| boolean` |  | Files are set on the real <input type="file">, so a surrounding <form> submits and validates them |
| `removeLabel` | `(name) => string` |  | Accessible name of each remove button, for localization |
