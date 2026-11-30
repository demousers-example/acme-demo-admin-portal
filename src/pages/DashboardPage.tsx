import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Protected } from '../components/auth/Protected';
import { useAuth } from '../context/AuthContext';
import {
  Users,
  TrendingUp,
  ShieldAlert,
  Server,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Plus,
  ExternalLink,
} from 'lucide-react';

export const DashboardPage: React.FC<{ onNavigate: (tabId: string) => void }> = ({ onNavigate }) => {
  const { currentUser, allUsers } = useAuth();

  const metrics = [
    {
      label: 'Total Active Users',
      value: allUsers.length.toString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    },
    {
      label: 'System Throughput',
      value: '42.8k req/s',
      change: '+4.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    },
    {
      label: 'Security Audit Events',
      value: '18 alerts',
      change: '-3.1%',
      trend: 'down',
      icon: ShieldAlert,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/40',
    },
    {
      label: 'Core API Uptime',
      value: '99.98%',
      change: 'Normal',
      trend: 'neutral',
      icon: Server,
      color: 'text-sky-600 dark:text-sky-400',
      bg: 'bg-sky-50 dark:bg-sky-950/40',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome & Role Context Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-300 border border-indigo-400/20">
            <Activity className="h-3.5 w-3.5 animate-pulse text-indigo-400" />
            <span>Operational Health: All Systems Optimal</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-sm text-slate-300">
            You are operating with{' '}
            <span className="font-semibold text-white underline decoration-indigo-400 underline-offset-4">
              {currentUser.role}
            </span>{' '}
            clearance level. Use the quick actions or switch views in the sidebar to review
            operations.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Protected permission="users:create">
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="h-4 w-4" />}
              onClick={() => onNavigate('users')}
            >
              Add New User
            </Button>
          </Protected>

          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-800/80 text-white hover:bg-slate-800 hover:text-white"
            onClick={() => onNavigate('audit')}
          >
            Review Audit Logs
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="text-slate-300 hover:bg-slate-800/50 hover:text-white"
            onClick={() => onNavigate('roles')}
          >
            Inspect RBAC Matrix
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <Card key={idx} className="transition-all hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {m.label}
                </span>
                <div className={`rounded-lg p-2 ${m.bg} ${m.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {m.value}
                </span>
                <span
                  className={`inline-flex items-center text-xs font-semibold ${
                    m.trend === 'up'
                      ? 'text-emerald-600'
                      : m.trend === 'down'
                      ? 'text-amber-600'
                      : 'text-slate-500'
                  }`}
                >
                  {m.trend === 'up' && <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />}
                  {m.trend === 'down' && <ArrowDownRight className="h-3.5 w-3.5 mr-0.5" />}
                  {m.change}
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two-Column Details */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Cols: Activity & RBAC Status */}
        <div className="space-y-6 lg:col-span-2">
          <Card
            title="Active Operational Highlights"
            subtitle="Recent state updates synchronized with microservices"
            action={
              <Button
                variant="ghost"
                size="sm"
                icon={<ExternalLink className="h-3.5 w-3.5" />}
                onClick={() => onNavigate('audit')}
              >
                View all
              </Button>
            }
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/30">
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Activity className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Automated Backup Completed
                    </p>
                    <span className="text-2xs text-slate-400">12m ago</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    PostgreSQL multi-region point-in-time snapshot committed to primary S3 vault.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/30">
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  <Users className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      New Team Onboarding
                    </p>
                    <span className="text-2xs text-slate-400">1h ago</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Operations manager provisioned 4 engineering seats with Editor credentials.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/30">
                <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Rate Limiter Triggered
                    </p>
                    <span className="text-2xs text-slate-400">3h ago</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    External webhook from billing gateway breached standard burst allowance. Auto-throttled.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right 1 Col: Role Privileges Quick Reference */}
        <div className="space-y-6">
          <Card
            title="RBAC Quick Matrix"
            subtitle="Capabilities granted for current active role"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Active Role
                </span>
                <Badge variant="purple" size="sm">
                  {currentUser.role}
                </Badge>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">User Creation & Delete</span>
                  {currentUser.role === 'SuperAdmin' ? (
                    <Badge variant="success" size="sm">Full Grant</Badge>
                  ) : currentUser.role === 'Manager' ? (
                    <Badge variant="warning" size="sm">Create Only</Badge>
                  ) : (
                    <Badge variant="danger" size="sm">Denied</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Security & Roles Config</span>
                  {currentUser.role === 'SuperAdmin' ? (
                    <Badge variant="success" size="sm">Full Grant</Badge>
                  ) : (
                    <Badge variant="danger" size="sm">Denied</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Audit Logs View</span>
                  {['SuperAdmin', 'Manager'].includes(currentUser.role) ? (
                    <Badge variant="success" size="sm">Granted</Badge>
                  ) : (
                    <Badge variant="danger" size="sm">Denied</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Product Management</span>
                  {['SuperAdmin', 'Manager', 'Editor'].includes(currentUser.role) ? (
                    <Badge variant="success" size="sm">Granted</Badge>
                  ) : (
                    <Badge variant="danger" size="sm">Read Only</Badge>
                  )}
                </div>
              </div>

              <div className="pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => onNavigate('roles')}
                >
                  Configure Permissions
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
