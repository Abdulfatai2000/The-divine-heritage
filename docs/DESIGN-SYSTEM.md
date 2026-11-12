# DESIGN SYSTEM & UI FOUNDATION — THE DIVINE HERITAGE

## 1. Brand Identity & Visual Philosophy

**THE DIVINE HERITAGE** design system embodies:
- **Excellence and Distinction**: An uncompromising standard of finish reflecting Mr Emmanuel's ministry, leadership, and authorship.
- **Faith, Purpose and Meaningful Impact**: Dignified presentation that focuses on spiritual depth and eternal clarity.
- **Leadership and Credibility**: Authoritative, trusted, executive-tier digital presence.
- **Timeless Elegance**: Avoiding fleeting design gimmicks, excessive gradients, or AI-generated visual clutter.
- **Refined Simplicity**: Generous whitespace, disciplined typography, and clear visual hierarchy.

---

## 2. Core Palette & Color Usage

### 2.1 Brand Color Palette

| Token | Hex Value | Role & Usage |
| :--- | :--- | :--- |
| **`heritage-navy-950`** | `#060B13` | Deepest foundation background, high-contrast dark surfaces. |
| **`heritage-navy-900`** | `#0B1321` | Primary brand deep navy; hero sections, dark cards, footer ground. |
| **`heritage-navy-800`** | `#0F1E36` | Secondary dark surface, dark hover states. |
| **`heritage-gold-500`** | `#C5A059` | Primary brand gold; primary buttons, brand accents, active indicators. |
| **`heritage-gold-400`** | `#D2B253` | Highlight gold; text contrast on dark backgrounds. |
| **`heritage-gold-600`** | `#B0883A` | Interactive hover gold on light surfaces. |
| **`heritage-cream-50`** | `#FCFBF9` | Primary warm alabaster ground for public light surfaces. |
| **`heritage-cream-100`** | `#F8F6F1` | Subtle alternate background tint for alternating content blocks. |
| **`heritage-cream-200`** | `#F2EDE3` | Border accent and muted surface highlight. |

### 2.2 Semantic Color Mapping

All semantic tokens are linked to CSS variables in `src/app/globals.css`:
- `bg-background`: `40 25% 99%` (Warm alabaster cream in light mode; `224 71% 4%` in dark mode).
- `text-foreground`: `222 47% 11%` (Deep navy charcoal).
- `bg-primary` / `text-primary`: `41 53% 56%` (`#C5A059` refined gold).
- `bg-secondary` / `text-secondary`: `217 48% 14%` (`#0F1E36` deep navy).
- `border-border`: `40 15% 89%` (Subtle warm stone).
- `text-muted-foreground`: `215 16% 47%` (Secondary copy and metadata).

---

## 3. Typography Rules & Scales

The platform leverages a three-tiered typography hierarchy:

1. **Brand Titles (`font-serif` / Cinzel)**:
   - Reserved for platform nameplate, primary brand logos, Roman numerals, and grand section headings.
   - Letter-spacing: `tracking-widest` (0.1em) or `tracking-brand` (0.25em).
2. **Editorial Headlines (`font-editorial` / Playfair Display)**:
   - Used for book titles, thought leadership essay titles, and narrative pull quotes.
   - Expressive, dignified, literary serif.
3. **Interface & Prose (`font-sans` / Inter)**:
   - Used for all navigation items, form inputs, buttons, body paragraphs, and administrative tables.
   - Maximum legibility with optimized font-feature-settings (`cv02`, `cv03`, `cv04`, `cv11`).

### 3.1 Type Scale

- `text-xs` (12px / 16px line-height): Metadata, timestamps, badge labels, form helper text.
- `text-sm` (14px / 20px line-height): Navigation links, button labels, table cells, secondary copy.
- `text-base` (16px / 24px line-height): Standard reading prose and form inputs.
- `text-lg` (18px / 28px line-height): Card titles, lead paragraph openers.
- `text-xl` (20px / 28px line-height): Modal titles, sub-section headers.
- `text-2xl` sm:`text-3xl` (24px - 30px): Section titles, executive dashboard metrics.
- `text-4xl` sm:`text-6xl` (36px - 60px): Hero title and landmark headlines.

---

## 4. Spacing, Containers & Responsive Breakpoints

### 4.1 Responsive Breakpoints
- `sm`: `640px` (Mobile landscape, large phones).
- `md`: `768px` (Tablets portrait; mobile drawer transitions to desktop navigation).
- `lg`: `1024px` (Tablets landscape, desktop screens).
- `xl`: `1280px` (Standard desktop monitors).
- `2xl`: `1536px` (Wide screens).

### 4.2 Content Width Containers (`Container.tsx`)
- `narrow` (`max-w-3xl` / 768px): Focused checkout forms, reading essays, policy copy.
- `default` (`max-w-5xl` / 1024px): Standard catalogues, account details, about page.
- `wide` (`max-w-7xl` / 1280px): Landmark marketing sections, header, footer, product grid.
- `full` (`max-w-[90rem]` / 1440px): High-density back-office dashboards.

---

## 5. Component Inventory & Usage Guide

