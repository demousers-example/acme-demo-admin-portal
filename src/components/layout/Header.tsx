import React from 'react';
import { Menu, Bell, UserCheck, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import { Badge } from '../ui/Badge';

interface HeaderProps {
  onToggleSidebar: () => void;
  title?: string;
}

const ROLES: Role[] = ['SuperAdmin', 'Manager', 'Editor', 'Viewer'];

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, title = 'Admin Console' }) => {
  const { currentUser, switchUser, switchRole, allUsers } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = React.useState(false);
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus:outline-hidden lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{title}</h2>
          <span className="hidden text-xs text-slate-500 dark:text-slate-400 sm:inline">
            Internal Operations & Governance
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Interactive Role Switcher Pill for easy simulation */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleMenu(!showRoleMenu);
              setShowUserMenu(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            title="Click to quickly switch role and test RBAC"
          >
            <UserCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden sm:inline text-slate-500">Role:</span>
            <span className="font-semibold text-slate-900 dark:text-white">{currentUser.role}</span>
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800">
                Simulate Role Permissions
              </div>
              {ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    switchRole(role);
                    setShowRoleMenu(false);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className={currentUser.role === role ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}>
                    {role}
                  </span>
                  {currentUser.role === role && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Icon */}
        <button
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          title="System alerts"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
        </button>

        {/* User Account Switcher Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowRoleMenu(false);
            }}
            className="flex items-center gap-2.5 rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-500/20"
            />
            <div className="hidden text-left sm:block">
              <p className="text-xs font-medium text-slate-900 dark:text-white leading-none">
                {currentUser.name}
              </p>
              <p className="text-2xs text-slate-500 dark:text-slate-400 mt-0.5">{currentUser.email}</p>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{currentUser.name}</p>
                <p className="text-2xs text-slate-500 dark:text-slate-400">{currentUser.email}</p>
                <div className="mt-1.5">
                  <Badge variant="purple" size="sm">
                    {currentUser.role}
                  </Badge>
                </div>
              </div>

              <div className="px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-slate-400">
                Switch Seeded User
              </div>

              {allUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    setShowUserMenu(false);
                  }}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-left hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <img src={u.avatar} alt={u.name} className="h-6 w-6 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-slate-800 dark:text-slate-200">{u.name}</p>
                    <p className="truncate text-2xs text-slate-400">{u.role}</p>
                  </div>
                  {currentUser.id === u.id && <Check className="h-3.5 w-3.5 text-indigo-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
