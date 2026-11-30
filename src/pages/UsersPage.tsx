import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Table, Column } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SearchInput, Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Protected, AccessDeniedState } from '../components/auth/Protected';
import { useAuth } from '../context/AuthContext';
import { User, Role } from '../types';
import { UserPlus, Trash2, Edit3, Shield, Mail, Building } from 'lucide-react';

export const UsersPage: React.FC = () => {
  const { allUsers, addUser, updateUserRole, deleteUser, currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  // Modal State for adding user
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDepartment, setNewDepartment] = useState('Product Engineering');
  const [newRole, setNewRole] = useState<Role>('Editor');

  // Modal State for role editing
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [selectedRoleForEdit, setSelectedRoleForEdit] = useState<Role>('Editor');

  const filteredUsers = allUsers.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    addUser({
      name: newName,
      email: newEmail,
      department: newDepartment,
      role: newRole,
      status: 'active',
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?w=150&auto=format&fit=crop&q=80`,
    });

    setNewName('');
    setNewEmail('');
    setIsAddModalOpen(false);
  };

  const handleSaveRole = () => {
    if (editingUser) {
      updateUserRole(editingUser.id, selectedRoleForEdit);
      setEditingUser(null);
    }
  };

  const columns: Column<User>[] = [
    {
      key: 'name',
      header: 'User / Identity',
      render: (user) => (
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700"
          />
          <div>
            <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>{user.name}</span>
              {user.id === currentUser.id && (
                <span className="text-2xs bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300 font-medium px-1.5 py-0.5 rounded">
                  You
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Assigned Role',
      render: (user) => {
        const variant =
          user.role === 'SuperAdmin'
            ? 'purple'
            : user.role === 'Manager'
            ? 'info'
            : user.role === 'Editor'
            ? 'success'
            : 'default';
        return <Badge variant={variant}>{user.role}</Badge>;
      },
    },
    {
      key: 'department',
      header: 'Department',
      render: (user) => (
        <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
          {user.department}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (user) => {
        const variant =
          user.status === 'active'
            ? 'success'
            : user.status === 'pending'
            ? 'warning'
            : 'danger';
        return <Badge variant={variant} size="sm">{user.status}</Badge>;
      },
    },
    {
      key: 'lastLogin',
      header: 'Last Active',
      render: (user) => (
        <span className="text-xs text-slate-500 dark:text-slate-400">{user.lastLogin}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (user) => (
        <div className="flex items-center justify-end gap-1.5">
          <Protected
            permission="users:edit"
            fallback={
              <span className="text-2xs text-slate-400 italic">No Edit Rights</span>
            }
          >
            <Button
              variant="ghost"
              size="sm"
              icon={<Edit3 className="h-3.5 w-3.5" />}
              onClick={() => {
                setEditingUser(user);
                setSelectedRoleForEdit(user.role);
              }}
              title="Change User Role"
            >
              Role
            </Button>
          </Protected>

          <Protected permission="users:delete">
            <Button
              variant="ghost"
              size="sm"
              className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              icon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
                  deleteUser(user.id);
                }
              }}
              title="Delete user"
            />
          </Protected>
        </div>
      ),
    },
  ];

  return (
    <Protected
      permission="users:view"
      fallback={
        <AccessDeniedState
          title="User Directory Restricted"
          message="Your current role does not have authorization to view user directories. Please switch to Manager or SuperAdmin."
          requiredRole="users:view"
        />
      }
    >
      <div className="space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              User Directory & Credentials
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage internal platform access, role bindings, and user provisioning.
            </p>
          </div>

          <Protected permission="users:create">
            <Button
              variant="primary"
              size="md"
              icon={<UserPlus className="h-4 w-4" />}
              onClick={() => setIsAddModalOpen(true)}
            >
              Provision User
            </Button>
          </Protected>
        </div>

        {/* Filter bar */}
        <Card className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:w-72">
              <SearchInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, email, department..."
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Role Filter:</span>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="ALL">All Roles</option>
                <option value="SuperAdmin">SuperAdmin</option>
                <option value="Manager">Manager</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Users Table */}
        <Card className="overflow-hidden p-0">
          <Table columns={columns} data={filteredUsers} />
        </Card>

        {/* Provision User Modal */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Provision New Enterprise User"
          description="Create a new internal identity with configured departmental role."
        >
          <form onSubmit={handleCreateUser} className="space-y-4">
            <Input
              label="Full Name"
              required
              placeholder="e.g. Jordan Hayes"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <Input
              label="Company Email"
              type="email"
              required
              placeholder="jordan.hayes@acme.corp"
              icon={<Mail className="h-4 w-4" />}
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Department
              </label>
              <div className="relative">
                <Building className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 h-4 w-4" />
                <input
                  type="text"
                  required
                  value={newDepartment}
                  onChange={(e) => setNewDepartment(e.target.value)}
                  className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Assigned Initial Role
              </label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as Role)}
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="SuperAdmin">SuperAdmin (Full Permissions)</option>
                <option value="Manager">Manager (Operations & Read/Write)</option>
                <option value="Editor">Editor (Product & Content Only)</option>
                <option value="Viewer">Viewer (Read-Only Directory)</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save and Provision
              </Button>
            </div>
          </form>
        </Modal>

        {/* Edit Role Modal */}
        <Modal
          isOpen={!!editingUser}
          onClose={() => setEditingUser(null)}
          title="Update Assigned Role"
          description={editingUser ? `Adjust RBAC clearance for ${editingUser.name}` : ''}
        >
          <div className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50 flex items-center gap-2">
              <Shield className="h-5 w-5 text-indigo-600" />
              <div className="text-xs">
                <span className="font-semibold">{editingUser?.name}</span> currently has role{' '}
                <span className="font-bold text-indigo-600">{editingUser?.role}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                New Role Assignment
              </label>
              <select
                value={selectedRoleForEdit}
                onChange={(e) => setSelectedRoleForEdit(e.target.value as Role)}
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <option value="SuperAdmin">SuperAdmin</option>
                <option value="Manager">Manager</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveRole}>
                Save Changes
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </Protected>
  );
};
