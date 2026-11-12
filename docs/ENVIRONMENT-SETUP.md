# ENVIRONMENT SETUP GUIDE — THE DIVINE HERITAGE

## 1. Prerequisites

Before setting up the project locally, verify the following are installed:
- **Node.js**: `v20.x` or `v22.x` / `v24.x` (LTS or current)
- **Package Manager**: `npm` (v10+), `pnpm`, or `yarn`
- **Git**: Installed and configured
- **PostgreSQL**: Local instance or remote provider (e.g., Supabase, Neon)

---

## 2. Installation & Quick Start

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd The-divine-heritage
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and configure:
   - `NEXT_PUBLIC_APP_URL`
   - `DATABASE_URL` (PostgreSQL connection string)
   - `AUTH_SECRET` (Generate using `openssl rand -base64 32`)
   - `PAYSTACK_SECRET_KEY` & `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` (from Paystack Dashboard)
   - `PAYSTACK_WEBHOOK_SECRET`
   - `BREVO_API_KEY` (from Brevo Dashboard)
   - Storage provider configuration (S3 / Cloudflare R2)

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 3. Running Verification & Quality Checks

- **Linting**:
  ```bash
  npm run lint
  ```
- **Type Checking**:
  ```bash
  npm run typecheck
  ```
- **Automated Tests**:
  ```bash
  npm run test
  ```
- **Production Build**:
  ```bash
  npm run build
  ```

---

## 4. Production Deployment Checklist

1. Confirm PostgreSQL provider (Neon, Supabase, or AWS RDS).
2. Confirm Object Storage provider for digital asset delivery (Cloudflare R2 or AWS S3).
3. Set production environment variables in your hosting provider (Vercel, Railway, or AWS).
4. Configure Paystack production webhooks pointing to: `https://<your-domain>/api/v1/webhooks/paystack`.
5. Configure Brevo sender authentication (SPF/DKIM on custom domain).
