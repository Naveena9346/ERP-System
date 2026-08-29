import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';
import { AuthService } from '../services/auth.service.js';
import { EmployeeService } from '../services/employee.service.js';
import { PayrollService } from '../services/payroll.service.js';
import { InventoryService } from '../services/inventory.service.js';
import { InvoiceService } from '../services/invoice.service.js';
import { FinanceService } from '../services/finance.service.js';
import { ERPService } from '../services/erp.service.js';

export class ApiController {
  // Auth Controllers
  public static async register(req: Request, res: Response): Promise<void> {
    try {
      const result = await AuthService.register(req.body);
      res.status(201).json({ success: true, message: 'User registered successfully', data: result });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  public static async login(req: Request, res: Response): Promise<void> {
    try {
      const result = await AuthService.login(req.body);
      res.status(200).json({ success: true, message: 'Login successful', data: result });
    } catch (err: any) {
      res.status(401).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  public static async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    res.status(200).json({ success: true, message: 'Profile retrieved', data: req.user });
  }

  // Employee Controllers
  public static async getEmployees(req: Request, res: Response): Promise<void> {
    const employees = await EmployeeService.getAll();
    res.status(200).json({ success: true, message: 'Employees retrieved', data: employees });
  }

  public static async createEmployee(req: Request, res: Response): Promise<void> {
    try {
      const emp = await EmployeeService.create(req.body);
      res.status(201).json({ success: true, message: 'Employee created', data: emp });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  // Payroll Controllers
  public static async generatePayroll(req: Request, res: Response): Promise<void> {
    const { month, year } = req.body;
    const records = await PayrollService.generateMonthlyPayroll(month || 8, year || 2026);
    res.status(200).json({ success: true, message: 'Payroll calculated successfully', data: records });
  }

  // Inventory & Product Controllers
  public static async getProducts(req: Request, res: Response): Promise<void> {
    const products = await InventoryService.getAllProducts();
    res.status(200).json({ success: true, message: 'Products retrieved', data: products });
  }

  public static async adjustStock(req: Request, res: Response): Promise<void> {
    try {
      const { sku, quantityDelta, reason } = req.body;
      const updated = await InventoryService.adjustStock(sku, quantityDelta, reason || 'Manual adjustment');
      res.status(200).json({ success: true, message: 'Stock adjusted', data: updated });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  // Invoice Controllers
  public static async getInvoices(req: Request, res: Response): Promise<void> {
    const invoices = await InvoiceService.getAll();
    res.status(200).json({ success: true, message: 'Invoices retrieved', data: invoices });
  }

  public static async createInvoice(req: Request, res: Response): Promise<void> {
    try {
      const invoice = await InvoiceService.create(req.body);
      res.status(201).json({ success: true, message: 'Invoice created', data: invoice });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  public static async recordInvoicePayment(req: Request, res: Response): Promise<void> {
    try {
      const { invoiceId, paymentAmount } = req.body;
      const updated = await InvoiceService.recordPayment(invoiceId, paymentAmount);
      res.status(200).json({ success: true, message: 'Payment recorded', data: updated });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message, errors: [err.message] });
    }
  }

  // Finance Controllers
  public static async getChartOfAccounts(req: Request, res: Response): Promise<void> {
    const accounts = await FinanceService.getChartOfAccounts();
    res.status(200).json({ success: true, message: 'Chart of accounts retrieved', data: accounts });
  }

  // Executive Dashboard & BI Reports
  public static async getExecutiveSummary(req: Request, res: Response): Promise<void> {
    const summary = await ERPService.getExecutiveSummary();
    res.status(200).json({ success: true, message: 'Executive summary retrieved', data: summary });
  }
}
