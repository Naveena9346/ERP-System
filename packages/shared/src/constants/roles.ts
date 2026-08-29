/**
 * System Roles & Permission Matrix for Enterprise ERP System
 */

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  HR_MANAGER = 'HR_MANAGER',
  MANAGER = 'MANAGER',
  EMPLOYEE = 'EMPLOYEE',
  ACCOUNTANT = 'ACCOUNTANT',
  SALES_MANAGER = 'SALES_MANAGER',
  INVENTORY_MANAGER = 'INVENTORY_MANAGER'
}

export enum ERPModule {
  AUTH = 'AUTH',
  USERS = 'USERS',
  ROLES = 'ROLES',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  EMPLOYEE = 'EMPLOYEE',
  HR = 'HR',
  ATTENDANCE = 'ATTENDANCE',
  LEAVE = 'LEAVE',
  PAYROLL = 'PAYROLL',
  DEPARTMENT = 'DEPARTMENT',
  PROJECT = 'PROJECT',
  TASK = 'TASK',
  CUSTOMER = 'CUSTOMER',
  SUPPLIER = 'SUPPLIER',
  INVENTORY = 'INVENTORY',
  PRODUCT = 'PRODUCT',
  PURCHASE = 'PURCHASE',
  SALES = 'SALES',
  INVOICE = 'INVOICE',
  FINANCE = 'FINANCE',
  EXPENSE = 'EXPENSE',
  REPORTS = 'REPORTS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  AUDIT_LOGS = 'AUDIT_LOGS',
  SETTINGS = 'SETTINGS'
}

export enum ActionPermission {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  APPROVE = 'APPROVE',
  EXPORT = 'EXPORT',
  EXECUTE = 'EXECUTE'
}

export type PermissionMap = {
  [key in ERPModule]?: ActionPermission[];
};

export const ROLE_PERMISSIONS: Record<UserRole, PermissionMap> = {
  [UserRole.SUPER_ADMIN]: {
    [ERPModule.AUTH]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXECUTE],
    [ERPModule.USERS]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.ROLES]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.ADMIN_DASHBOARD]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.EMPLOYEE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.HR]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.ATTENDANCE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.LEAVE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.PAYROLL]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXECUTE, ActionPermission.EXPORT],
    [ERPModule.DEPARTMENT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.PROJECT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.TASK]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.CUSTOMER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.SUPPLIER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.INVENTORY]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.PRODUCT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.PURCHASE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.SALES]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.INVOICE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.FINANCE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.EXPENSE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.AUDIT_LOGS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.SETTINGS]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE]
  },
  [UserRole.ADMIN]: {
    [ERPModule.AUTH]: [ActionPermission.READ],
    [ERPModule.USERS]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.ROLES]: [ActionPermission.READ],
    [ERPModule.ADMIN_DASHBOARD]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.EMPLOYEE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.HR]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.ATTENDANCE]: [ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.LEAVE]: [ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.PAYROLL]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.DEPARTMENT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.PROJECT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.TASK]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.CUSTOMER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.SUPPLIER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.INVENTORY]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.PRODUCT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.PURCHASE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.SALES]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.INVOICE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.FINANCE]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.EXPENSE]: [ActionPermission.READ, ActionPermission.APPROVE],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ],
    [ERPModule.AUDIT_LOGS]: [ActionPermission.READ],
    [ERPModule.SETTINGS]: [ActionPermission.READ, ActionPermission.UPDATE]
  },
  [UserRole.HR_MANAGER]: {
    [ERPModule.EMPLOYEE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.HR]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.APPROVE],
    [ERPModule.ATTENDANCE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.LEAVE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.PAYROLL]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXECUTE, ActionPermission.EXPORT],
    [ERPModule.DEPARTMENT]: [ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  },
  [UserRole.MANAGER]: {
    [ERPModule.EMPLOYEE]: [ActionPermission.READ],
    [ERPModule.ATTENDANCE]: [ActionPermission.READ, ActionPermission.APPROVE],
    [ERPModule.LEAVE]: [ActionPermission.READ, ActionPermission.APPROVE],
    [ERPModule.PROJECT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.TASK]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.EXPENSE]: [ActionPermission.READ, ActionPermission.APPROVE],
    [ERPModule.REPORTS]: [ActionPermission.READ],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  },
  [UserRole.EMPLOYEE]: {
    [ERPModule.EMPLOYEE]: [ActionPermission.READ],
    [ERPModule.ATTENDANCE]: [ActionPermission.CREATE, ActionPermission.READ],
    [ERPModule.LEAVE]: [ActionPermission.CREATE, ActionPermission.READ],
    [ERPModule.PAYROLL]: [ActionPermission.READ],
    [ERPModule.TASK]: [ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.EXPENSE]: [ActionPermission.CREATE, ActionPermission.READ],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  },
  [UserRole.ACCOUNTANT]: {
    [ERPModule.PAYROLL]: [ActionPermission.READ, ActionPermission.EXECUTE, ActionPermission.EXPORT],
    [ERPModule.INVOICE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.FINANCE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.EXPENSE]: [ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.PURCHASE]: [ActionPermission.READ],
    [ERPModule.SALES]: [ActionPermission.READ],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  },
  [UserRole.SALES_MANAGER]: {
    [ERPModule.CUSTOMER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.PRODUCT]: [ActionPermission.READ],
    [ERPModule.SALES]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.INVOICE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  },
  [UserRole.INVENTORY_MANAGER]: {
    [ERPModule.SUPPLIER]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.EXPORT],
    [ERPModule.INVENTORY]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE, ActionPermission.EXPORT],
    [ERPModule.PRODUCT]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.DELETE],
    [ERPModule.PURCHASE]: [ActionPermission.CREATE, ActionPermission.READ, ActionPermission.UPDATE, ActionPermission.APPROVE],
    [ERPModule.REPORTS]: [ActionPermission.READ, ActionPermission.EXPORT],
    [ERPModule.NOTIFICATIONS]: [ActionPermission.READ]
  }
};

export const hasPermission = (
  role: UserRole,
  module: ERPModule,
  action: ActionPermission
): boolean => {
  const permissions = ROLE_PERMISSIONS[role]?.[module];
  return permissions ? permissions.includes(action) : false;
};
