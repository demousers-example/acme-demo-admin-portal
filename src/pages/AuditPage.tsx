import React, { useMemo, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Table, Column } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { SearchInput } from '../components/ui/Input';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { INITIAL_AUDIT_LOGS } from '../data/mockData';
import { AuditLogItem } from '../types';
import { Download, FileText, FileJson } from 'lucide-react';
import { Button } from '../components/ui/Button';

type ExportFormat = 'csv' | 'json';

const CSV_COLUMNS: { key: keyof AuditLogItem; header: string }[] = [
  { key: 'timestamp', header: 'Timestamp' },
  { key: 'actor', header: 'Actor' },
  { key: 'actorEmail', header: 'Actor Email' },
  { key: 'action', header: 'Action' },
  { key: 'resource', header: 'Resource' },
  { key: 'ipAddress', header: 'Source IP' },
  { key: 'status', header: 'Status' },
  { key: 'id', header: 'Log ID' },
];

// Escape a single CSV field per RFC 4180:
// - wrap in double quotes if it contains a comma, quote, CR or LF
// - double up any embedded quotes
const escapeCsvField = (value: unknown): string => {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

const buildCsv = (rows: AuditLogItem[]): string => {
  const headerLine = CSV_COLUMNS.map((c) => escapeCsvField(c.header)).join(',');
  const dataLines = rows.map((row) =>
    CSV_COLUMNS.map((c) => escapeCsvField(row[c.key])).join(',')
  );
  // Prepend a UTF-8 BOM so Excel opens it as UTF-8.
  return '\ufeff' + [headerLine, ...dataLines].join('\r\n');
};

const buildJson = (rows: AuditLogItem[]): string =>
  JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      recordCount: rows.length,
      records: rows,
    },
    null,
    2
  );

const triggerDownload = (filename: string, contents: string, mimeType: string) => {
  const blob = new Blob([contents], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};

const formatDateStamp = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const AuditPage: React.FC = () => {
  const [logs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv');

  const filteredLogs = useMemo(
    () =>
      logs.filter(
        (l) =>
          l.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
          l.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
          l.ipAddress.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [logs, searchTerm]
  );

  const handleExport = () => {
    const stamp = formatDateStamp(new Date());
    if (exportFormat === 'csv') {
      triggerDownload(
        `compliance-ledger-${stamp}.csv`,
        buildCsv(filteredLogs),
        'text/csv'
      );
    } else {
      triggerDownload(
        `compliance-ledger-${stamp}.json`,
        buildJson(filteredLogs),
        'application/json'
      );
    }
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

          <div className="flex items-center gap-2">
            <div
              role="radiogroup"
              aria-label="Export format"
              className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <button
                type="button"
                role="radio"
                aria-checked={exportFormat === 'csv'}
                onClick={() => setExportFormat('csv')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  exportFormat === 'csv'
                    ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                CSV
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={exportFormat === 'json'}
                onClick={() => setExportFormat('json')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  exportFormat === 'json'
                    ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <FileJson className="h-3.5 w-3.5" />
                JSON
              </button>
            </div>
            <Button
              variant="outline"
              size="sm"
              icon={<Download className="h-4 w-4" />}
              onClick={handleExport}
              disabled={filteredLogs.length === 0}
            >
              Export Compliance Ledger
            </Button>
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
