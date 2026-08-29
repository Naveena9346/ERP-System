import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { WarehouseStock } from '@erp/shared';

const MOCK_STOCK: WarehouseStock[] = [
  { id: 'stk-001', productId: 'prod-001', productSku: 'PROD-001', productName: 'Enterprise Server Rack 42U', warehouseName: 'Main Hub Chicago', locationCode: 'BAY-A1-04', quantityOnHand: 25, reservedQuantity: 2, createdAt: '2026-08-01', updatedAt: '2026-08-28' },
  { id: 'stk-002', productId: 'prod-002', productSku: 'PROD-002', productName: 'Gigabit Managed Switch 48-Port', warehouseName: 'East Coast Hub Boston', locationCode: 'SHELF-B2', quantityOnHand: 8, reservedQuantity: 3, createdAt: '2026-08-01', updatedAt: '2026-08-28' }
];

export const InventoryPage: React.FC = () => {
  const columns: Column<WarehouseStock>[] = [
    { header: 'SKU Code', accessorKey: 'productSku' },
    { header: 'Product Name', accessorKey: 'productName' },
    { header: 'Warehouse Location', cell: (row) => `${row.warehouseName} (${row.locationCode})` },
    { header: 'On Hand', cell: (row) => <strong style={{ color: row.quantityOnHand <= 10 ? 'var(--warning)' : 'var(--text-main)' }}>{row.quantityOnHand} units</strong> },
    { header: 'Reserved', cell: (row) => `${row.reservedQuantity} units` }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Inventory Stock Control</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Multi-warehouse stock allocations, SKU quantity on hand, and reorder point alerts.</p>
      </div>

      <DataTable title="Stock Movements & Allocation" data={MOCK_STOCK} columns={columns} />
    </div>
  );
};