All primitives reside in `src/components/ui/` and export through `src/components/ui/index.ts`.

### 5.1 Buttons (`Button.tsx`)
```tsx
import { Button } from '@/components/ui';

// Primary
<Button variant="primary" size="md">Order Book</Button>

// Secondary
<Button variant="secondary" size="md">View Portfolio</Button>

// Outline
<Button variant="outline" size="sm">Download PDF</Button>

// Text / Ghost
<Button variant="text">Read Essay &rarr;</Button>

// Loading State (Accessible aria-busy)
<Button isLoading>Processing Payment</Button>
```

### 5.2 Form Inputs & Controls
```tsx
import { Input, Textarea, Select, Checkbox, RadioGroup, FormField } from '@/components/ui';

// Unified FormField with automatic ARIA error linking
<FormField label="Full Name" htmlFor="name" error={errors.name} required>
  <Input id="name" placeholder="Enter your name" />
</FormField>

// Textarea
<Textarea label="Message" placeholder="Provide details..." rows={4} />

// Select
<Select label="Enquiry Type" options={[
  { value: 'GENERAL', label: 'General Message' },
  { value: 'SPEAKING', label: 'Keynote Invitation' },
]} />

// Checkbox
<Checkbox label="Subscribe to The Heritage Dispatch" defaultChecked />

// RadioGroup
<RadioGroup
  name="edition"
  label="Select Edition"
  options={[
    { value: 'digital', label: 'Digital Edition (PDF & ePub)', description: 'Instant delivery' },
    { value: 'hardcover', label: 'Hardcover Volume', description: 'Includes physical shipment' },
  ]}
  selectedValue="digital"
/>
```

### 5.3 Badges & Status Indicators (`Badge.tsx`)
```tsx
import { Badge } from '@/components/ui';

<Badge variant="success">Paid</Badge>
<Badge variant="warning">Processing Fulfilment</Badge>
<Badge variant="destructive">Cancelled</Badge>
<Badge variant="outline">Hardcover</Badge>
```

### 5.4 Section Heading (`SectionHeading.tsx`)
```tsx
import { SectionHeading } from '@/components/ui';

<SectionHeading
  eyebrow="Literary Works"
  title="Publications by Mr Emmanuel"
  description="Transformational volumes crafted to impart clarity, conviction, and divine wisdom."
  align="center"
  size="md"
/>
```

### 5.5 Breadcrumbs (`Breadcrumbs.tsx`)
```tsx
import { Breadcrumbs } from '@/components/ui';

<Breadcrumbs items={[
  { label: 'Books', href: '/books' },
  { label: 'Final Year Chronicles' },
]} />
```

### 5.6 Dividers (`Divider.tsx`)
```tsx
import { Divider } from '@/components/ui';

<Divider variant="gold" />
<Divider label="Or Sign In With" />
```

### 5.7 Empty States (`EmptyState.tsx`)
```tsx
import { EmptyState } from '@/components/ui';

<EmptyState
  title="Your Cart is Empty"
  description="Browse our catalogue to explore available publications."
  actionLabel="Explore Catalogue"
  actionHref="/store"
/>
```

### 5.8 Alerts & Notices (`Alert.tsx`)
```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui';

<Alert variant="warning">
  <AlertTitle>Order Processing</AlertTitle>
  <AlertDescription>Your payment was initialized. Awaiting confirmation.</AlertDescription>
</Alert>
```

### 5.9 Modals & Dialogs (`Modal.tsx`)
```tsx
import { Modal } from '@/components/ui';

<Modal
  isOpen={isModalOpen}
  onClose={() => setModalOpen(false)}
  title="Terms of Digital Download"
  description="Please review usage entitlements before proceeding."
>
  <p className="text-sm text-muted-foreground">Digital files are license-protected...</p>
</Modal>
```

---

## 6. Accessibility & Keyboard Conventions

- **Semantic Landmarks**: Every page uses `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, and `<article>`.
- **Keyboard Navigation**: All interactive elements (buttons, links, inputs, checkboxes, radios, modals) support full Tab, Space, Enter, and Escape navigation.
- **Focus Rings**: Standardized visible focus rings: `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`.
- **Reduced Motion**: All animations and smooth-scrolling behaviors automatically disable when `prefers-reduced-motion: reduce` is detected in the operating system.
- **Color Contrast**: All primary text (`#0B1321` on `#FCFBF9`) and gold badge accents exceed WCAG AA contrast guidelines (4.5:1 for body, 3:1 for large text).
- **Screen Reader Announcements**: Form error messages and notifications use `role="alert"` and `aria-live="polite"`.

---

## 7. Open Design Decisions (Requiring Stakeholder Review)

1. **Programmes Section Visibility**: Managed via `FEATURE_FLAGS.enableProgrammesSection` in `src/lib/constants/index.ts` (currently `false` until confirmed).
2. **Consolidation of Store vs. Books**: Architecture supports separate `/books` and `/store` routes while allowing effortless consolidation if preferred.
3. **Official Photography / Book Imagery**: Placeholder dimensions conform to 3:4 portrait for books and 16:9 for event media.

