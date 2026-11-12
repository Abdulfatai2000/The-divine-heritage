# AGENTS.md — Engineering Guidelines for THE DIVINE HERITAGE

Welcome to **THE DIVINE HERITAGE** development workspace. All AI coding agents and human engineers must adhere strictly to the engineering rules and architectural standards outlined below.

---

## 1. Core Engineering Principles

1. **Strict TypeScript at all times**:
   - Never use `any` unless absolutely forced by an untyped 3rd-party library (and then, isolate it with an explicit wrapper).
   - Define domain interfaces in `@/types` and feature-specific types in the corresponding `@/features/<feature>/types.ts`.
   - Prefer type-safe zod schemas for all runtime validations.

2. **Server-Side Security & Zero Trust**:
   - **Never expose server secrets**: Keep `PAYSTACK_SECRET_KEY`, `BREVO_API_KEY`, `DATABASE_URL`, `AUTH_SECRET`, and cloud storage secret keys strictly on the server.
   - **Validate all untrusted input**: Validate all route handlers, server actions, and URL parameters with `zod`.
   - **Enforce authentication and role permissions on the server**: Never rely on client-side route guards or hidden UI elements for access control.
   - **Never trust client-submitted payment amounts**: Calculate product prices, shipping fees, tax, and discounts entirely on the server using verified database records.
   - **Verify Paystack payments server-side**: Confirm transaction status, amount, and currency via the Paystack Verification API before fulfilling any order or delivering digital downloads.
   - **Make webhook handling idempotent**: Ensure Paystack and Brevo webhooks can be received multiple times without duplicating order fulfilment, double-crediting balances, or creating redundant records.
   - **Protect digital assets**: Digital books, files, and premium assets must never be publicly accessible. Serve them only via temporary, signed URLs generated after verifying purchase entitlements.

3. **Code Quality & Architecture**:
   - **Feature Boundaries**: Keep business logic in `@/features/<feature>/` separated from presentation components in `@/components/`.
   - **Modular Data Access**: Keep database logic cleanly abstracted in `@/lib/database/` so that changing or confirming the database provider / ORM does not break feature logic.
   - **No Fake Production Data**: Do not invent fake reviews, fake customer testimonials, fictitious achievements, or fake successful payment mocks in production-facing code.
   - **No Unused Placeholders or Broken Imports**: Every created file and module must export valid, compilable code. Never leave broken imports or dangling files.
   - **Avoid Unnecessary Dependencies**: Use native Next.js, React, and standard browser/Node APIs whenever possible before introducing external npm libraries.

4. **UI & Accessibility**:
   - Follow the established design system tokens in `tailwind.config.ts` and `src/app/globals.css`.
   - Brand aesthetic: Premium, timeless, dignified personal-brand aesthetic reflecting Mr Emmanuel's ministry, leadership, authorship, and platform.
   - Ensure responsive layouts across mobile, tablet, and desktop breakpoints.
   - Maintain semantic HTML elements (`header`, `main`, `nav`, `footer`, `section`, `article`, `button`) and accessible ARIA attributes.

5. **Verification Protocol**:
   - Always run the following verification checks after completing meaningful changes:
     - `npm run lint`
     - `npm run typecheck`
     - `npm run test`
     - `npm run build`
   - Never claim a check has passed without running it.

---

## 2. Directory Structure Conventions

- `src/app/(public)/`: Publicly accessible pages (Home, About, Books, Store, Portfolio, Contact, Checkout, etc.).
- `src/app/admin/`: Administrator portal and back-office management routes.
- `src/app/api/v1/`: Versioned API endpoints and webhook handlers.
- `src/components/ui/`: Atomic, reusable UI primitives (Buttons, Inputs, Badges, Modals, Cards).
- `src/components/layout/`: Global layout components (Header, Footer, MobileNav, AdminSidebar).
- `src/features/<feature>/`: Feature-specific domain logic, services, queries, mutations, and localized components.
- `src/lib/`: Core cross-cutting utilities (config, security, validations, payments, email, storage).
- `docs/`: Canonical project specifications, database design, API docs, and architecture manuals.
- `database/`: Migration scripts, seed definitions, and schema documentation.
- `tests/`: Automated unit, integration, and end-to-end tests.

---

## 3. Communication & Change Discipline

- Before adding major packages, verify compatibility with React 19 and Next.js 15.
- Before modifying database schemas, update `docs/DATABASE-DESIGN.md`.
- Preserve existing code comments and architectural notes.
