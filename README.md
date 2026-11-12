# THE DIVINE HERITAGE

> Premium personal-brand and curated e-commerce platform for **Mr Emmanuel**.

---

## 1. Project Overview

**THE DIVINE HERITAGE** is a bespoke web platform uniting Mr Emmanuel's ministerial legacy, leadership thought-pieces, literary works, and an e-commerce engine for physical books, digital publications, and mentorship programmes.

Built with:
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS & PostCSS
- **Database:** PostgreSQL (Abstracted data access layer pending provider selection)
- **Payments:** Paystack (Server-verified checkout & idempotent webhooks)
- **Communications:** Brevo (Transactional email receipts & newsletter synchronisation)
- **Asset Storage:** Private Object Storage (Tokenized expirable download links)

---

## 2. Directory Architecture

```text
THE-DIVINE-HERITAGE/
│
├── public/                 # Static assets (images, icons, fonts)
├── docs/                   # Architectural blueprints & specifications
│   ├── PRD.md              # Product Requirements Document
│   ├── DEVELOPMENT-SRS.md  # Software Requirements Specification
│   ├── ARCHITECTURE.md     # System Architecture & Flow
│   ├── DATABASE-DESIGN.md  # PostgreSQL Schema & Data Access Layer
│   ├── API-DOCUMENTATION.md# v1 API & Webhook Contracts
│   ├── ENVIRONMENT-SETUP.md# Local & Production Setup Guide
│   └── DEVELOPMENT-ROADMAP.md # Implementation Phases
│
├── src/
│   ├── app/
│   │   ├── (public)/       # Public storefront, author portfolio, checkout
│   │   ├── admin/          # Back-office administration portal
│   │   ├── api/v1/         # Endpoints for checkout, payments, webhooks, downloads
│   │   ├── globals.css     # Design tokens & CSS variables
│   │   ├── layout.tsx      # Root application layout
│   │   ├── loading.tsx     # Root loading fallback
│   │   ├── error.tsx       # Root error boundary
│   │   └── not-found.tsx   # Custom 404 page
│   │
│   ├── components/
│   │   ├── ui/             # Reusable UI primitives (Button, Input, Card, Badge)
│   │   ├── layout/         # Header, Footer
│   │   └── admin/          # AdminSidebar, Back-office widgets
│   │
│   ├── features/           # Domain feature modules (Auth, Products, Cart, Orders, etc.)
│   ├── lib/                # Config, constants, validations, database, payments, email
│   ├── types/              # Central TypeScript domain interfaces
│   └── middleware.ts       # Route security & session guards
│
├── database/               # Migrations, seeds, and schema records
├── tests/                  # Unit, integration, and e-commerce tests
├── AGENTS.md               # Core engineering guidelines and standards
└── .env.example            # Environment variable template
```

---

## 3. Getting Started

### Prerequisites
- Node.js `v20+` or `v22+` / `v24+`
- npm `v10+`

### Installation
```bash
git clone <repository-url>
cd The-divine-heritage
npm install
```

### Environment Configuration
```bash
cp .env.example .env.local
```
Configure your keys in `.env.local`. See [docs/ENVIRONMENT-SETUP.md](docs/ENVIRONMENT-SETUP.md) for full descriptions.

### Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 4. Quality & Verification Checks

```bash
# Run ESLint
npm run lint

# Run TypeScript typecheck
npm run typecheck

# Run Vitest unit tests
npm run test

# Run Next.js production build
npm run build
```

---

## 5. Development Guidelines
All engineers and AI assistants must follow the principles in [AGENTS.md](AGENTS.md):
- Never expose server secrets to client components.
- Zero-trust pricing: Always calculate product prices and discounts on the server.
- Idempotent webhook handling for Paystack transactions.
- Never commit actual production credentials or fake data.
