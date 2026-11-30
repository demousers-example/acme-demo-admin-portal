import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { useAuth } from '../context/AuthContext';
import { ROLE_PERMISSIONS, ROLE_DESCRIPTIONS } from '../data/mockData';
import { Role, Permission } from '../types';
import { Check, X, Shield, Info } from 'lucide-react';

const ALL_PERMISSIONS: { key: Permission; label: string; group: string }[] = [
  { key: 'users:view', label: 'View User Directory', group: 'User Management' },
  { key: 'users:create', label: 'Provision New Users', group: 'User Management' },
  { key: 'users:edit', label: 'Edit User Roles & Metadata', group: 'User Management' },
  { key: 'users:delete', label: 'Revoke & Delete Accounts', group: 'User Management' },
  { key: 'roles:manage', label: 'Configure RBAC Matrix & Policies', group: 'Governance' },
  { key: 'audit:view', label: 'View Security Audit Trail', group: 'Governance' },
  { key: 'analytics:view', label: 'Access Executive Analytics', group: 'Reporting' },
  { key: 'products:view', label: 'View Products & Catalogs', group: 'Catalog' },
  { key: 'products:manage', label: 'Create & Modify Products', group: 'Catalog' },
  { key: 'settings:view', label: 'View System Settings', group: 'Platform' },
  { key: 'settings:edit', label: 'Update Infrastructure & Webhooks', group: 'Platform' },
];

const ROLES: Role[] = ['SuperAdmin', 'Manager', 'Editor', 'Viewer'];

export const RolesPage: React.FC = () => {
  const { currentUser, switchRole } = useAuth();

  return (
    <Protected
      permission="roles:manage"
      fallback={
        <AccessDeniedState
          title="Role Management Restricted"
          message="Configuring role permissions and access matrices requires SuperAdmin clearance. Use the Role Switcher in the top navigation to switch to SuperAdmin."
          requiredRole="roles:manage"
        />
      }
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Role-Based Access Control (RBAC) Matrix
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Define system-wide permission boundaries and inspect fine-grained capability sets.
          </p>
        </div>

        {/* Roles Overview Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role) => {
            const info = ROLE_DESCRIPTIONS[role];
            const isCurrent = currentUser.role === role;

            return (
              <Card
                key={role}
                className={`relative transition border ${
                  isCurrent
                    ? 'ring-2 ring-indigo-500 border-indigo-400 bg-indigo-50/20 dark:bg-indigo-950/20'
                    : 'hover:border-slate-300'
                }`}
              >
                {isCurrent && (
                  <span className="absolute top-3 right-3 flex items-center gap-1 text-2xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full dark:bg-indigo-900/60 dark:text-indigo-300">
                    Active
                  </span>
                )}
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{role}</h3>
                </div>
                <p className="mt-2 text-2xs text-slate-500 dark:text-slate-400 line-clamp-3">
                  {info.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-2xs text-slate-400">
                    {ROLE_PERMISSIONS[role].length} capabilities
                  </span>
                  {!isCurrent ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs py-1 px-2"
                      onClick={() => switchRole(role)}
                    >
                      Switch to this
                    </Button>
                  ) : (
                    <Badge variant="purple" size="sm">Current Role</Badge>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Permission Grid Matrix */}
        <Card
          title="Capability Entitlement Matrix"
          subtitle="Direct mapping between system permissions and architectural roles"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 dark:bg-slate-800/60 dark:border-slate-800 dark:text-slate-300">
                <tr>
                  <th className="py-3 px-4 font-semibold">Permission & Scope</th>
                  <th className="py-3 px-4 font-semibold">Classification</th>
                  {ROLES.map((r) => (
                    <th key={r} className="py-3 px-4 text-center font-semibold">
                      {r}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {ALL_PERMISSIONS.map((perm) => (
                  <tr key={perm.key} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {perm.label}
                      </div>
                      <div className="font-mono text-2xs text-slate-400">{perm.key}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-2xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {perm.group}
                      </span>
                    </td>
                    {ROLES.map((role) => {
                      const hasPerm = ROLE_PERMISSIONS[role].includes(perm.key);
                      return (
                        <td key={role} className="py-3 px-4 text-center">
                          {hasPerm ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                              <Check className="h-3.5 w-3.5 stroke-3" />
                            </span>
                          ) : (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-600">
                              <X className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Security Guidance Note */}
        <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/40 dark:bg-indigo-950/20">
          <Info className="h-5 w-5 text-indigo-600 mt-0.5 shrink-0" />
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <span className="font-semibold text-slate-900 dark:text-white">
              Extendability & Governance Notice:
            </span>
            <p>
              Permissions follow the standard <code>resource:action</code> format. In this starter kit,
              you can define custom permissions in <code>src/types/index.ts</code> and bind them
              dynamically in <code>src/data/mockData.ts</code> or via your backend API.
            </p>
          </div>
        </div>
      </div>
    </Protected>
  );
};
