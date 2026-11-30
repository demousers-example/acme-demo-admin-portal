import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Table, Column } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { SearchInput } from '../components/ui/Input';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { INITIAL_AUDIT_LOGS } from '../data/mockData';
import { AuditLogItem } from '../types';
import { Download } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AuditPage: React.FC = () => {
  const [logs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(
    (l) =>
      l.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.ipAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns: Column<AuditLogItem>[] = [
    {
      key: 'timestamp',
      header: 'Time',
      render: (item) => (
        <span className="text-xs text-slate-500 font-mono whitespace-nowrap">
          {item.timestamp}
        </span>
      ),
    },
    {
      key: 'actor',
      header: 'Actor & Identity',
      render: (item) => (
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">{item.actor}</div>
          <div className="text-xs text-slate-400">{item.actorEmail}</div>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action / Event Payload',
      render: (item) => (
        <div className="max-w-md">
          <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {item.action}
          </p>
          <span className="text-2xs text-slate-400 font-mono mt-0.5 inline-block">
            Target Scope: {item.resource}
          </span>
        </div>
      ),
    },
    {
      key: 'ipAddress',
      header: 'Source IP',
      render: (item) => (
        <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
          {item.ipAddress}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Result',
      render: (item) => {
        const variant =
          item.status === 'success'
            ? 'success'
            : item.status === 'warning'
            ? 'warning'
            : 'danger';
        return <Badge variant={variant} size="sm">{item.status.toUpperCase()}</Badge>;
      },
    },
  ];

  return (
    <Protected
      permission="audit:view"
      fallback={
        <AccessDeniedState
          title="Audit Log Restricted"
          message="Viewing security logs requires Manager or SuperAdmin clearance."
          requiredRole="audit:view"
        />
      }
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Compliance & Audit Trail
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Immutable ledger of platform actions, security challenges, and role updates.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={<Download className="h-4 w-4" />}
            onClick={() => alert('Exporting audit log ledger (CSV/JSON)...')}
          >
            Export Compliance Ledger
          </Button>
        </div>

        <Card className="p-4">
          <div className="max-w-md">
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search audit trail by actor, IP, or action..."
            />
          </div>
        </Card>

        <Card className="overflow-hidden p-0">
          <Table columns={columns} data={filteredLogs} />
        </Card>
      </div>
    </Protected>
  );
};
