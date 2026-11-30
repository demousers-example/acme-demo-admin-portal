export type Role = 'SuperAdmin' | 'Manager' | 'Editor' | 'Viewer';

export type Permission =
  | 'users:view'
  | 'users:create'
  | 'users:edit'
  | 'users:delete'
  | 'roles:manage'
  | 'analytics:view'
  | 'audit:view'
  | 'settings:view'
  | 'settings:edit'
  | 'products:view'
  | 'products:manage';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  department: string;
  status: 'active' | 'suspended' | 'pending';
  lastLogin: string;
}

export interface AuditLogItem {
  id: string;
  actor: string;
  actorEmail: string;
  action: string;
  resource: string;
  status: 'success' | 'warning' | 'danger';
  ipAddress: string;
  timestamp: string;
}

export interface StatMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  description: string;
}
