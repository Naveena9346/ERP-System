import { Invoice, InvoiceItem, InvoiceStatus } from '@erp/shared';

export interface CreateInvoiceDTO {
  customerId: string;
  customerName: string;
  dueDate: string;
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    taxRate?: number;
  }>;
  discount?: number;
}

const MOCK_INVOICES: Map<string, Invoice> = new Map([
  [
    'inv-001',
    {
      id: 'inv-001',
      invoiceNumber: 'INV-2026-001',
      customerId: 'cust-001',
      customerName: 'Acme Corporation',
      issueDate: '2026-08-01',
      dueDate: '2026-08-31',
      items: [
        { description: 'Enterprise Server Rack 42U', quantity: 2, unitPrice: 2499.99, taxRate: 10.0, totalAmount: 5499.98 }
      ],
      subtotal: 4999.98,
      taxTotal: 499.99,
      discount: 0,
      totalAmount: 5499.97,
      amountPaid: 2000.0,
      balanceDue: 3499.97,
      status: InvoiceStatus.PARTIALLY_PAID,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
]);

export class InvoiceService {
  public static computeInvoiceTotals(
    items: Array<{ quantity: number; unitPrice: number; taxRate?: number }>,
    discount = 0
  ): { subtotal: number; taxTotal: number; totalAmount: number } {
    let subtotal = 0;
    let taxTotal = 0;

    for (const item of items) {
      const itemSubtotal = item.quantity * item.unitPrice;
      const itemTax = itemSubtotal * ((item.taxRate || 0) / 100);
      subtotal += itemSubtotal;
      taxTotal += itemTax;
    }

    subtotal = Math.round(subtotal * 100) / 100;
    taxTotal = Math.round(taxTotal * 100) / 100;
    const totalAmount = Math.round((subtotal + taxTotal - discount) * 100) / 100;

    return { subtotal, taxTotal, totalAmount };
  }

  public static async create(dto: CreateInvoiceDTO): Promise<Invoice> {
    const formattedItems: InvoiceItem[] = dto.items.map((item) => {
      const taxRate = item.taxRate || 10.0;
      const sub = item.quantity * item.unitPrice;
      const tax = sub * (taxRate / 100);
      return {
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        taxRate,
        totalAmount: Math.round((sub + tax) * 100) / 100
      };
    });

    const totals = this.computeInvoiceTotals(dto.items, dto.discount || 0);

    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: dto.customerId,
      customerName: dto.customerName,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: dto.dueDate,
      items: formattedItems,
      subtotal: totals.subtotal,
      taxTotal: totals.taxTotal,
      discount: dto.discount || 0,
      totalAmount: totals.totalAmount,
      amountPaid: 0,
      balanceDue: totals.totalAmount,
      status: InvoiceStatus.SENT,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    MOCK_INVOICES.set(newInvoice.id, newInvoice);
    return newInvoice;
  }

  public static async recordPayment(invoiceId: string, paymentAmount: number): Promise<Invoice> {
    const invoice = MOCK_INVOICES.get(invoiceId);
    if (!invoice) {
      throw new Error(`Invoice with ID '${invoiceId}' not found.`);
    }

    if (paymentAmount <= 0) {
      throw new Error('Payment amount must be greater than zero.');
    }

    if (paymentAmount > invoice.balanceDue) {
      throw new Error(`Payment amount ($${paymentAmount}) exceeds remaining balance due ($${invoice.balanceDue}).`);
    }

    invoice.amountPaid = Math.round((invoice.amountPaid + paymentAmount) * 100) / 100;
    invoice.balanceDue = Math.round((invoice.totalAmount - invoice.amountPaid) * 100) / 100;

    if (invoice.balanceDue === 0) {
      invoice.status = InvoiceStatus.PAID;
    } else {
      invoice.status = InvoiceStatus.PARTIALLY_PAID;
    }

    invoice.updatedAt = new Date().toISOString();
    MOCK_INVOICES.set(invoiceId, invoice);
    return invoice;
  }

  public static async getAll(): Promise<Invoice[]> {
    return Array.from(MOCK_INVOICES.values());
  }
}
