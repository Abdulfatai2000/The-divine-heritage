'use client';

import React, { useState } from 'react';
import { AdministratorRecord } from '@/lib/database/schema';
import { AdminRole, ROLE_LABELS } from '@/features/authentication';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  UserCheck,
  Shield,
  Trash2,
  Lock,
  Unlock,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from 'lucide-react';

interface AdministratorDirectoryTableProps {
  initialAdministrators: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    status: string;
    lastLoginAt: Date | null;
    createdAt: Date;
  }[];
  currentUserId?: string;
}

export function AdministratorDirectoryTable({
  initialAdministrators,
  currentUserId,
}: AdministratorDirectoryTableProps) {
  const [admins, setAdmins] = useState(initialAdministrators);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggleStatus = async (adminId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      const res = await fetch('/api/v1/admin/administrators', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: adminId, status: nextStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        setAdmins((prev) =>
          prev.map((a) => (a.id === adminId ? { ...a, status: nextStatus } : a))
        );
        setFeedback(`Account status updated to ${nextStatus}.`);
        setTimeout(() => setFeedback(null), 3000);
      } else {
        alert(data.error || 'Failed to update status');
      }
    } catch {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (adminId: string, email: string) => {
    if (!confirm(`Are you certain you wish to revoke administrative access for ${email}?`)) return;
    try {
      const res = await fetch(`/api/v1/admin/administrators?id=${adminId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (res.ok) {
        setAdmins((prev) => prev.filter((a) => a.id !== adminId));
        setFeedback(`Administrator ${email} revoked.`);
        setTimeout(() => setFeedback(null), 3000);
      } else {
        alert(data.error || 'Failed to delete administrator');
      }
    } catch {
      alert('Failed to delete administrator');
    }
  };

  return (
    <div className="space-y-4">
      {feedback && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-600 dark:text-emerald-400 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{feedback}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="font-bold">
            &times;
          </button>
        </div>
      )}

      <Card className="border border-border/80">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Authorized Personnel Directory</CardTitle>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {admins.length} Staff {admins.length === 1 ? 'Record' : 'Records'}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-2.5 px-4">Administrator</th>
                  <th className="py-2.5 px-4">Assigned Role</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Last Authenticated</th>
                  <th className="py-2.5 px-4">Provisioned</th>
                  <th className="py-2.5 px-4 text-right">Access Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-muted/20 transition-colors">
                    {/* Administrator */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground flex items-center gap-1.5">
                        <span>{admin.fullName}</span>
                        {admin.id === currentUserId && (
                          <Badge variant="outline" className="text-[9px] py-0">
                            You
                          </Badge>
                        )}
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground">{admin.email}</div>
                    </td>

                    {/* Role */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={admin.role === 'SUPER_ADMIN' ? 'default' : 'outline'}
                        className="font-mono text-[10px]"
                      >
                        {ROLE_LABELS[admin.role as AdminRole] || admin.role}
                      </Badge>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-medium ${
                          admin.status === 'ACTIVE'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-500'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            admin.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        {admin.status}
                      </span>
                    </td>

                    {/* Last Login */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {admin.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleString() : 'Never'}
                    </td>

                    {/* Created Date */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(admin.createdAt).toLocaleDateString()}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      {admin.id !== currentUserId ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleStatus(admin.id, admin.status)}
                            className="h-7 px-2 text-xs"
                          >
                            {admin.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(admin.id, admin.email)}
                            className="h-7 w-7 p-0 hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500"
                            title="Revoke Administrator"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted-foreground italic font-mono pr-2">
                          Active Session
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
