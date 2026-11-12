# DEVELOPMENT ROADMAP — THE DIVINE HERITAGE

## Phase 0: Project Setup & Architectural Foundation (Completed)
- [x] Workspace inspection and repository structure setup.
- [x] Next.js 15 App Router, React 19, TypeScript strict mode, and Tailwind CSS setup.
- [x] Documentation suite: PRD v1.0, Architecture, Database Design, API Docs, Environment Setup, Agent Guidelines.
- [x] Environment variable schema validation with Zod (`src/lib/config/env.ts`).
- [x] Modular database DAL abstraction, Paystack and Brevo service wrappers, and storage contracts.
- [x] Anti-mock / authenticity audit: Cleaned simulated citations, claims, and quotes into pending placeholders.
- [x] Verification checks: ESLint, TypeScript typecheck, Vitest, and production build passing.

---

## Phase 1: Brand Design System & UI Foundation (Completed — Current State)
- [x] Central Design Token system (`src/styles/tokens.ts`): Colors, Typography, Spacing, Shadows, Radii, Breakpoints, Transitions.
- [x] Reusable UI Component Library (`src/components/ui/`):
  - [x] Buttons (primary, secondary, outline, text, ghost with loading/aria-busy).
  - [x] Navigation links (`NavLink` with active route detection).
  - [x] Form inputs & controls (`Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`).
  - [x] Form wrappers (`FormField`, `Label`, `ErrorMessage` with alert roles).
  - [x] Containers & Layout wrappers (`Container`, `Card`).
  - [x] Badges & status indicators (`Badge` with success, warning, destructive, outline).
  - [x] Section Headings (`SectionHeading` with eyebrow, title, and description).
  - [x] Breadcrumbs (`Breadcrumbs` with accessible navigation markup).
  - [x] Dividers (`Divider` with gold accent and centered label support).
  - [x] Skeletons & Spinners (`Skeleton`, `Spinner`).
  - [x] Empty States (`EmptyState` with action buttons).
  - [x] Alerts & Notifications (`Alert`, `AlertTitle`, `AlertDescription`).
  - [x] Modal / Dialog foundation (`Modal` with focus trap and Escape handler).
- [x] Responsive Global Shell:
  - [x] Public Header (`src/components/layout/Header.tsx`) with brand logo, desktop nav, and interactive mobile drawer.
  - [x] Public Footer (`src/components/layout/Footer.tsx`) with dynamic active nav links and legal policy anchors.
  - [x] Configurable navigation: `FEATURE_FLAGS.enableProgrammesSection` to toggle unconfirmed sections.
- [x] Accessibility & Reduced Motion:
  - [x] Semantic HTML landmarks across layout and UI components.
  - [x] Standardized visible focus rings (`focus-visible:ring-2 focus-visible:ring-primary`).
  - [x] Reduced-motion media query support in global styles.
- [x] Testing: 30 Vitest tests passing across 6 suites verifying component markup and utilities.
- [x] Documentation: `docs/DESIGN-SYSTEM.md` created with usage guidelines and token mapping.

---

## Phase 2: Public Brand Showcase & Content Modules (Awaiting Stakeholder Approval)
- [ ] Implement Home page hero, brand intro, key initiatives, and social proof.
- [ ] Build `/about` page (Mr Emmanuel's biography, vision, philosophy, and milestones).
- [ ] Build `/portfolio` and `/achievements` showcase.
- [ ] Build `/writing` thought leadership engine (articles, categories, reading time).
- [ ] Build `/programmes` (overview, curricula, registration CTA if confirmed).
- [ ] Build `/contact` form with Brevo email notifications and inquiry routing.

---

## Phase 3: E-Commerce Catalogue, Cart & Checkout Engine
- [ ] Build `/books` author showcase (physical vs. digital edition selector).
- [ ] Build `/store` full catalogue with filtering, search, and sorting.
- [ ] Build Client/Server cart state machine with persistence.
- [ ] Build multi-step `/checkout` with server-side price recalculation.
- [ ] Implement Paystack payment gateway (inline popup + redirect fallback).
- [ ] Implement Paystack signature-verified webhook handler with idempotency.

---

## Phase 4: Order Management, Digital Delivery & Fulfilment
- [ ] Post-purchase order confirmation screen (`/order/[id]`).
- [ ] Secure digital download engine (`/api/v1/downloads/[token]`) with signed temporary URLs.
- [ ] Physical order fulfilment pipeline and shipment tracking integration.
- [ ] Automated transactional emails via Brevo (order receipt, download links, dispatch notice).
- [ ] Discount code application and redemption tracking.

---

## Phase 5: Back-Office Admin Portal & Security Hardening
- [ ] Admin authentication and session management.
- [ ] Executive dashboard (sales volume, conversion, recent orders, inventory alerts).
- [ ] Product catalogue & inventory management CRUD.
- [ ] Content management system (CMS) for editorial pieces, portfolio, and notices.
- [ ] Newsletter subscriber list management and export.
- [ ] Inquiry inbox and response tracker.
- [ ] System audit logs and email delivery logs.

---

## Phase 6: Final Hardening, SEO & Launch
- [ ] End-to-end testing suite (Playwright / Cypress).
- [ ] Lighthouse performance audit & image optimization tuning.
- [ ] Security penetration checks and rate limiting validation.
- [ ] Domain setup, DNS, SSL, and production deployment.
