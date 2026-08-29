import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.js';
import { ERPModule, hasPermission, ActionPermission } from '@erp/shared';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Clock,
  Calendar,
  DollarSign,
  Building2,
  FolderKanban,
  CheckSquare,
  UserCheck,
  Truck,
  Package,
  Boxes,
  ShoppingBag,
  ShoppingCart,
  Receipt,
  Landmark,
  CreditCard,
  BarChart3,
  Bell,
  FileText,
  Settings
} from 'lucide-react';

interface NavMenuItem {
  label: string;
  path: string;
  module: ERPModule;
  icon: React.ReactNode;
}

const MODULE_NAV_ITEMS: NavMenuItem[] = [
  { label: 'Role Dashboard', path: '/dashboard', module: ERPModule.ADMIN_DASHBOARD, icon: <LayoutDashboard size={18} /> },
  { label: 'Employees', path: '/employees', module: ERPModule.EMPLOYEE, icon: <Users size={18} /> },
  { label: 'HR Appraisals', path: '/hr-appraisals', module: ERPModule.HR, icon: <Briefcase size={18} /> },
  { label: 'Attendance', path: '/attendance', module: ERPModule.ATTENDANCE, icon: <Clock size={18} /> },
  { label: 'Leave Requests', path: '/leave', module: ERPModule.LEAVE, icon: <Calendar size={18} /> },
  { label: 'Payroll', path: '/payroll', module: ERPModule.PAYROLL, icon: <DollarSign size={18} /> },
  { label: 'Departments', path: '/departments', module: ERPModule.DEPARTMENT, icon: <Building2 size={18} /> },
  { label: 'Projects', path: '/projects', module: ERPModule.PROJECT, icon: <FolderKanban size={18} /> },
  { label: 'Tasks', path: '/tasks', module: ERPModule.TASK, icon: <CheckSquare size={18} /> },
  { label: 'CRM Customers', path: '/customers', module: ERPModule.CUSTOMER, icon: <UserCheck size={18} /> },
  { label: 'Suppliers', path: '/suppliers', module: ERPModule.SUPPLIER, icon: <Truck size={18} /> },
  { label: 'Inventory Stock', path: '/inventory', module: ERPModule.INVENTORY, icon: <Boxes size={18} /> },
  { label: 'Products', path: '/products', module: ERPModule.PRODUCT, icon: <Package size={18} /> },
  { label: 'Purchase Orders', path: '/purchase-orders', module: ERPModule.PURCHASE, icon: <ShoppingBag size={18} /> },
  { label: 'Sales Orders', path: '/sales-orders', module: ERPModule.SALES, icon: <ShoppingCart size={18} /> },
  { label: 'Invoices & Billing', path: '/invoices', module: ERPModule.INVOICE, icon: <Receipt size={18} /> },
  { label: 'Finance Accounts', path: '/finance', module: ERPModule.FINANCE, icon: <Landmark size={18} /> },
  { label: 'Expense Claims', path: '/expenses', module: ERPModule.EXPENSE, icon: <CreditCard size={18} /> },
  { label: 'Reports & Analytics', path: '/reports', module: ERPModule.REPORTS, icon: <BarChart3 size={18} /> },
  { label: 'Notifications', path: '/notifications', module: ERPModule.NOTIFICATIONS, icon: <Bell size={18} /> },
  { label: 'Audit Logs', path: '/audit-logs', module: ERPModule.AUDIT_LOGS, icon: <FileText size={18} /> },
  { label: 'System Settings', path: '/settings', module: ERPModule.SETTINGS, icon: <Settings size={18} /> }
];

export const Sidebar: React.FC = () => {
  const { activeRole } = useAuth();

  const permittedItems = MODULE_NAV_ITEMS.filter((item) =>
    hasPermission(activeRole, item.module, ActionPermission.READ)
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>
          ERP
        </div>
        <span className="sidebar-logo">ENTERPRISE</span>
      </div>

      <div className="sidebar-nav">
        <div className="nav-group-label">Active Role: {activeRole}</div>
        {permittedItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};
