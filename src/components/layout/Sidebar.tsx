import React from 'react';
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Package,
  FileText,
  Settings,
  ChevronRight,
  Shield,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Permission } from '../../types';

export interface NavItemConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: Permission;
  badge?: string;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'User Directory', icon: Users, permission: 'users:view' },
  { id: 'roles', label: 'Role & Permissions', icon: ShieldCheck, permission: 'roles:manage' },
  { id: 'products', label: 'Product Catalog', icon: Package, permission: 'products:view' },
  { id: 'audit', label: 'Audit Trail', icon: FileText, permission: 'audit:view' },
  { id: 'settings', label: 'System Settings', icon: Settings, permission: 'settings:view' },
];

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpen,
  onClose,
}) => {
  const { hasPermission, currentUser } = useAuth();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-slate-200 bg-white transition-transform duration-200 ease-in-out dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6 dark:border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-600 to-violet-600 text-white shadow-xs">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Acme<span className="text-indigo-600 dark:text-indigo-400">Portal</span>
            </h1>
            <p className="text-2xs font-medium uppercase tracking-wider text-slate-400">
              Enterprise Admin
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          <div>
            <div className="px-3 pb-2 text-2xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Overview & Ops
            </div>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isAllowed = !item.permission || hasPermission(item.permission);
                const isActive = currentTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                    className={`group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? 'text-indigo-600 dark:text-indigo-400'
                            : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {!isAllowed && (
                        <span title="Restricted for current role" className="text-amber-500">
                          <Shield className="h-3.5 w-3.5" />
                        </span>
                      )}
                      {isActive && <ChevronRight className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick RBAC indicator */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <Shield className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Current Session Scope</span>
            </div>
            <p className="mt-1 text-2xs text-slate-500 dark:text-slate-400">
              Signed in as <span className="font-medium text-slate-700 dark:text-slate-300">{currentUser.name}</span> with role{' '}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{currentUser.role}</span>.
            </p>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Docs & Guidelines</span>
            </span>
            <span className="font-mono text-2xs">v1.0-starter</span>
          </div>
        </div>
      </aside>
    </>
  );
};
