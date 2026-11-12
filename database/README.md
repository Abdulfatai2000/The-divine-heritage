# DATABASE MODULE — THE DIVINE HERITAGE

## 1. Overview

This directory houses database migration files, initial seed datasets, and schema definitions for THE DIVINE HERITAGE.

The target relational engine is **PostgreSQL**.
To prevent lock-in to an unconfirmed hosting provider (Neon, Supabase, AWS RDS, Railway) or specific ORM (Prisma, Drizzle, Kysely), the initial architecture maintains a modular database adapter interface in `src/lib/database/`.

---

## 2. Directory Structure

- `migrations/`: Version-controlled SQL migration scripts or ORM migration records.
- `seeds/`: Initial data fixtures for development, testing, and initial setup (default site settings, category seeds).
- `README.md`: This documentation guide.

---

## 3. Pending Confirmation

Before creating production schema migrations:
1. Confirm PostgreSQL host / provider.
2. Confirm ORM / Query Builder preference (e.g. Drizzle ORM vs. Prisma vs. Kysely).
3. Confirm currency handling and multi-currency requirements (default: NGN / Kobo minor units).
