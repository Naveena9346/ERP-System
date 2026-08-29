import { UserRole, ERPModule } from '../constants/roles.js';

export interface BaseEntity {
  id: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  avatarUrl?: string;
  employeeId?: string;
  lastLoginAt?: Date | string;
}

export interface Department extends BaseEntity {
  name: string;
  code: string;
  description?: string;
  managerId?: string;
  managerName?: string;
  budgetAllocated: number;
  budgetSpent: number;
  headcountLimit: number;
  currentHeadcount: number;
}

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  PROBATION = 'PROBATION',
  SUSPENDED = 'SUSPENDED',
  TERMINATED = 'TERMINATED',
  ON_LEAVE = 'ON_LEAVE'
}

export interface Employee extends BaseEntity {
  userId?: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName?: string;
  designation: string;
  joiningDate: string;
  salary: number;
  status: EmployeeStatus;
  bankAccountNo?: string;
  taxIdentificationNo?: string;
  address?: string;
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  HALF_DAY = 'HALF_DAY',
  ON_LEAVE = 'ON_LEAVE'
}

export interface AttendanceRecord extends BaseEntity {
  employeeId: string;
  employeeName: string;
  date: string;
  clockIn: string;
  clockOut?: string;
  workHours: number;
  overtimeHours: number;
  status: AttendanceStatus;
  notes?: string;
}

export enum LeaveType {
  ANNUAL = 'ANNUAL',
  SICK = 'SICK',
  MATERNITY = 'MATERNITY',
  PATERNITY = 'PATERNITY',
  UNPAID = 'UNPAID',
  CASUAL = 'CASUAL'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}

export interface LeaveRequest extends BaseEntity {
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: RequestStatus;
  approvedById?: string;
  approvedByName?: string;
  comments?: string;
}

export interface PayrollRecord extends BaseEntity {
  employeeId: string;
  employeeName: string;
  payPeriodMonth: number;
  payPeriodYear: number;
  baseSalary: number;
  bonuses: number;
  overtimePay: number;
  taxDeductions: number;
  insuranceDeductions: number;
  otherDeductions: number;
  netPay: number;
  isPaid: boolean;
  paymentDate?: string;
}

export enum HRAppraisalRating {
  EXCEEDS = 'EXCEEDS',
  MEETS = 'MEETS',
  NEEDS_IMPROVEMENT = 'NEEDS_IMPROVEMENT',
  UNSATISFACTORY = 'UNSATISFACTORY'
}

export interface HRPerformanceReview extends BaseEntity {
  employeeId: string;
  employeeName: string;
  reviewerId: string;
  reviewerName: string;
  reviewPeriod: string;
  goalsAchieved: string;
  areasOfImprovement: string;
  rating: HRAppraisalRating;
  comments?: string;
}

export interface Project extends BaseEntity {
  name: string;
  code: string;
  description: string;
  departmentId: string;
  departmentName?: string;
  projectManagerId: string;
  projectManagerName?: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  status: RequestStatus | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD';
  completionPercentage: number;
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum TaskStatus {
  BACKLOG = 'BACKLOG',
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  IN_REVIEW = 'IN_REVIEW',
  DONE = 'DONE'
}

export interface TaskItem extends BaseEntity {
  projectId: string;
  projectName?: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  estimatedHours: number;
  loggedHours: number;
}

export interface Customer extends BaseEntity {
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  address: string;
  industry?: string;
  creditLimit: number;
  status: 'LEAD' | 'PROSPECT' | 'ACTIVE_CUSTOMER' | 'INACTIVE';
  totalPurchases: number;
}

export interface Supplier extends BaseEntity {
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  rating: number; // 1-5 rating
  paymentTerms: string;
  status: 'ACTIVE' | 'BLACK_LISTED' | 'UNDER_REVIEW';
}

export interface Product extends BaseEntity {
  sku: string;
  name: string;
  description: string;
  category: string;
  unitPrice: number;
  costPrice: number;
  reorderPoint: number;
  totalQuantity: number;
  unitOfMeasure: string;
}

export interface WarehouseStock extends BaseEntity {
  productId: string;
  productSku?: string;
  productName?: string;
  warehouseName: string;
  locationCode: string;
  quantityOnHand: number;
  reservedQuantity: number;
}

export enum OrderStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  FULFILLED = 'FULFILLED',
  CANCELLED = 'CANCELLED'
}

export interface PurchaseOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseOrder extends BaseEntity {
  poNumber: string;
  supplierId: string;
  supplierName?: string;
  orderDate: string;
  expectedDeliveryDate: string;
  items: PurchaseOrderItem[];
  totalAmount: number;
  status: OrderStatus;
  approvedById?: string;
}

export interface SalesOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  totalPrice: number;
}

export interface SalesOrder extends BaseEntity {
  soNumber: string;
  customerId: string;
  customerName?: string;
  orderDate: string;
  items: SalesOrderItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  status: OrderStatus;
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED'
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  totalAmount: number;
}

export interface Invoice extends BaseEntity {
  invoiceNumber: string;
  salesOrderId?: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  taxTotal: number;
  discount: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  status: InvoiceStatus;
}

export interface ChartOfAccount extends BaseEntity {
  accountCode: string;
  accountName: string;
  accountType: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  balance: number;
  isActive: boolean;
}

export interface JournalEntryItem {
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
}

export interface JournalEntry extends BaseEntity {
  entryNumber: string;
  entryDate: string;
  description: string;
  items: JournalEntryItem[];
  totalDebit: number;
  totalCredit: number;
  postedBy: string;
}

export interface ExpenseClaim extends BaseEntity {
  employeeId: string;
  employeeName: string;
  category: string;
  amount: number;
  claimDate: string;
  description: string;
  receiptUrl?: string;
  status: RequestStatus;
  approvedById?: string;
}

export interface SystemNotification extends BaseEntity {
  userId: string;
  title: string;
  message: string;
  module: ERPModule;
  isRead: boolean;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
}

export interface SystemAuditLog extends BaseEntity {
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  module: ERPModule;
  details: string;
  ipAddress: string;
}

export interface SystemSettings extends BaseEntity {
  companyName: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  defaultCurrency: string;
  taxRateDefault: number;
  fiscalYearStartMonth: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  errors?: string[];
}
