'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Modal } from '@/components/ui/Modal';
import {
  ShieldAlert,
  Search,
  Download,
  Filter,
  Clock,
  User,
  Activity,
  FileText,
  KeyRound,
  CheckCircle2,
  Code,
} from 'lucide-react';

export interface AuditLogItem {
  id: string;
  administratorId: string | null;
  administratorEmail?: string;
  action: string;
  resource: string;
  resourceId: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date | string;
}

interface AuditLogsManagementTableProps {
  initialLogs: AuditLogItem[];
}

export function AuditLogsManagementTable({ initialLogs }: AuditLogsManagementTableProps) {
  const [logs] = useState<AuditLogItem[]>(initialLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);

  // Filter logic
  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.administratorId && log.administratorId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (log.administratorEmail && log.administratorEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (log.resourceId && log.resourceId.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (categoryFilter === 'ALL') return true;
    if (categoryFilter === 'AUTH') {
      return log.action.includes('ADMIN') || log.action.includes('LOGIN') || log.action.includes('PASSWORD');
    }
    if (categoryFilter === 'ORDERS') {
      return log.action.includes('ORDER') || log.action.includes('REFUND') || log.action.includes('DISCOUNT');
    }
    if (categoryFilter === 'ASSETS') {
      return log.action.includes('TOKEN') || log.action.includes('CATALOG') || log.resource.includes('asset');
    }
    if (categoryFilter === 'SYSTEM') {
      return log.action.includes('SYSTEM') || log.resource === 'system';
    }

    return true;
  });

  const handleExportCSV = () => {
    const headers = ['Log ID', 'Timestamp', 'Administrator', 'Action', 'Resource', 'Resource ID', 'Metadata'];
    const rows = filteredLogs.map((log) => [
      log.id,
      new Date(log.createdAt).toISOString(),
      log.administratorEmail || log.administratorId || 'System',
      log.action,
      log.resource,
      log.resourceId || '',
      log.metadata ? JSON.stringify(log.metadata).replace(/"/g, '""') : '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => `"${e.join('","')}"`)].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `tdh-audit-trail-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getActionBadgeVariant = (action: string) => {
    if (action.includes('DELETE') || action.includes('REVOKE') || action.includes('SUSPEND')) {
      return 'destructive';
    }
    if (action.includes('CREATED') || action.includes('LOGIN') || action.includes('TOKEN')) {
      return 'default';
    }
    if (action.includes('STATUS') || action.includes('FULFILLED')) {
      return 'secondary';
    }
    return 'outline';
  };

  return (
    <div className="space-y-4">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="border border-border/80">
          <CardContent className="pt-4 pb-4">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
              Total Log Entries
            </span>
            <div className="text-xl font-bold font-serif text-foreground mt-1">{logs.length}</div>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardContent className="pt-4 pb-4">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
              Auth & Security
            </span>
            <div className="text-xl font-bold font-serif text-foreground mt-1">
              {logs.filter((l) => l.action.includes('ADMIN') || l.action.includes('LOGIN')).length}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardContent className="pt-4 pb-4">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
              Store & Fulfillment
            </span>
            <div className="text-xl font-bold font-serif text-foreground mt-1">
              {logs.filter((l) => l.action.includes('ORDER') || l.action.includes('REFUND') || l.action.includes('DISCOUNT')).length}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardContent className="pt-4 pb-4">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
              Audit Compliance
            </span>
            <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>Immutable Ledger</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border border-border/80">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Security Audit Logs</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              className="gap-2 text-xs h-8"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Audit Trail (CSV)</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search audit trail by action, resource, admin, or target ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Categories</option>
              <option value="AUTH">Authentication & Personnel</option>
              <option value="ORDERS">Orders & Discounts</option>
              <option value="ASSETS">Digital Assets & Catalog</option>
              <option value="SYSTEM">System Events</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Action</th>
                  <th className="py-2.5 px-4">Resource</th>
                  <th className="py-2.5 px-4">Initiator</th>
                  <th className="py-2.5 px-4">Target ID</th>
                  <th className="py-2.5 px-4 text-right">Payload</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground">
                      No audit events match your search query.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/20 transition-colors font-mono">
                      {/* Timestamp */}
                      <td className="py-3 px-4 text-[11px] text-muted-foreground whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>

                      {/* Action */}
                      <td className="py-3 px-4">
                        <Badge variant={getActionBadgeVariant(log.action)} className="text-[10px] py-0">
                          {log.action}
                        </Badge>
                      </td>

                      {/* Resource */}
                      <td className="py-3 px-4 font-sans text-foreground font-medium">
                        {log.resource}
                      </td>

                      {/* Initiator */}
                      <td className="py-3 px-4 font-sans text-muted-foreground text-[11px]">
                        {log.administratorEmail || log.administratorId || 'System Kernel'}
                      </td>

                      {/* Target ID */}
                      <td className="py-3 px-4 text-[11px] text-muted-foreground">
                        {log.resourceId || '—'}
                      </td>

                      {/* Action / Inspect */}
                      <td className="py-3 px-4 text-right">
                        {log.metadata ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedLog(log)}
                            className="h-6 px-2 text-[10px] gap-1 font-sans"
                          >
                            <Code className="h-3 w-3" />
                            <span>Inspect</span>
                          </Button>
                        ) : (
                          <span className="text-muted-foreground text-[11px] pr-2">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Metadata Inspector Modal */}
      {selectedLog && (
        <Modal
          isOpen={Boolean(selectedLog)}
          onClose={() => setSelectedLog(null)}
          title={`Audit Payload: ${selectedLog.action}`}
          description={`Event ID: ${selectedLog.id} • ${new Date(selectedLog.createdAt).toLocaleString()}`}
        >
          <div className="space-y-4 pt-2 text-xs">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded bg-muted/30 border border-border">
                <span className="text-muted-foreground block text-[10px]">Resource</span>
                <span className="font-semibold text-foreground">{selectedLog.resource}</span>
              </div>
              <div className="p-2 rounded bg-muted/30 border border-border">
                <span className="text-muted-foreground block text-[10px]">Target ID</span>
                <span className="font-mono text-foreground">{selectedLog.resourceId || 'N/A'}</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-muted-foreground mb-1 block">
                Structured Event Metadata
              </span>
              <pre className="p-3 bg-muted/60 border border-border rounded-lg text-[11px] font-mono overflow-x-auto text-foreground whitespace-pre-wrap">
                {JSON.stringify(selectedLog.metadata, null, 2)}
              </pre>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedLog(null)}>
                Close Inspector
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
