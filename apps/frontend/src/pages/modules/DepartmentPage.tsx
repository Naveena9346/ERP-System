import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Department } from '@erp/shared';

const MOCK_DEPTS: Department[] = [
  { id: 'dept-exec', name: 'Executive Management', code: 'EXEC', budgetAllocated: 500000.0, budgetSpent: 120000.0, headcountLimit: 5, currentHeadcount: 3, createdAt: '2026-01-01', updatedAt: '2026-01-01' },
  { id: 'dept-eng', name: 'Engineering & IT', code: 'ENG', budgetAllocated: 1200000.0, budgetSpent: 450000.0, headcountLimit: 50, currentHeadcount: 32, createdAt: '2026-01-01', updatedAt: '2026-01-01' },
  { id: 'dept-fin', name: 'Finance & Accounting', code: 'FIN', budgetAllocated: 350000.0, budgetSpent: 90000.0, headcountLimit: 12, currentHeadcount: 8, createdAt: '2026-01-01', updatedAt: '2026-01-01' }
];

export const DepartmentPage: React.FC = () => {
  const columns: Column<Department>[] = [
    { header: 'Code', accessorKey: 'code' },
    { header: 'Department Name', accessorKey: 'name' },
    { header: 'Headcount', cell: (row) => `${row.currentHeadcount} / ${row.headcountLimit}` },
    { header: 'Budget Allocated', cell: (row) => `$${row.budgetAllocated.toLocaleString()}` },
    { header: 'Budget Spent', cell: (row) => `$${row.budgetSpent.toLocaleString()}` }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Department Management</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Organizational hierarchy, cost center budget tracking, and headcount limits.</p>
      </div>

      <DataTable title="Departments Directory" data={MOCK_DEPTS} columns={columns} />
    </div>
  );
};
