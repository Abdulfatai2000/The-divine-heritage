# SYSTEM ARCHITECTURE — THE DIVINE HERITAGE

## 1. Architectural Overview

THE DIVINE HERITAGE platform is a high-performance, modular full-stack application built using **Next.js (App Router)** and **TypeScript**. It serves two primary business objectives:
1. **Premium Personal-Brand Showcase**: Exhibiting Mr Emmanuel's visionary leadership, literary works, ministerial portfolio, speaking engagements, achievements, and thought leadership.
2. **E-Commerce & Digital Delivery Engine**: Securely processing sales of physical books, digital publications (PDF/EPUB), programmes, and merchandise with server-side validation, Paystack integration, and Brevo communications.

```
                     +---------------------------------------+
                     |         Browser / Client Devices      |
                     +---------------------------------------+
                                         |
                                         v
                     +---------------------------------------+
                     |         Next.js App Router (Edge)     |
                     |  - Middleware (Auth & Rate Limit)     |
                     |  - (public) Route Groups              |
                     |  - admin Route Groups                 |
                     |  - api/v1 Endpoints                   |
                     +---------------------------------------+
                                         |
                     +---------------------------------------+
                     |         Domain Features Layer         |
                     |  - authentication                     |
                     |  - products & catalogue               |
                     |  - cart & checkout                    |
                     |  - orders & fulfilment                |
                     |  - payments (Paystack)                |
                     |  - digital-delivery                   |
                     |  - newsletter & enquiries (Brevo)     |
                     +---------------------------------------+
                                         |
             +---------------------------+---------------------------+
             |                           |                           |
             v                           v                           v
+-------------------------+ +-------------------------+ +-------------------------+
| Modular Database Layer  | |    External Providers   | | Object Storage (Assets) |
| - PostgreSQL Engine     | | - Paystack (Payments)   | | - Cloudflare R2 / S3    |
| - Abstracted Repository | | - Brevo (Transactional) | | - Signed expirable URLs |
+-------------------------+ +-------------------------+ +-------------------------+
```

---

## 2. Directory Architecture & Layer Responsibilities

### 2.1 Public Routing (`src/app/(public)`)
- Grouped route folder containing customer-facing layouts and pages.
- Server-side rendered (SSR) or Static Site Generated (SSG) for maximum SEO and Core Web Vitals performance.
- Routes:
  - `/` (Home): Hero, personal profile, featured works, testimonials, newsletter callout.
  - `/about`: Biography, vision, philosophy, milestones.
  - `/portfolio`: Speaking engagements, ministerial milestones, initiatives.
  - `/books`: Dedicated author showcase for physical and digital books.
  - `/store`: Complete catalogue (merchandise, study guides, media).
  - `/programmes`: Leadership, mentorship, and training programmes.
  - `/achievements`: Recognition, honours, publications, and impact reports.
  - `/writing`: Articles, essays, and thought leadership.
  - `/contact`: Official contact forms and booking enquiries.
  - `/cart`: Interactive cart management.
  - `/checkout`: Multi-step checkout with server price verification.
  - `/order/[id]`: Post-purchase confirmation, tracking, and secure digital downloads.
  - `/policies`: Terms of Service, Privacy Policy, Shipping & Return Policy.

### 2.2 Admin Portal (`src/app/admin`)
- Isolated management portal protected by server-side session authentication.
- Modules:
  - `/admin/login`, `/admin/forgot-password`, `/admin/reset-password`
  - `/admin/dashboard`: Metrics overview (revenue, order counts, new subscribers).
  - `/admin/products` & `/admin/categories`: Catalogue and inventory control.
  - `/admin/orders`: Fulfilment workflow, payment verification, shipment dispatch.
  - `/admin/discounts`: Coupon code generation, percentage/fixed discounts, usage rules.
  - `/admin/customers`: Customer directory, purchase histories, and contact records.
  - `/admin/content`: CMS for page content, hero banners, and notices.
  - `/admin/portfolio`, `/admin/achievements`, `/admin/writing`, `/admin/programmes`: Media and editorial entries.
  - `/admin/newsletter` & `/admin/enquiries`: Subscriber sync and contact form inbox.
  - `/admin/administrators`: Role-based access control (RBAC).
  - `/admin/settings`: Store configuration, currency symbols, shipping zones.

### 2.3 Feature Modules (`src/features/*`)
Each feature module encapsulates its own domain model:
- `services/`: Business logic, calculations, orchestration.
- `types.ts`: Domain models and schemas.
- `components/`: Feature-specific UI components.
- `queries/` & `mutations/`: Data retrieval and persistence functions.

### 2.4 Infrastructure & Shared Libraries (`src/lib/*`)
- `config/`: Validated environment variables (Zod-driven).
- `constants/`: Shared enums, design tokens, route paths.
- `database/`: Abstracted repository interfaces, query builders, and connection handling.
- `payments/`: Paystack payment initialization, verification, and webhook handlers.
- `email/`: Brevo API client for transactional templates and newsletter list synchronisation.
- `storage/`: Signed URL generator for protected digital product downloads.
- `security/`: Password hashing, token validation, CSRF, and rate limiting.
- `validations/`: Zod schemas for user input and API payloads.

---

## 3. Security Architecture

1. **Zero-Trust Pricing**:
   - The client never passes the final payable sum to the payment gateway.
   - The server re-computes `subtotal`, validates discount coupon validity, checks item stock, applies shipping charges, and initializes the Paystack transaction using the verified total in minor currency units (Kobo for NGN).

2. **Paystack Webhook & Payment Reconciliation**:
   - Webhook payloads are verified against `PAYSTACK_WEBHOOK_SECRET` using HMAC SHA512 signatures.
   - Handlers are strictly idempotent: processing the same event ID or transaction reference multiple times will never duplicate orders or trigger double fulfilment.

3. **Digital Asset Protection**:
   - Raw digital files (ePub, PDF, MP3) are stored in private storage (e.g., S3/R2) with public read disabled.
   - When a customer purchases a digital product, a `DownloadEntitlement` record is generated with a limited download count and expiry window.
   - Download requests go through `/api/v1/downloads/[token]`, which checks entitlement validity before redirecting to a time-limited signed URL.
