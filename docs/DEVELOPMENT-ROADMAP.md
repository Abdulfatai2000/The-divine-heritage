# DEVELOPMENT ROADMAP — THE DIVINE HERITAGE

## Phase 1: Architectural Foundation (Current Milestone)
- [x] Workspace inspection and repository structure setup.
- [x] Next.js App Router, TypeScript, Tailwind CSS, and PostCSS configuration.
- [x] Brand design tokens (Heritage Gold, Navy, Cream) and typography setup.
- [x] Documentation suite: Architecture, Database Design, API Docs, Environment Setup, Agent Guidelines.
- [x] Environment variable schema validation with Zod.
- [x] Modular database abstractions, payment interfaces, email wrappers, and storage contracts.
- [x] Verification checks: lint, typecheck, tests, and production build.

---

## Phase 2: Public Brand Showcase & Content Modules
- [ ] Implement global navigation (header, mobile drawer, footer) with brand aesthetics.
- [ ] Build Home page hero, brand intro, key initiatives, and social proof.
- [ ] Build `/about` page (Mr Emmanuel's biography, vision, philosophy, and milestones).
- [ ] Build `/portfolio` and `/achievements` showcase.
- [ ] Build `/writing` thought leadership engine (articles, categories, reading time).
- [ ] Build `/programmes` (overview, curricula, registration CTA).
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
