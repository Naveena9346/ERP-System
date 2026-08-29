import { Product, WarehouseStock } from '@erp/shared';

const MOCK_PRODUCTS: Map<string, Product> = new Map([
  [
    'prod-001',
    {
      id: 'prod-001',
      sku: 'PROD-001',
      name: 'Enterprise Server Rack 42U',
      description: 'Standard 42U heavy duty server rack cabinet',
      category: 'Hardware',
      unitPrice: 2499.99,
      costPrice: 1600.0,
      reorderPoint: 10,
      totalQuantity: 25,
      unitOfMeasure: 'PCS',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  [
    'prod-002',
    {
      id: 'prod-002',
      sku: 'PROD-002',
      name: 'Gigabit Managed Switch 48-Port',
      description: 'L3 Managed Gigabit Ethernet Switch with 4 SFP+ Uplinks',
      category: 'Networking',
      unitPrice: 899.50,
      costPrice: 550.0,
      reorderPoint: 15,
      totalQuantity: 8, // Low stock trigger!
      unitOfMeasure: 'PCS',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
]);

export class InventoryService {
  public static async getAllProducts(): Promise<Product[]> {
    return Array.from(MOCK_PRODUCTS.values());
  }

  public static async getProductBySku(sku: string): Promise<Product | null> {
    return Array.from(MOCK_PRODUCTS.values()).find((p) => p.sku === sku) || null;
  }

  public static async checkReorderAlerts(): Promise<Product[]> {
    return Array.from(MOCK_PRODUCTS.values()).filter(
      (product) => product.totalQuantity <= product.reorderPoint
    );
  }

  public static async adjustStock(sku: string, quantityDelta: number, reason: string): Promise<Product> {
    const product = await this.getProductBySku(sku);
    if (!product) {
      throw new Error(`Product with SKU '${sku}' does not exist.`);
    }

    const newQuantity = product.totalQuantity + quantityDelta;
    if (newQuantity < 0) {
      throw new Error(`Insufficient inventory for SKU '${sku}'. Current stock: ${product.totalQuantity}, Requested reduction: ${Math.abs(quantityDelta)}.`);
    }

    product.totalQuantity = newQuantity;
    product.updatedAt = new Date().toISOString();
    MOCK_PRODUCTS.set(product.id, product);

    return product;
  }
}
