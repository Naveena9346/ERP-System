import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { ChartOfAccount } from '@erp/shared';

const MOCK_ACCOUNTS: ChartOfAccount[] = [
  { id: 'acc-1000', accountCode: '1000', accountName: 'Cash and Cash Equivalents', accountType: 'ASSET', balance: 450000.0, isActive: true, createdAt: '2026-01-01', updatedAt: '2026-08-01' },
  { id: 'acc-1100', accountCode: '1100', accountName: 'Accounts Receivable', accountType: 'ASSET', balance: 125000.0, isActive: true, createdAt: '2026-01-01', updatedAt: '2026-08-01' },
  { id: 'acc-2000', accountCode: '2000', accountName: 'Accounts Payable', accountType: 'LIABILITY', balance: 85000.0, isActive: true, createdAt: '2026-01-01', updatedAt: '2026-08-01' },
  { id: 'acc-4000', accountCode: '4000', accountName: 'Sales Revenue', accountType: 'REVENUE', balance: 650000.0, isActive: true, createdAt: '2026-01-01', updatedAt: '2026-08-01' }
];

export const FinancePage: React.FC = () => {
  const columns: Column<ChartOfAccount>[] = [
    { header: 'Account Code', accessorKey: 'accountCode' },
    { header: 'Account Name', accessorKey: 'accountName' },
    { header: 'Account Type', cell: (row) => <span className="badge active">{row.accountType}</span> },
    { header: 'Current Balance', cell: (row) => <strong style={{ color: 'var(--success)' }}>${row.balance.toLocaleString()}</strong> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Finance & Chart of Accounts</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>General Ledger, Chart of Accounts, double-entry bookkeeping journal entries, and financial statements.</p>
      </div>

      <DataTable title="Chart of Accounts Ledger" data={MOCK_ACCOUNTS} columns={columns} />
    </div>
  );
};
