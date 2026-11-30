import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { RolesPage } from './pages/RolesPage';
import { ProductsPage } from './pages/ProductsPage';
import { AuditPage } from './pages/AuditPage';
import { SettingsPage } from './pages/SettingsPage';

export const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const getPageTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard':
        return 'System Overview';
      case 'users':
        return 'User Directory';
      case 'roles':
        return 'Role-Based Access Control';
      case 'products':
        return 'Product Catalog';
      case 'audit':
        return 'Audit Logs';
      case 'settings':
        return 'System Settings';
      default:
        return 'Admin Portal';
    }
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentTab} />;
      case 'users':
        return <UsersPage />;
      case 'roles':
        return <RolesPage />;
      case 'products':
        return <ProductsPage />;
      case 'audit':
        return <AuditPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={setCurrentTab} />;
    }
  };

  return (
    <AppLayout
      currentTab={currentTab}
      onSelectTab={setCurrentTab}
      title={getPageTitle(currentTab)}
    >
      {renderContent()}
    </AppLayout>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
