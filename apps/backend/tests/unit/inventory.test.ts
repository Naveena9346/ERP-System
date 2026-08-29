import { describe, it, expect } from 'vitest';
import { InventoryService } from '../../src/services/inventory.service.js';

describe('Inventory Management Unit Tests', () => {
  it('should retrieve product list and verify reorder point trigger alerts', async () => {
    const products = await InventoryService.getAllProducts();
    expect(products.length).toBeGreaterThan(0);

    const reorderAlerts = await InventoryService.checkReorderAlerts();
    expect(Array.isArray(reorderAlerts)).toBe(true);
    // Product PROD-002 totalQuantity (8) <= reorderPoint (15)
    expect(reorderAlerts.some((p) => p.sku === 'PROD-002')).toBe(true);
  });

  it('should adjust product stock levels and prevent negative inventory balances', async () => {
    const updated = await InventoryService.adjustStock('PROD-001', 5, 'Restock delivery');
    expect(updated.totalQuantity).toBe(30);

    await expect(
      InventoryService.adjustStock('PROD-001', -100, 'Invalid reduction')
    ).rejects.toThrow(/Insufficient inventory/);
  });
});
