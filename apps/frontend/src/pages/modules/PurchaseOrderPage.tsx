import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { PurchaseOrder, OrderStatus } from '@erp/shared';

const MOCK_POS: PurchaseOrder[] = [
  { id: 'po-001', poNumber: 'PO-2026-001', supplierId: 'sup-001', supplierName: 'TechSupply Distribution', orderDate: '2026-08-20', expectedDeliveryDate: '2026-09-01', totalAmount: 18500.0, status: OrderStatus.APPROVED, items: [], createdAt: '2026-08-20', updatedAt: '2026-08-21' }
];

export const PurchaseOrderPage: React.FC = () => {
  const columns: Column<PurchaseOrder>[] = [
    { header: 'PO Number', accessorKey: 'poNumber' },
    { header: 'Supplier', accessorKey: 'supplierName' },
    { header: 'Order Date', accessorKey: 'orderDate' },
    { header: 'Expected Delivery', accessorKey: 'expectedDeliveryDate' },
    { header: 'Total Value', cell: (row) => `$${row.totalAmount.toLocaleString()}` },
    { header: 'Status', cell: (row) => <span className="badge approved">{row.status}</span> }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Purchase Order Procurement</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Purchase requisitions, supplier PO issuance, approval chains, and GRN tracking.</p>
      </div>

      <DataTable title="Purchase Orders" data={MOCK_POS} columns={columns} />
    </div>
  );
};
