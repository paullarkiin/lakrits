<div align="center">

# lakrits-ui

A modern React component library built with Tailwind CSS and TypeScript.

---

## Features

- **Tailwind CSS Native** — Built on Tailwind CSS 4 with zero runtime CSS-in-JS overhead
- **Variant-Driven** — Powered by Class Variance Authority (CVA) for consistent, composable component variants
- **Fully Typed** — Written in TypeScript with exported type definitions out of the box
- **Themeable** — Override the primary color palette via CSS custom properties using Tailwind's `@theme` directive
- **Accessible** — Components include proper ARIA attributes and keyboard support

## Installation

```bash
npm install lakrits-ui
```

### Peer Dependencies

```bash
npm install react react-dom tailwindcss
```

## Quick Start

Import the stylesheet and start using components:

```tsx
import "lakrits-ui/dist/style.css";
import { Button } from "lakrits-ui";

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
| **Button** | `solid` · `outline` · `text`       | `sm` · `md` · `lg` | Disabled state, full-width default                |
| **Input**  | `outline` · `filled` · `flushed`   | `sm` · `md` · `lg` | Error state, `aria-invalid`                       |
| **Select** | `outline` · `filled` · `flushed`   | `sm` · `md` · `lg` | Custom chevron, error state                       |
| **Card**   | `elevated` · `outlined` · `filled` | `sm` · `md` · `lg` | Polymorphic `as` prop                             |
| **Alert**  | `solid` · `subtle`                 | —                  | `info` · `success` · `warning` · `error` statuses |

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
