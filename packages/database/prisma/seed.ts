import { UserRole, EmployeeStatus, AttendanceStatus, LeaveType, RequestStatus, TaskPriority, TaskStatus, OrderStatus, InvoiceStatus } from '@erp/shared';

export const INITIAL_DEPARTMENTS = [
  { name: 'Executive Management', code: 'EXEC', description: 'C-Suite and Executive Leadership', budgetAllocated: 500000.0, headcountLimit: 5 },
  { name: 'Human Resources', code: 'HR', description: 'Talent Acquisition, Payroll, Employee Welfare', budgetAllocated: 250000.0, headcountLimit: 15 },
  { name: 'Engineering & IT', code: 'ENG', description: 'Product Development, DevOps, Tech Support', budgetAllocated: 1200000.0, headcountLimit: 50 },
  { name: 'Finance & Accounting', code: 'FIN', description: 'Financial Ledger, Tax Compliance, Accounts Receivable/Payable', budgetAllocated: 350000.0, headcountLimit: 12 },
  { name: 'Sales & Marketing', code: 'SALES', description: 'Customer Acquisition, CRM, Field Sales, Campaigns', budgetAllocated: 800000.0, headcountLimit: 30 },
  { name: 'Supply Chain & Inventory', code: 'SCM', description: 'Warehouse Operations, Logistics, Procurement', budgetAllocated: 600000.0, headcountLimit: 25 }
];

export const INITIAL_PRODUCTS = [
  { sku: 'PROD-001', name: 'Enterprise Server Rack 42U', category: 'Hardware', unitPrice: 2499.99, costPrice: 1600.0, reorderPoint: 5, totalQuantity: 25, unitOfMeasure: 'PCS' },
  { sku: 'PROD-002', name: 'Gigabit Managed Switch 48-Port', category: 'Networking', unitPrice: 899.50, costPrice: 550.0, reorderPoint: 10, totalQuantity: 45, unitOfMeasure: 'PCS' },
  { sku: 'PROD-003', name: 'Ergonomic Executive Office Chair', category: 'Furniture', unitPrice: 349.00, costPrice: 180.0, reorderPoint: 15, totalQuantity: 60, unitOfMeasure: 'PCS' },
  { sku: 'PROD-004', name: 'Ultra-Wide 34-inch Monitor 4K', category: 'Electronics', unitPrice: 650.00, costPrice: 420.0, reorderPoint: 8, totalQuantity: 30, unitOfMeasure: 'PCS' },
  { sku: 'PROD-005', name: 'Wireless Noise-Canceling Headset', category: 'Accessories', unitPrice: 199.99, costPrice: 110.0, reorderPoint: 20, totalQuantity: 80, unitOfMeasure: 'PCS' }
];

export const INITIAL_CUSTOMERS = [
  { name: 'Acme Global Corp', companyName: 'Acme Corporation', email: 'procurement@acmeglobal.com', phone: '+1 555-0144', address: '100 Industrial Parkway, Chicago IL', industry: 'Manufacturing', creditLimit: 50000.0 },
  { name: 'Apex Software Solutions', companyName: 'Apex Inc.', email: 'billing@apexsoft.io', phone: '+1 555-0188', address: '450 Tech Avenue, San Francisco CA', industry: 'Technology', creditLimit: 75000.0 },
  { name: 'Summit Healthcare Systems', companyName: 'Summit Health', email: 'accounts@summithealth.org', phone: '+1 555-0122', address: '800 Medical Center Drive, Boston MA', industry: 'Healthcare', creditLimit: 100000.0 }
];

export const INITIAL_SUPPLIERS = [
  { name: 'TechSupply Distribution', contactPerson: 'John Miller', email: 'john@techsupply.com', phone: '+1 800-555-9000', address: '12 Logistics Hub, Memphis TN', rating: 4.8, paymentTerms: 'NET_30' },
  { name: 'Global Logistics Partners', contactPerson: 'Sarah Jenkins', email: 'sjenkins@globallog.com', phone: '+1 800-555-4321', address: '77 Freight Way, Dallas TX', rating: 4.5, paymentTerms: 'NET_60' }
];

export const INITIAL_CHART_OF_ACCOUNTS = [
  { accountCode: '1000', accountName: 'Cash and Cash Equivalents', accountType: 'ASSET', balance: 450000.0 },
  { accountCode: '1100', accountName: 'Accounts Receivable', accountType: 'ASSET', balance: 125000.0 },
  { accountCode: '1200', accountName: 'Inventory Asset', accountType: 'ASSET', balance: 210000.0 },
  { accountCode: '2000', accountName: 'Accounts Payable', accountType: 'LIABILITY', balance: 85000.0 },
  { accountCode: '3000', accountName: 'Common Stock Equity', accountType: 'EQUITY', balance: 500000.0 },
  { accountCode: '4000', accountName: 'Sales Revenue', accountType: 'REVENUE', balance: 650000.0 },
  { accountCode: '5000', accountName: 'Payroll Expense', accountType: 'EXPENSE', balance: 320000.0 },
  { accountCode: '5100', accountName: 'Office & Admin Expense', accountType: 'EXPENSE', balance: 45000.0 }
];

console.log('ERP Seeder Mock Data Definition Ready.');
