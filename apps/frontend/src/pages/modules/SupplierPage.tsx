import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Supplier } from '@erp/shared';

const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'sup-001', name: 'TechSupply Distribution', contactPerson: 'John Miller', email: 'john@techsupply.com', phone: '+1 800-555-9000', address: '12 Logistics Hub, Memphis TN', rating: 4.8, paymentTerms: 'NET_30', status: 'ACTIVE', createdAt: '2026-01-15', updatedAt: '2026-08-01' }
];

export const SupplierPage: React.FC = () => {
  const columns: Column<Supplier>[] = [
    { header: 'Supplier Name', accessorKey: 'name' },
    { header: 'Contact Person', accessorKey: 'contactPerson' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Rating Score', cell: (row) => `${row.rating} / 5.0` },
    { header: 'Terms', accessorKey: 'paymentTerms' },
    { header: 'Status', cell: (row) => <span className="badge active">{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Supplier Management</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Vendor directory, performance ratings, lead times, and contract terms.</p>
      </div>

      <DataTable title="Approved Suppliers" data={MOCK_SUPPLIERS} columns={columns} />
    </div>
  );
};
