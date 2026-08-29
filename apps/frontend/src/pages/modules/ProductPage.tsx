import React from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Product } from '@erp/shared';

const MOCK_PRODUCTS: Product[] = [
  { id: 'prod-001', sku: 'PROD-001', name: 'Enterprise Server Rack 42U', description: 'Standard 42U heavy duty server rack cabinet', category: 'Hardware', unitPrice: 2499.99, costPrice: 1600.0, reorderPoint: 10, totalQuantity: 25, unitOfMeasure: 'PCS', createdAt: '2026-01-01', updatedAt: '2026-08-01' },
  { id: 'prod-002', sku: 'PROD-002', name: 'Gigabit Managed Switch 48-Port', description: 'L3 Managed Gigabit Ethernet Switch with 4 SFP+ Uplinks', category: 'Networking', unitPrice: 899.50, costPrice: 550.0, reorderPoint: 15, totalQuantity: 8, unitOfMeasure: 'PCS', createdAt: '2026-01-01', updatedAt: '2026-08-01' }
];

export const ProductPage: React.FC = () => {
  const columns: Column<Product>[] = [
    { header: 'SKU', accessorKey: 'sku' },
    { header: 'Product Name', accessorKey: 'name' },
    { header: 'Category', accessorKey: 'category' },
    { header: 'Selling Price', cell: (row) => `$${row.unitPrice.toLocaleString()}` },
    { header: 'Cost Price', cell: (row) => `$${row.costPrice.toLocaleString()}` },
    { header: 'Stock Qty', cell: (row) => `${row.totalQuantity} ${row.unitOfMeasure}` }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Product Master Catalog</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Product SKUs, selling prices, cost structures, and reorder point parameters.</p>
      </div>

      <DataTable title="Master Catalog SKUs" data={MOCK_PRODUCTS} columns={columns} />
    </div>
  );
};
