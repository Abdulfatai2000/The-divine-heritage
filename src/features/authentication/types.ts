import { AdminRole } from './permissions';

export * from './permissions';

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  status: string;
  lastLoginAt: Date | null;
}

export interface AuthSession {
  user: AdminUser;
  expiresAt: Date;
  sessionToken: string;
}

export interface LoginResult {
  success: boolean;
  user?: AdminUser;
  sessionToken?: string;
  error?: string;
  isLocked?: boolean;
}

export interface PasswordResetRequestResult {
  success: boolean;
  message: string;
  debugToken?: string; // Only returned in development/testing for inspection
}

export interface PasswordResetExecutionResult {
  success: boolean;
  message?: string;
  error?: string;
}
