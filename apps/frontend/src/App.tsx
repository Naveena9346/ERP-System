import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.js';
import { Navbar } from './components/layout/Navbar.js';
import { Sidebar } from './components/layout/Sidebar.js';

// Dashboards
import { SuperAdminDashboard } from './pages/dashboards/SuperAdminDashboard.js';
import { AdminDashboard } from './pages/dashboards/AdminDashboard.js';
import { HRDashboard } from './pages/dashboards/HRDashboard.js';
import { ManagerDashboard } from './pages/dashboards/ManagerDashboard.js';
import { EmployeeDashboard } from './pages/dashboards/EmployeeDashboard.js';
import { AccountantDashboard } from './pages/dashboards/AccountantDashboard.js';
import { SalesDashboard } from './pages/dashboards/SalesDashboard.js';
import { InventoryDashboard } from './pages/dashboards/InventoryDashboard.js';

// Modules
import { EmployeePage } from './pages/modules/EmployeePage.js';
import { HRAppraisalsPage } from './pages/modules/HRAppraisalsPage.js';
import { AttendancePage } from './pages/modules/AttendancePage.js';
import { LeavePage } from './pages/modules/LeavePage.js';
import { PayrollPage } from './pages/modules/PayrollPage.js';
import { DepartmentPage } from './pages/modules/DepartmentPage.js';
import { ProjectPage } from './pages/modules/ProjectPage.js';
import { TaskPage } from './pages/modules/TaskPage.js';
import { CustomerPage } from './pages/modules/CustomerPage.js';
import { SupplierPage } from './pages/modules/SupplierPage.js';
import { InventoryPage } from './pages/modules/InventoryPage.js';
import { ProductPage } from './pages/modules/ProductPage.js';
import { PurchaseOrderPage } from './pages/modules/PurchaseOrderPage.js';
import { SalesOrderPage } from './pages/modules/SalesOrderPage.js';
import { InvoicePage } from './pages/modules/InvoicePage.js';
import { FinancePage } from './pages/modules/FinancePage.js';
import { ExpensePage } from './pages/modules/ExpensePage.js';
import { ReportsPage } from './pages/modules/ReportsPage.js';
import { NotificationsPage } from './pages/modules/NotificationsPage.js';
import { AuditLogPage } from './pages/modules/AuditLogPage.js';
import { SettingsPage } from './pages/modules/SettingsPage.js';
import { AuthPage } from './pages/AuthPage.js';
import { UserRole } from '@erp/shared';

const DashboardRouter: React.FC = () => {
  const { activeRole } = useAuth();
  switch (activeRole) {
    case UserRole.SUPER_ADMIN: return <SuperAdminDashboard />;
    case UserRole.ADMIN: return <AdminDashboard />;
    case UserRole.HR_MANAGER: return <HRDashboard />;
    case UserRole.MANAGER: return <ManagerDashboard />;
    case UserRole.EMPLOYEE: return <EmployeeDashboard />;
    case UserRole.ACCOUNTANT: return <AccountantDashboard />;
    case UserRole.SALES_MANAGER: return <SalesDashboard />;
    case UserRole.INVENTORY_MANAGER: return <InventoryDashboard />;
    default: return <AdminDashboard />;
  }
};

const MainLayout: React.FC = () => {
  const { user } = useAuth();

  if (!user) return <AuthPage />;

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="content-area">
          <Routes>
            <Route path="/dashboard" element={<DashboardRouter />} />
            <Route path="/employees" element={<EmployeePage />} />
            <Route path="/hr-appraisals" element={<HRAppraisalsPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/departments" element={<DepartmentPage />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/tasks" element={<TaskPage />} />
            <Route path="/customers" element={<CustomerPage />} />
            <Route path="/suppliers" element={<SupplierPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/purchase-orders" element={<PurchaseOrderPage />} />
            <Route path="/sales-orders" element={<SalesOrderPage />} />
            <Route path="/invoices" element={<InvoicePage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/expenses" element={<ExpensePage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/audit-logs" element={<AuditLogPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
