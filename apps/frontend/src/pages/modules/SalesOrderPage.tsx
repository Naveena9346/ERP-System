import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { SalesOrder, OrderStatus } from '@erp/shared';

const MOCK_SOS: SalesOrder[] = [
  { id: 'so-001', soNumber: 'SO-2026-001', customerId: 'cust-001', customerName: 'Acme Corporation', orderDate: '2026-08-25', items: [], subtotal: 5000.0, taxAmount: 500.0, discountAmount: 0, totalAmount: 5500.0, status: OrderStatus.FULFILLED, createdAt: '2026-08-25', updatedAt: '2026-08-27' }
];

export const SalesOrderPage: React.FC = () => {
  const columns: Column<SalesOrder>[] = [
    { header: 'SO Number', accessorKey: 'soNumber' },
    { header: 'Customer', accessorKey: 'customerName' },
    { header: 'Order Date', accessorKey: 'orderDate' },
    { header: 'Subtotal', cell: (row) => `$${row.subtotal.toLocaleString()}` },
    { header: 'Total Value', cell: (row) => <strong style={{ color: 'var(--primary)' }}>${row.totalAmount.toLocaleString()}</strong> },
    { header: 'Status', cell: (row) => <span className="badge approved">{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Sales Orders & Fulfillment</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Customer sales orders, fulfillment state, tax amounts, and invoice generation triggers.</p>
      </div>

      <DataTable title="Sales Orders" data={MOCK_SOS} columns={columns} />
    </div>
  );
};
