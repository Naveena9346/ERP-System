import {
  Department,
  AttendanceRecord,
  LeaveRequest,
  Project,
  TaskItem,
  Customer,
  Supplier,
  PurchaseOrder,
  SalesOrder,
  ExpenseClaim,
  SystemNotification,
  SystemAuditLog,
  SystemSettings,
  AttendanceStatus,
  LeaveType,
  RequestStatus,
  TaskPriority,
  TaskStatus,
  OrderStatus,
  UserRole,
  ERPModule
} from '@erp/shared';

export class ERPService {
  // Department Management
  public static async getDepartments(): Promise<Department[]> {
    return [
      { id: 'dept-exec', name: 'Executive Management', code: 'EXEC', budgetAllocated: 500000.0, budgetSpent: 120000.0, headcountLimit: 5, currentHeadcount: 3, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'dept-eng', name: 'Engineering & IT', code: 'ENG', budgetAllocated: 1200000.0, budgetSpent: 450000.0, headcountLimit: 50, currentHeadcount: 32, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'dept-fin', name: 'Finance & Accounting', code: 'FIN', budgetAllocated: 350000.0, budgetSpent: 90000.0, headcountLimit: 12, currentHeadcount: 8, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Attendance Management
  public static async getAttendanceRecords(): Promise<AttendanceRecord[]> {
    return [
      { id: 'att-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', date: '2026-08-28', clockIn: '08:55:00', clockOut: '17:30:00', workHours: 8.5, overtimeHours: 0.5, status: AttendanceStatus.PRESENT, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'att-002', employeeId: 'emp-002', employeeName: 'David Miller', date: '2026-08-28', clockIn: '09:12:00', clockOut: '17:00:00', workHours: 7.8, overtimeHours: 0, status: AttendanceStatus.LATE, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Leave Management
  public static async getLeaveRequests(): Promise<LeaveRequest[]> {
    return [
      { id: 'lv-001', employeeId: 'emp-001', employeeName: 'Sarah Connor', leaveType: LeaveType.ANNUAL, startDate: '2026-09-01', endDate: '2026-09-05', totalDays: 5, reason: 'Family vacation', status: RequestStatus.PENDING, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Project Management
  public static async getProjects(): Promise<Project[]> {
    return [
      { id: 'proj-001', name: 'ERP System Upgrade 2.0', code: 'PRJ-ERP-01', description: 'Migrating legacy ERP monolith to cloud microservices', departmentId: 'dept-eng', departmentName: 'Engineering & IT', projectManagerId: 'emp-001', projectManagerName: 'Sarah Connor', startDate: '2026-06-01', endDate: '2026-12-31', budget: 250000.0, spent: 85000.0, status: 'IN_PROGRESS', completionPercentage: 45.0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Task Management
  public static async getTasks(): Promise<TaskItem[]> {
    return [
      { id: 'tsk-001', projectId: 'proj-001', projectName: 'ERP System Upgrade 2.0', title: 'Implement RBAC Auth Middleware', description: 'Enforce permission matrix across all 24 backend modules', assigneeId: 'emp-001', assigneeName: 'Sarah Connor', priority: TaskPriority.CRITICAL, status: TaskStatus.IN_PROGRESS, dueDate: '2026-09-10', estimatedHours: 20, loggedHours: 12, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // CRM Customer Management
  public static async getCustomers(): Promise<Customer[]> {
    return [
      { id: 'cust-001', name: 'Acme Global Corp', companyName: 'Acme Corporation', email: 'procurement@acmeglobal.com', phone: '+1 555-0144', address: '100 Industrial Parkway, Chicago IL', industry: 'Manufacturing', creditLimit: 50000.0, status: 'ACTIVE_CUSTOMER', totalPurchases: 145000.0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Supplier Management
  public static async getSuppliers(): Promise<Supplier[]> {
    return [
      { id: 'sup-001', name: 'TechSupply Distribution', contactPerson: 'John Miller', email: 'john@techsupply.com', phone: '+1 800-555-9000', address: '12 Logistics Hub, Memphis TN', rating: 4.8, paymentTerms: 'NET_30', status: 'ACTIVE', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];
  }

  // Executive Reports & Analytics BI Summary
  public static async getExecutiveSummary(): Promise<{
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    employeeHeadcount: number;
    activeProjects: number;
    lowStockItemsCount: number;
    pendingLeaveRequests: number;
  }> {
    return {
      totalRevenue: 1250000.0,
      totalExpenses: 680000.0,
      netProfit: 570000.0,
      employeeHeadcount: 43,
      activeProjects: 8,
      lowStockItemsCount: 3,
      pendingLeaveRequests: 4
    };
  }

  // Audit Logs
  public static async getAuditLogs(): Promise<SystemAuditLog[]> {
    return [
      { id: 'aud-001', userId: 'usr-admin-001', userName: 'Super Administrator', userRole: UserRole.SUPER_ADMIN, action: 'UPDATE_SYSTEM_SETTINGS', module: ERPModule.SETTINGS, details: 'Updated default tax rate to 10%', ipAddress: '127.0.0.1', createdAt: new Date().toISOString() }
    ];
  }

  // System Settings
  public static async getSystemSettings(): Promise<SystemSettings> {
    return {
      id: 'sett-001',
      companyName: 'Enterprise Resource Corp',
      companyAddress: '100 Corporate Parkway, Suite 500',
      companyPhone: '+1 (800) 555-0199',
      companyEmail: 'admin@enterprise.com',
      defaultCurrency: 'USD',
      taxRateDefault: 10.0,
      fiscalYearStartMonth: 1,
      updatedAt: new Date().toISOString()
    };
  }
}
