import React, { useEffect, useRef, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Table, Column } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { SearchInput } from '../components/ui/Input';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { INITIAL_AUDIT_LOGS } from '../data/mockData';
import { AuditLogItem } from '../types';
import { Download, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';

const EXPORT_COLUMNS: Array<keyof AuditLogItem> = [
  'id',
  'timestamp',
  'actor',
  'actorEmail',
  'action',
  'resource',
  'status',
  'ipAddress',
];

const escapeCsvField = (value: unknown): string => {
  const str = value == null ? '' : String(value);
  return /[",\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
};

const toCsv = (rows: AuditLogItem[]): string => {
  const header = EXPORT_COLUMNS.join(',');
  const body = rows
    .map((row) => EXPORT_COLUMNS.map((key) => escapeCsvField(row[key])).join(','))
    .join('\r\n');
  return body ? `${header}\r\n${body}\r\n` : `${header}\r\n`;
};

const triggerDownload = (filename: string, content: string, mime: string) => {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

const buildFilename = (format: 'csv' | 'json') => {
  const stamp = new Date().toISOString().slice(0, 10);
  return `compliance-ledger-${stamp}.${format}`;
};

export const AuditPage: React.FC = () => {
  const [logs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);

  const filteredLogs = logs.filter(
    (l) =>
      l.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.ipAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (!exportMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [exportMenuOpen]);

  const handleExport = (format: 'csv' | 'json') => {
    if (filteredLogs.length === 0) return;
    const content =
      format === 'csv'
        ? toCsv(filteredLogs)
        : JSON.stringify(filteredLogs, null, 2);
    const mime = format === 'csv' ? 'text/csv' : 'application/json';
    triggerDownload(buildFilename(format), content, mime);
    setExportMenuOpen(false);
  };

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

          <div className="relative" ref={exportMenuRef}>
            <Button
              variant="outline"
              size="sm"
              icon={<Download className="h-4 w-4" />}
              onClick={() => setExportMenuOpen((open) => !open)}
              disabled={filteredLogs.length === 0}
              aria-haspopup="menu"
              aria-expanded={exportMenuOpen}
            >
              Export Compliance Ledger
              <ChevronDown
                className={`h-3.5 w-3.5 ml-1 opacity-60 transition-transform ${
                  exportMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </Button>

            {exportMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 z-20 mt-1 w-48 origin-top-right overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg ring-1 ring-black/5 dark:border-slate-700 dark:bg-slate-900"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleExport('csv')}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                  Download as CSV
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleExport('json')}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
                  Download as JSON
                </button>
              </div>
            )}
          </div>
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
