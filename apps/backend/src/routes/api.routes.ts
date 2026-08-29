import { Router } from 'express';
import { ApiController } from '../controllers/api.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/rbac.middleware.js';
import { auditLogger } from '../middlewares/audit.middleware.js';
import { ERPModule, ActionPermission } from '@erp/shared';

const router = Router();

// Public Authentication Routes
router.post('/auth/register', ApiController.register);
router.post('/auth/login', ApiController.login);

// Protected Routes (Require Authentication)
router.use(authenticateToken);

router.get('/auth/me', ApiController.getProfile);

// Employee Management Routes
router.get(
  '/employees',
  authorize(ERPModule.EMPLOYEE, ActionPermission.READ),
  ApiController.getEmployees
);
router.post(
  '/employees',
  authorize(ERPModule.EMPLOYEE, ActionPermission.CREATE),
  auditLogger(ERPModule.EMPLOYEE, 'CREATE_EMPLOYEE'),
  ApiController.createEmployee
);

// Payroll Routes
router.post(
  '/payroll/generate',
  authorize(ERPModule.PAYROLL, ActionPermission.EXECUTE),
  auditLogger(ERPModule.PAYROLL, 'GENERATE_PAYROLL'),
  ApiController.generatePayroll
);

// Inventory & Products Routes
router.get(
  '/products',
  authorize(ERPModule.PRODUCT, ActionPermission.READ),
  ApiController.getProducts
);
router.post(
  '/inventory/adjust',
  authorize(ERPModule.INVENTORY, ActionPermission.UPDATE),
  auditLogger(ERPModule.INVENTORY, 'ADJUST_STOCK'),
  ApiController.adjustStock
);

// Invoicing Routes
router.get(
  '/invoices',
  authorize(ERPModule.INVOICE, ActionPermission.READ),
  ApiController.getInvoices
);
router.post(
  '/invoices',
  authorize(ERPModule.INVOICE, ActionPermission.CREATE),
  auditLogger(ERPModule.INVOICE, 'CREATE_INVOICE'),
  ApiController.createInvoice
);
router.post(
  '/invoices/payment',
  authorize(ERPModule.INVOICE, ActionPermission.UPDATE),
  auditLogger(ERPModule.INVOICE, 'RECORD_PAYMENT'),
  ApiController.recordInvoicePayment
);

// Finance Routes
router.get(
  '/finance/chart-of-accounts',
  authorize(ERPModule.FINANCE, ActionPermission.READ),
  ApiController.getChartOfAccounts
);

// Executive BI Summary Route
router.get(
  '/reports/executive-summary',
  authorize(ERPModule.REPORTS, ActionPermission.READ),
  ApiController.getExecutiveSummary
);

export default router;
