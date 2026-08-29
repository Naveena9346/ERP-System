import React, { useState } from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Employee, EmployeeStatus } from '@erp/shared';

const MOCK_EMPLOYEES: Employee[] = [
  { id: 'emp-001', employeeCode: 'EMP-1001', firstName: 'Sarah', lastName: 'Connor', email: 'sarah.connor@enterprise.com', phone: '+1 555-0101', departmentId: 'dept-eng', departmentName: 'Engineering & IT', designation: 'Senior Software Architect', joiningDate: '2022-01-15', salary: 135000.0, status: EmployeeStatus.ACTIVE, createdAt: '2022-01-15', updatedAt: '2026-08-01' },
  { id: 'emp-002', employeeCode: 'EMP-1002', firstName: 'David', lastName: 'Miller', email: 'david.miller@enterprise.com', phone: '+1 555-0102', departmentId: 'dept-fin', departmentName: 'Finance & Accounting', designation: 'Lead Financial Analyst', joiningDate: '2021-06-01', salary: 95000.0, status: EmployeeStatus.ACTIVE, createdAt: '2021-06-01', updatedAt: '2026-08-01' },
  { id: 'emp-003', employeeCode: 'EMP-1003', firstName: 'Alex', lastName: 'Rodriguez', email: 'alex.r@enterprise.com', phone: '+1 555-0103', departmentId: 'dept-sales', departmentName: 'Sales & Marketing', designation: 'Account Executive', joiningDate: '2023-03-10', salary: 82000.0, status: EmployeeStatus.PROBATION, createdAt: '2023-03-10', updatedAt: '2026-08-01' }
];

export const EmployeePage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);

  const columns: Column<Employee>[] = [
    { header: 'Code', accessorKey: 'employeeCode' },
    { header: 'Full Name', cell: (row) => `${row.firstName} ${row.lastName}` },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Department', accessorKey: 'departmentName' },
    { header: 'Designation', accessorKey: 'designation' },
    { header: 'Salary', cell: (row) => `$${row.salary.toLocaleString()}` },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Employee Directory</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage personnel profiles, designations, department linkages, and employment status.</p>
      </div>

      <DataTable title="Personnel Directory" data={employees} columns={columns} searchPlaceholder="Search employees by name, email, code..." />
    </div>
  );
};
