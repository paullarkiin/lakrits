<div align="center">

# @lakrits/ui

A modern React component library built with Tailwind CSS and TypeScript.

</div>

## Features

**Tailwind CSS Native** — Built on Tailwind CSS 4 with zero runtime CSS-in-JS overhead

**Variant-Driven** — Powered by Class Variance Authority (CVA) for consistent, composable component variants

**Fully Typed** — Written in TypeScript with exported type definitions out of the box

**Themeable** — Override the primary color palette via CSS custom properties using Tailwind's `@theme` directive

**Accessible** — Components include proper ARIA attributes and keyboard support

## Installation

```bash
npm install @lakrits/ui
```

### Peer Dependencies

```bash
npm install react react-dom tailwindcss
```

Requires React 19 and Tailwind CSS 4.

## Quick Start

`@lakrits/ui` ships no CSS of its own — components use Tailwind utility classes that your app's Tailwind build generates. In your main CSS file, tell Tailwind to scan the library and define the `primary` palette:

```css
@import "tailwindcss";

/* Path is relative to this CSS file */
@source "../node_modules/@lakrits/ui/dist";

@theme {
  --color-primary-50: var(--color-blue-50);
  --color-primary-100: var(--color-blue-100);
  --color-primary-200: var(--color-blue-200);
  --color-primary-300: var(--color-blue-300);
  --color-primary-400: var(--color-blue-400);
  --color-primary-500: var(--color-blue-500);
  --color-primary-600: var(--color-blue-600);
  --color-primary-700: var(--color-blue-700);
  --color-primary-800: var(--color-blue-800);
  --color-primary-900: var(--color-blue-900);
  --color-primary-950: var(--color-blue-950);
}
```

Then use the components:

```tsx
import { Button } from "@lakrits/ui";

function App() {
  return (
    <Button variant="solid" size="md" onClick={() => alert("Hello!")}>
      Get Started
    </Button>
  );
}
```

## Components

| Component  | Variants                           | Sizes              | Key Features                                      |
| ---------- | ---------------------------------- | ------------------ | ------------------------------------------------- |
| **Button** | `solid` · `outline` · `text`       | `sm` · `md` · `lg` | Disabled & focus states, `fullWidth` prop, icons in children |
| **Input**  | `outline` · `filled` · `flushed`   | `sm` · `md` · `lg` | Error state via `error` or `aria-invalid`         |
| **Select** | `outline` · `filled` · `flushed`   | `sm` · `md` · `lg` | Custom chevron, error state via `error` or `aria-invalid` |
| **Card**   | `elevated` · `outline` · `filled`  | `sm` · `md` · `lg` | `as` prop; `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` |
| **Alert**  | `solid` · `subtle`                 | —                  | `info` · `success` · `warning` · `error` statuses; `AlertTitle`, `AlertDescription` |

### Composing Card and Alert

```tsx
<Card>
  <CardHeader>
    <CardTitle>Pro plan</CardTitle>
    <CardDescription>Billed monthly</CardDescription>
  </CardHeader>
  <CardContent>€9 / month</CardContent>
  <CardFooter>
    <Button>Upgrade</Button>
  </CardFooter>
</Card>

<Alert status="error">
  <AlertTitle>Something went wrong</AlertTitle>
  <AlertDescription>Please try again.</AlertDescription>
</Alert>
```

Every component and part sets a `data-slot` attribute (e.g. `data-slot="card-title"`) you can target from CSS or tests.

## Documentation

Explore all components interactively with Storybook:

```bash
npm run storybook
```

## Development

```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run lint             # Run ESLint
npm run storybook        # Launch Storybook
npm run build-storybook  # Build static Storybook
```
