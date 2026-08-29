import React, { useState, useEffect } from 'react';
import { DataTable, Column } from '../../components/ui/DataTable.js';
import { Modal } from '../../components/ui/Modal.js';
import { Invoice, InvoiceStatus } from '@erp/shared';
import { Trash2, CheckCircle2 } from 'lucide-react';

const INITIAL_INVOICES: Invoice[] = [
  { id: 'inv-001', invoiceNumber: 'INV-2026-001', customerId: 'cust-001', customerName: 'Acme Corporation', issueDate: '2026-08-01', dueDate: '2026-08-31', items: [], subtotal: 4999.98, taxTotal: 499.99, discount: 0, totalAmount: 5499.97, amountPaid: 2000.0, balanceDue: 3499.97, status: InvoiceStatus.PARTIALLY_PAID, createdAt: '2026-08-01', updatedAt: '2026-08-15' }
];

export const InvoicePage: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    totalAmount: '3500',
    amountPaid: '0',
    dueDate: '2026-09-30'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/invoices')
      .then((res) => res.json())
      .then((data) => {
        if (data.data && Array.isArray(data.data)) {
          setInvoices(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName) return;

    const total = parseFloat(formData.totalAmount) || 3500;
    const paid = parseFloat(formData.amountPaid) || 0;
    const balance = Math.max(0, total - paid);

    let status = InvoiceStatus.PENDING;
    if (paid >= total) status = InvoiceStatus.PAID;
    else if (paid > 0) status = InvoiceStatus.PARTIALLY_PAID;

    const newInv: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${100 + invoices.length + 1}`,
      customerId: 'cust-gen',
      customerName: formData.customerName,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: formData.dueDate || '2026-09-30',
      items: [],
      subtotal: total * 0.9,
      taxTotal: total * 0.1,
      discount: 0,
      totalAmount: total,
      amountPaid: paid,
      balanceDue: balance,
      status: status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setInvoices([newInv, ...invoices]);
    setIsModalOpen(false);
    setFormData({ customerName: '', totalAmount: '3500', amountPaid: '0', dueDate: '2026-09-30' });
  };

  const handleMarkPaid = (id: string) => {
    setInvoices(
      invoices.map((inv) => {
        if (inv.id === id) {
          return {
            ...inv,
            amountPaid: inv.totalAmount,
            balanceDue: 0,
            status: InvoiceStatus.PAID
          };
        }
        return inv;
      })
    );
  };

  const handleDelete = (id: string) => {
    setInvoices(invoices.filter((i) => i.id !== id));
  };

  const columns: Column<Invoice>[] = [
    { header: 'Invoice #', accessorKey: 'invoiceNumber' },
    { header: 'Customer', accessorKey: 'customerName' },
    { header: 'Issue Date', accessorKey: 'issueDate' },
    { header: 'Due Date', accessorKey: 'dueDate' },
    { header: 'Total Value', cell: (row) => `$${row.totalAmount ? row.totalAmount.toLocaleString() : '0'}` },
    { header: 'Paid', cell: (row) => `$${row.amountPaid ? row.amountPaid.toLocaleString() : '0'}` },
    { header: 'Balance Due', cell: (row) => <strong style={{ color: row.balanceDue > 0 ? 'var(--warning)' : 'var(--success)' }}>${row.balanceDue ? row.balanceDue.toLocaleString() : '0'}</strong> },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status ? row.status.toLowerCase() : 'pending'}`}>{row.status || 'PENDING'}</span> },
    {
      header: 'Actions',
      cell: (row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          {row.status !== InvoiceStatus.PAID && (
            <button
              onClick={() => handleMarkPaid(row.id)}
              className="btn btn-outline"
              style={{ padding: '4px 8px', color: 'var(--success)', borderColor: 'rgba(16, 185, 129, 0.3)' }}
              title="Mark Fully Paid"
            >
              <CheckCircle2 size={14} />
            </button>
          )}
          <button
            onClick={() => handleDelete(row.id)}
            className="btn btn-outline"
            style={{ padding: '4px 8px', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
            title="Delete Invoice"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Invoicing & Billing Engine</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Customer invoices, automated tax calculations, payment recordings, and balance tracking.</p>
      </div>

      <DataTable
        title="Invoices Directory"
        data={invoices}
        columns={columns}
        onAddClick={() => setIsModalOpen(true)}
        addButtonLabel="Create Invoice"
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Generate New Customer Invoice">
        <form onSubmit={handleAddInvoice} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Customer Name / Enterprise</label>
            <input
              type="text"
              required
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              placeholder="e.g. Acme Global Logistics"
              style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Invoice Total Amount ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.totalAmount}
                onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                placeholder="3500.00"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Initial Amount Paid ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.amountPaid}
                onChange={(e) => setFormData({ ...formData, amountPaid: e.target.value })}
                placeholder="0.00"
                style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Payment Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              style={{ width: '100%', padding: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">Generate Invoice</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
