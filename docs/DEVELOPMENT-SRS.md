# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

> **Status:** PENDING USER UPLOAD / DOCUMENT INSERTION  
> **Target File Location:** `docs/DEVELOPMENT-SRS.md`  
> **Platform:** THE DIVINE HERITAGE — Premium Personal-Brand & E-Commerce Platform for Mr Emmanuel

---

## Notice to Project Maintainers

This file is the designated location for the official **Development Software Requirements Specification (SRS)** for THE DIVINE HERITAGE.

To update this document:
1. Paste the complete, approved Development SRS into this file (`docs/DEVELOPMENT-SRS.md`).
2. Ensure technical specifications, API contracts, security thresholds, and performance constraints are documented here.

---

## Technical Specifications & Functional Scope Outline

1. **System Actors & Permissions**:
   - `GUEST`: Unauthenticated browsing, cart management, checkout initiation, enquiry submission, newsletter subscription.
   - `CUSTOMER`: Order history tracking, secure digital download access via tokenized URLs.
   - `ADMINISTRATOR`: Full administrative control over products, orders, content, media, subscribers, and team permissions.
   - `EDITOR`: Content publishing (articles, portfolio, achievements) without financial or order access.

2. **Functional Requirements**:
   - **Catalogue & Inventory**: Support for physical books, digital books (EPUB, PDF, audio files), merchandise, and programmes.
   - **Cart & Server-side Checkout**: Session-persisted cart with server-side price calculation and discount evaluation.
   - **Paystack Payment Gateway**: Verification flow with signature-validated webhooks and idempotency keys.
   - **Brevo Email Service**: Transactional receipts, digital delivery emails, admin order alerts, double-opt-in newsletter.
   - **Digital Delivery Engine**: Expirable, signed one-time download tokens with download count caps.
   - **Admin Back-Office**: Content management, order state machine, analytics overview, settings editor.

3. **Non-Functional Requirements**:
   - **Performance**: Lighthouse score >= 90; Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).
   - **Security**: Strict CSP, sanitized input, CSRF defense, rate limiting on sensitive routes, server-verified payments.
   - **Accessibility**: WCAG 2.1 AA compliance across public storefront and customer flows.
