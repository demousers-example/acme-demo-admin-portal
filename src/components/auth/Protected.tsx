import React from 'react';
import { Permission, Role } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert } from 'lucide-react';

interface ProtectedProps {
  permission?: Permission;
  roles?: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const Protected: React.FC<ProtectedProps> = ({
  permission,
  roles,
  children,
  fallback = null,
}) => {
  const { hasPermission, hasAnyRole } = useAuth();

  let hasAccess = true;

  if (permission && !hasPermission(permission)) {
    hasAccess = false;
  }

  if (roles && roles.length > 0 && !hasAnyRole(roles)) {
    hasAccess = false;
  }

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export const AccessDeniedState: React.FC<{
  title?: string;
  message?: string;
  requiredRole?: string;
}> = ({
  title = 'Access Restricted',
  message = "You do not have the required permissions to view this content or perform this action. Use the Role Switcher in the top bar to test another role's permissions.",
  requiredRole,
}) => {
  return (
    <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-8 text-center dark:border-amber-900/40 dark:bg-amber-950/20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto dark:text-slate-400">{message}</p>
      {requiredRole && (
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
          <span>Required permission/role:</span>
          <span className="font-semibold">{requiredRole}</span>
        </div>
      )}
    </div>
  );
};
