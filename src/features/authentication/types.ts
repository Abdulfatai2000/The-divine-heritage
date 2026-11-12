export type AdminRole = 'SUPER_ADMIN' | 'EDITOR' | 'FULFILMENT_STAFF';

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  isActive: boolean;
}

export interface AuthSession {
  user: AdminUser;
  expiresAt: string;
  sessionToken: string;
}
