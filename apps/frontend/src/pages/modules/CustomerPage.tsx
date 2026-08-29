import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Customer } from '@erp/shared';

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'cust-001', name: 'Acme Global Corp', companyName: 'Acme Corporation', email: 'procurement@acmeglobal.com', phone: '+1 555-0144', address: '100 Industrial Parkway, Chicago IL', industry: 'Manufacturing', creditLimit: 50000.0, status: 'ACTIVE_CUSTOMER', totalPurchases: 145000.0, createdAt: '2026-01-10', updatedAt: '2026-08-01' }
];

export const CustomerPage: React.FC = () => {
  const columns: Column<Customer>[] = [
    { header: 'Client Name', accessorKey: 'name' },
    { header: 'Company', accessorKey: 'companyName' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Credit Limit', cell: (row) => `$${row.creditLimit.toLocaleString()}` },
    { header: 'Total Purchases', cell: (row) => `$${row.totalPurchases.toLocaleString()}` },
    { header: 'Status', cell: (row) => <span className="badge active">{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Customer Relationship Management (CRM)</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Client accounts directory, lead pipelines, credit limits, and sales history.</p>
      </div>

      <DataTable title="Customer Directory" data={MOCK_CUSTOMERS} columns={columns} />
    </div>
  );
};
