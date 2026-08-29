import React, { useState, useEffect } from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Modal } from '../../components/ui/Modal.js';
import { Product } from '@erp/shared';
import { Trash2 } from 'lucide-react';

const INITIAL_PRODUCTS: Product[] = [
  { id: 'prod-001', sku: 'PROD-001', name: 'Enterprise Server Rack 42U', description: 'Standard 42U heavy duty server rack cabinet', category: 'Hardware', unitPrice: 2499.99, costPrice: 1600.0, reorderPoint: 10, totalQuantity: 25, unitOfMeasure: 'PCS', createdAt: '2026-01-01', updatedAt: '2026-08-01' },
  { id: 'prod-002', sku: 'PROD-002', name: 'Gigabit Managed Switch 48-Port', description: 'L3 Managed Gigabit Ethernet Switch with 4 SFP+ Uplinks', category: 'Networking', unitPrice: 899.50, costPrice: 550.0, reorderPoint: 15, totalQuantity: 8, unitOfMeasure: 'PCS', createdAt: '2026-01-01', updatedAt: '2026-08-01' }
];

export const ProductPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Hardware',
    unitPrice: '1200',
    costPrice: '750',
    totalQuantity: '20'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.data && Array.isArray(data.data)) {
          setProducts(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      sku: `PROD-${100 + products.length + 1}`,
      name: formData.name,
      description: 'Enterprise catalog item',
      category: formData.category,
      unitPrice: parseFloat(formData.unitPrice) || 1000,
      costPrice: parseFloat(formData.costPrice) || 600,
      reorderPoint: 5,
      totalQuantity: parseInt(formData.totalQuantity, 10) || 10,
      unitOfMeasure: 'PCS',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setProducts([newProd, ...products]);
    setIsModalOpen(false);
    setFormData({ name: '', category: 'Hardware', unitPrice: '1200', costPrice: '750', totalQuantity: '20' });
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const columns: Column<Product>[] = [
    { header: 'SKU', accessorKey: 'sku' },
    { header: 'Product Name', accessorKey: 'name' },
    { header: 'Category', accessorKey: 'category' },
    { header: 'Selling Price', cell: (row) => `$${row.unitPrice ? row.unitPrice.toLocaleString() : '0'}` },
    { header: 'Cost Price', cell: (row) => `$${row.costPrice ? row.costPrice.toLocaleString() : '0'}` },
    { header: 'Stock Qty', cell: (row) => `${row.totalQuantity || 0} ${row.unitOfMeasure || 'PCS'}` },
    {
      header: 'Actions',
      cell: (row) => (
        <button
          onClick={() => handleDelete(row.id)}
          className="btn btn-outline"
          style={{ padding: '4px 8px', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
          title="Delete Product"
        >
          <Trash2 size={14} />
        </button>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Product Master Catalog</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Product SKUs, selling prices, cost structures, and reorder point parameters.</p>
      </div>

      <DataTable
        title="Master Catalog SKUs"
        data={products}
        columns={columns}
        onAddClick={() => setIsModalOpen(true)}
        addButtonLabel="Add Product"
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Product to Master Catalog">
        <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Product Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Fiber Optic Transceiver Module 10G"
              style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              >
                <option value="Hardware">Hardware</option>
                <option value="Networking">Networking</option>
                <option value="Storage">Storage</option>
                <option value="Peripherals">Peripherals</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Stock Quantity</label>
              <input
                type="number"
                value={formData.totalQuantity}
                onChange={(e) => setFormData({ ...formData, totalQuantity: e.target.value })}
                placeholder="20"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Selling Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                placeholder="1200.00"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Cost Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.costPrice}
                onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                placeholder="750.00"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">Save Product</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
