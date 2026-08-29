import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Invoice, InvoiceStatus } from '@erp/shared';

const MOCK_INVOICES: Invoice[] = [
  { id: 'inv-001', invoiceNumber: 'INV-2026-001', customerId: 'cust-001', customerName: 'Acme Corporation', issueDate: '2026-08-01', dueDate: '2026-08-31', items: [], subtotal: 4999.98, taxTotal: 499.99, discount: 0, totalAmount: 5499.97, amountPaid: 2000.0, balanceDue: 3499.97, status: InvoiceStatus.PARTIALLY_PAID, createdAt: '2026-08-01', updatedAt: '2026-08-15' }
];

export const InvoicePage: React.FC = () => {
  const columns: Column<Invoice>[] = [
    { header: 'Invoice #', accessorKey: 'invoiceNumber' },
    { header: 'Customer', accessorKey: 'customerName' },
    { header: 'Issue Date', accessorKey: 'issueDate' },
    { header: 'Due Date', accessorKey: 'dueDate' },
    { header: 'Total Value', cell: (row) => `$${row.totalAmount.toLocaleString()}` },
    { header: 'Paid', cell: (row) => `$${row.amountPaid.toLocaleString()}` },
    { header: 'Balance Due', cell: (row) => <strong style={{ color: 'var(--warning)' }}>${row.balanceDue.toLocaleString()}</strong> },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Invoicing & Billing Engine</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Customer invoices, automated tax calculations, payment recordings, and balance tracking.</p>
      </div>

      <DataTable title="Invoices Directory" data={MOCK_INVOICES} columns={columns} />
    </div>
  );
};
