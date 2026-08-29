import { PayrollService } from '../src/services/payroll.service.js';
import { InventoryService } from '../src/services/inventory.service.js';
import { InvoiceService } from '../src/services/invoice.service.js';
import { AuthService } from '../src/services/auth.service.js';
import { EmployeeService } from '../src/services/employee.service.js';
import { UserRole, ERPModule, ActionPermission, hasPermission, InvoiceStatus, EmployeeStatus } from '@erp/shared';

let passed = 0;
let failed = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`✓ [PASS] ${testName}`);
    passed++;
  } else {
    console.error(`✗ [FAIL] ${testName}`);
    failed++;
  }
}

async function runTests() {
  console.log('====================================================');
  console.log('  RUNNING AUTOMATED ERP SYSTEM SUITE (6 TEST CASES)');
  console.log('====================================================\n');

  // Test 1: Payroll Engine Statutory Tax Computation
  const tax1 = PayrollService.calculateStatutoryTax(25000);
  const tax2 = PayrollService.calculateStatutoryTax(50000);
  assert(tax1 === 2500 && tax2 === 6600, 'Test 1: Payroll Statutory Tax Computation ($25k & $50k)');

  // Test 2: Payroll Engine Complete Gross-to-Net Breakdown
  const payInput = { baseSalary: 8000, bonuses: 500, overtimeHours: 10, hourlyRate: 50, insuranceRate: 0.05 };
  const payResult = PayrollService.computePayroll(payInput);
  assert(payResult.grossSalary === 9250 && payResult.overtimePay === 750 && payResult.netPay > 0 && payResult.netPay < payResult.grossSalary, 'Test 2: Payroll Gross-to-Net Breakdown Calculation');

  // Test 3: Inventory Reorder Point Trigger Alerts & Stock Adjustments
  const reorderAlerts = await InventoryService.checkReorderAlerts();
  const adjusted = await InventoryService.adjustStock('PROD-001', 5, 'Delivery restock');
  assert(reorderAlerts.some((p) => p.sku === 'PROD-002') && adjusted.totalQuantity === 30, 'Test 3: Inventory Reorder Point Alerts & Stock Adjustments');

  // Test 4: Invoice Line Totals & Payment Recording Balance Updates
  const invTotals = InvoiceService.computeInvoiceTotals([{ quantity: 2, unitPrice: 100, taxRate: 10 }], 10);
  const invoice = await InvoiceService.create({ customerId: 'cust-test', customerName: 'Test Client', dueDate: '2026-09-30', items: [{ description: 'Item 1', quantity: 1, unitPrice: 100, taxRate: 10 }] });
  const paidInvoice = await InvoiceService.recordPayment(invoice.id, 110);
  assert(invTotals.totalAmount === 210 && paidInvoice.balanceDue === 0 && paidInvoice.status === InvoiceStatus.PAID, 'Test 4: Invoice Line Totals & Payment Recording Balance Updates');

  // Test 5: Authentication & User Registration
  const authRes = await AuthService.login({ email: 'admin@enterprise.com', password: 'password123' });
  const regUser = await AuthService.register({ email: `test.user.${Date.now()}@enterprise.com`, password: 'Password123!', firstName: 'Test', lastName: 'User', role: UserRole.EMPLOYEE });
  assert(authRes.user.role === UserRole.SUPER_ADMIN && regUser.user.id !== undefined, 'Test 5: Authentication & User Registration');

  // Test 6: RBAC Authorization Matrix Enforcement
  const superAdminAccess = hasPermission(UserRole.SUPER_ADMIN, ERPModule.PAYROLL, ActionPermission.EXECUTE);
  const employeeAccess = hasPermission(UserRole.EMPLOYEE, ERPModule.PAYROLL, ActionPermission.EXECUTE);
  assert(superAdminAccess === true && employeeAccess === false, 'Test 6: RBAC Matrix Authorization Guard Enforcement');

  console.log('\n====================================================');
  console.log(`  RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Test Suite Exception:', err);
  process.exit(1);
});
