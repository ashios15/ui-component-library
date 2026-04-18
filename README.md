# @ashishjoshi/ui-component-library

[![CI](https://github.com/ashishjoshi/ui-component-library/actions/workflows/ci.yml/badge.svg)](https://github.com/ashishjoshi/ui-component-library/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An **accessible, themeable React component library** built with TypeScript, Tailwind CSS, and Radix UI primitives. WCAG 2.1 AA compliant.

<!-- 🔗 [Live Storybook →](https://ashishjoshi.github.io/ui-component-library) -->

## Components

| Component | Description | A11y |
|-----------|-------------|------|
| `Button` | Variants: primary, secondary, destructive, ghost, outline, link. Loading state. | ✅ aria-busy, focus ring |
| `Modal` | Dialog with focus trap, ESC close, scroll lock, portal rendering. | ✅ Radix Dialog |
| `Input` | Text input with label, error, help text, required indicator. | ✅ aria-invalid, aria-describedby |
| `Toast` | Notification system with variants: success, error, warning, default. | ✅ role=alert, aria-live |
| `DataTable` | Semantic HTML table with striped rows, clickable rows, empty state. | ✅ caption, th scope |

## Quick Start

```bash
npm install @ashishjoshi/ui-component-library
```

```tsx
import { Button, Modal, Input, ToastProvider, useToast, DataTable } from '@ashishjoshi/ui-component-library';

function App() {
  return (
    <ToastProvider>
      <Button variant="primary" size="lg" onClick={() => toast({ title: 'Saved!', variant: 'success' })}>
        Save
      </Button>
    </ToastProvider>
  );
}
```

## Accessibility

Every component is built with accessibility as a first-class concern:

- **Keyboard navigation** — All interactive components are fully keyboard-operable
- **ARIA attributes** — Proper roles, labels, and live regions
- **Focus management** — Visible focus rings, focus trapping in modals
- **Color contrast** — Meets WCAG 2.1 AA contrast ratios
- **Screen reader support** — Semantic HTML + ARIA where needed
- **Dark mode** — Full dark mode support via Tailwind

## Architecture

```
src/
├── components/
│   ├── Button/     → CVA variants + forwardRef
│   ├── Modal/      → Radix Dialog primitive
│   ├── Input/      → Accessible form input
│   ├── Toast/      → Context-based notification system
│   └── Table/      → Semantic data table
├── hooks/          → Shared hooks
├── utils/
│   └── cn.ts       → clsx + tailwind-merge utility
└── index.ts        → Public API
```

## Development

```bash
npm install
npm run dev          # Storybook on :6006
npm run test         # Vitest
npm run build        # Build library
```

## License

MIT © [Ashish Joshi](https://github.com/ashishjoshi)
