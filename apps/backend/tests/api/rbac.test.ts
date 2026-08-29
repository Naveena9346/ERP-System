import { describe, it, expect } from 'vitest';
import { UserRole, ERPModule, ActionPermission, hasPermission } from '@erp/shared';

describe('RBAC Authorization Matrix API Tests', () => {
  it('should enforce strict role permissions matrix for Super Admin vs Employee', () => {
    // Super Admin has unrestricted permissions
    expect(hasPermission(UserRole.SUPER_ADMIN, ERPModule.PAYROLL, ActionPermission.EXECUTE)).toBe(true);
    expect(hasPermission(UserRole.SUPER_ADMIN, ERPModule.EMPLOYEE, ActionPermission.DELETE)).toBe(true);

    // Regular Employee cannot execute payroll or delete employees
    expect(hasPermission(UserRole.EMPLOYEE, ERPModule.PAYROLL, ActionPermission.EXECUTE)).toBe(false);
    expect(hasPermission(UserRole.EMPLOYEE, ERPModule.EMPLOYEE, ActionPermission.DELETE)).toBe(false);

    // Regular Employee CAN read self task & apply for leave
    expect(hasPermission(UserRole.EMPLOYEE, ERPModule.LEAVE, ActionPermission.CREATE)).toBe(true);
  });
});
