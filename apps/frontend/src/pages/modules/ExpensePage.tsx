import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { ExpenseClaim, RequestStatus } from '@erp/shared';

const MOCK_EXPENSES: ExpenseClaim[] = [
  { id: 'exp-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', category: 'Travel & Lodging', amount: 450.0, claimDate: '2026-08-20', description: 'Tech Conference flight ticket', status: RequestStatus.APPROVED, createdAt: '2026-08-20', updatedAt: '2026-08-21' }
];

export const ExpensePage: React.FC = () => {
  const columns: Column<ExpenseClaim>[] = [
    { header: 'Employee', accessorKey: 'employeeName' },
    { header: 'Category', accessorKey: 'category' },
    { header: 'Amount', cell: (row) => `$${row.amount.toLocaleString()}` },
    { header: 'Claim Date', accessorKey: 'claimDate' },
    { header: 'Description', accessorKey: 'description' },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Expense Tracking & Reimbursement</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Employee expense claims, receipt management, category budgets, and managerial approvals.</p>
      </div>

      <DataTable title="Expense Claims" data={MOCK_EXPENSES} columns={columns} />
    </div>
  );
};
