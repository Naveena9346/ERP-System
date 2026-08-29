import { describe, it, expect } from 'vitest';
import { InvoiceService } from '../../src/services/invoice.service.js';
import { InvoiceStatus } from '@erp/shared';

describe('Invoice & Billing Unit Tests', () => {
  it('should accurately compute invoice line items, tax totals, and subtotal', () => {
    const items = [
      { quantity: 2, unitPrice: 100, taxRate: 10 }, // $200 sub + $20 tax
      { quantity: 1, unitPrice: 50, taxRate: 5 }   // $50 sub + $2.50 tax
    ];

    const totals = InvoiceService.computeInvoiceTotals(items, 10); // $10 discount

    expect(totals.subtotal).toBe(250);
    expect(totals.taxTotal).toBe(22.5);
    expect(totals.totalAmount).toBe(262.5);
  });

  it('should record invoice payments and update balance due status', async () => {
    const newInvoice = await InvoiceService.create({
      customerId: 'cust-test',
      customerName: 'Test Client Ltd',
      dueDate: '2026-09-30',
      items: [{ description: 'Consulting Services', quantity: 10, unitPrice: 100, taxRate: 10 }]
    });

    expect(newInvoice.totalAmount).toBe(1100);
    expect(newInvoice.balanceDue).toBe(1100);

    // Record partial payment
    const partial = await InvoiceService.recordPayment(newInvoice.id, 500);
    expect(partial.amountPaid).toBe(500);
    expect(partial.balanceDue).toBe(600);
    expect(partial.status).toBe(InvoiceStatus.PARTIALLY_PAID);

    // Complete remaining payment
    const full = await InvoiceService.recordPayment(newInvoice.id, 600);
    expect(full.amountPaid).toBe(1100);
    expect(full.balanceDue).toBe(0);
    expect(full.status).toBe(InvoiceStatus.PAID);
  });
});
