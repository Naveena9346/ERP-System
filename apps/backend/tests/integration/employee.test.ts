import { describe, it, expect } from 'vitest';
import { EmployeeService } from '../../src/services/employee.service.js';
import { EmployeeStatus } from '@erp/shared';

describe('Employee Management Integration Tests', () => {
  it('should list employees and support onboarding new employees', async () => {
    const initialList = await EmployeeService.getAll();
    expect(initialList.length).toBeGreaterThan(0);

    const created = await EmployeeService.create({
      firstName: 'Alice',
      lastName: 'Smith',
      email: 'alice.smith@enterprise.com',
      phone: '+1 555-9988',
      departmentId: 'dept-eng',
      designation: 'Frontend Engineer',
      joiningDate: '2026-08-01',
      salary: 110000.0
    });

    expect(created.id).toBeDefined();
    expect(created.employeeCode).toMatch(/^EMP-\d{4}$/);
    expect(created.status).toBe(EmployeeStatus.ACTIVE);

    const fetched = await EmployeeService.getById(created.id);
    expect(fetched?.email).toBe('alice.smith@enterprise.com');
  });
});
