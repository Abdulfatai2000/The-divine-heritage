'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { Modal } from '@/components/ui/Modal';
import { Plus, ShieldAlert } from 'lucide-react';
import { AdminRole, ROLE_LABELS } from '@/features/authentication';

export function AdministratorManagement() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<AdminRole>('CONTENT_ADMIN');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch('/api/v1/admin/administrators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to create administrator account.');
        return;
      }

      setSuccessMessage(`Administrator "${fullName}" successfully provisioned.`);
      setFullName('');
      setEmail('');
      setPassword('');
      setRole('CONTENT_ADMIN');
      router.refresh();
      setTimeout(() => {
        setIsOpen(false);
        setSuccessMessage(null);
      }, 1500);
    } catch (err) {
      console.error('Failed to create administrator:', err);
      setErrorMessage('Network error while provisioning administrator.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <Plus className="h-4 w-4" />
        <span>Provision Administrator</span>
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Provision Administrator Account"
        description="Authorized Super Administrator Action. Specify credentials and role permissions for new staff."
      >
        <form onSubmit={handleCreate} className="space-y-4 pt-2">
          {errorMessage && (
            <Alert variant="destructive">
              <AlertTitle>Provisioning Error</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          {successMessage && (
            <Alert variant="info">
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>{successMessage}</AlertDescription>
            </Alert>
          )}

          <Input
            label="Full Name"
            placeholder="e.g. Samuel Adekunle"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <Input
            label="Administrator Email"
            type="email"
            placeholder="e.g. samuel@thedivineheritage.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Initial Access Key (min 10 characters)"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Select
            label="Administrative Role"
            value={role}
            onChange={(e) => setRole(e.target.value as AdminRole)}
            options={[
              { value: 'SUPER_ADMIN', label: 'Super Administrator (Full System Authority)' },
              { value: 'ADMIN', label: 'Administrator (Operations & Management)' },
              { value: 'EDITOR', label: 'Editor (Content & Publications)' },
              { value: 'ORDER_MANAGER', label: 'Order & Fulfilment Manager (Store & Shipments)' },
              { value: 'SUPPORT', label: 'Support Specialist (Enquiries & Customers)' },
              { value: 'CONTENT_ADMIN', label: 'Content Administrator (CMS & Editorial)' },
              { value: 'STORE_ADMIN', label: 'Store Administrator (Products & Orders)' },
              { value: 'SUPPORT_ADMIN', label: 'Support Administrator (Customer Enquiries)' },
            ]}
          />

          <div className="rounded-lg border border-border/60 bg-muted/40 p-3 text-xs text-muted-foreground flex gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
            <p>
              Assigning <strong>{ROLE_LABELS[role]}</strong> grants access according to the system RBAC matrix. Actions are logged to the immutable audit ledger.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isLoading}>
              {isLoading ? 'Provisioning...' : 'Confirm Provisioning'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

