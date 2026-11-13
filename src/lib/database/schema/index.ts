import {
  pgTable,
  uuid,
  varchar,
  integer,
  timestamp,
  jsonb,
  index,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

/**
 * Administrators Table
 * Stores authorized staff members with role-based access control.
 */
export const administrators = pgTable(
  'administrators',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    fullName: varchar('full_name', { length: 150 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
    role: varchar('role', { length: 50 }).notNull().default('SUPER_ADMIN'),
    status: varchar('status', { length: 50 }).notNull().default('ACTIVE'),
    failedLoginAttempts: integer('failed_login_attempts').notNull().default(0),
    lockedUntil: timestamp('locked_until', { withTimezone: true }),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_administrators_email').on(table.email),
    index('idx_administrators_role').on(table.role),
    index('idx_administrators_status').on(table.status),
  ]
);

/**
 * Sessions Table
 * Stores cryptographically hashed session tokens for authenticated administrators.
 * Raw tokens are never stored in the database.
 */
export const sessions = pgTable(
  'sessions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    administratorId: uuid('administrator_id')
      .notNull()
      .references(() => administrators.id, { onDelete: 'cascade' }),
    tokenHash: varchar('token_hash', { length: 255 }).notNull().unique(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_sessions_token_hash').on(table.tokenHash),
    index('idx_sessions_admin_id').on(table.administratorId),
    index('idx_sessions_expires_at').on(table.expiresAt),
  ]
);

/**
 * Password Reset Tokens Table
 * Stores single-use, time-limited hashed tokens for password recovery.
 */
export const passwordResetTokens = pgTable(
  'password_reset_tokens',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    administratorId: uuid('administrator_id')
      .notNull()
      .references(() => administrators.id, { onDelete: 'cascade' }),
    tokenHash: varchar('token_hash', { length: 255 }).notNull().unique(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    usedAt: timestamp('used_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_password_reset_token_hash').on(table.tokenHash),
    index('idx_password_reset_admin_id').on(table.administratorId),
    index('idx_password_reset_expires_at').on(table.expiresAt),
  ]
);

/**
 * Audit Logs Table
 * Immutable ledger of sensitive administrative operations.
 */
export const auditLogs = pgTable(
  'audit_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    administratorId: uuid('administrator_id').references(() => administrators.id, {
      onDelete: 'set null',
    }),
    action: varchar('action', { length: 100 }).notNull(),
    resource: varchar('resource', { length: 100 }).notNull(),
    resourceId: varchar('resource_id', { length: 255 }),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_audit_logs_admin_id').on(table.administratorId),
    index('idx_audit_logs_action').on(table.action),
    index('idx_audit_logs_created_at').on(table.createdAt),
  ]
);

/**
 * Drizzle ORM Relations
 */
export const administratorsRelations = relations(administrators, ({ many }) => ({
  sessions: many(sessions),
  passwordResetTokens: many(passwordResetTokens),
  auditLogs: many(auditLogs),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  administrator: one(administrators, {
    fields: [sessions.administratorId],
    references: [administrators.id],
  }),
}));

export const passwordResetTokensRelations = relations(passwordResetTokens, ({ one }) => ({
  administrator: one(administrators, {
    fields: [passwordResetTokens.administratorId],
    references: [administrators.id],
  }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  administrator: one(administrators, {
    fields: [auditLogs.administratorId],
    references: [administrators.id],
  }),
}));

/**
 * Schema Inferred Types
 */
export type AdministratorRecord = typeof administrators.$inferSelect;
export type NewAdministratorRecord = typeof administrators.$inferInsert;

export type SessionRecord = typeof sessions.$inferSelect;
export type NewSessionRecord = typeof sessions.$inferInsert;

export type PasswordResetTokenRecord = typeof passwordResetTokens.$inferSelect;
export type NewPasswordResetTokenRecord = typeof passwordResetTokens.$inferInsert;

export type AuditLogRecord = typeof auditLogs.$inferSelect;
export type NewAuditLogRecord = typeof auditLogs.$inferInsert;

