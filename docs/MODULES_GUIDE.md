# Business Modules & Workflow Guide — ERP System

This manual provides an operational breakdown of all **24 integrated modules** within the Enterprise Resource Planning platform.

---

## Operational Modules Overview

### 1. User Auth & Security
Handles authentication via JSON Web Tokens (JWT) with HTTP-only cookies and bearer headers. Supports password hashing via Bcrypt, session management, and rate limiting against brute force attacks.

### 2. Role-Based Access Control (RBAC)
Enforces granular access control matrix across 8 distinct user roles: Super Admin, Admin, HR Manager, Manager, Employee, Accountant, Sales Manager, and Inventory Manager.

### 3. Admin & Executive Dashboards
Role-tailored dashboards featuring real-time visual KPI widgets, sales trends, attendance metrics, inventory reorder alerts, pending approvals, and financial overview.

### 4. Employee Management
Comprehensive directory of organizational personnel. Manages employee codes, designations, salaries, department assignments, tax IDs, and onboarding states.

### 5. HR & Performance Management
Tracks job requisitions, performance appraisals, goal achievements, reviewer ratings, and organizational policy documents.

### 6. Attendance Management
Real-time clock in/out recording, total work hours calculation, overtime tracking, and late arrival reporting.

### 7. Leave Management
Manages annual, sick, casual, maternity, and unpaid leave requests. Supports multi-level approval workflows and automated leave balance deductions.

### 8. Payroll Management
Engineered with automated tax deduction formulas, insurance withholdings, bonus calculations, net salary computations, and automated payslip rendering.

### 9. Department Management
Controls organizational hierarchy, cost centers, department heads, budget allocations versus actual expenditures, and headcount limits.

### 10. Project Management
Manages project charters, milestones, start/end dates, budget tracking, completion percentages, and department ownership.

### 11. Task Management
Kanban board task workflow (Backlog, Todo, In Progress, In Review, Done). Tracks priority levels, assignees, estimated hours, and logged work.

### 12. Customer Relationship Management (CRM)
Directory of client organizations, lead pipelines, deal values, credit limits, and total lifetime purchase tracking.

### 13. Supplier Management
Vendor directory with performance rating scores (1-5), lead times, contract terms, and supplier catalog linkage.

### 14. Inventory Management
Multi-warehouse stock level tracking, automated reorder point alerts, stock transfers, and batch movements.

### 15. Product Management
Master product catalog managing SKUs, unit of measure, cost price, selling price, and category taxonomy.

### 16. Purchase Management
Handles Purchase Requisitions (PR) and Purchase Orders (PO), vendor selection, 3-way invoice matching, and approval workflows.

### 17. Sales Management
Sales Quotations, Sales Orders (SO), customer order fulfillment status, and discount calculations.

### 18. Invoice Management
Generates customer invoices, tracks payment status (Draft, Sent, Paid, Partially Paid, Overdue), renders downloadable PDF invoices, and calculates balances due.

### 19. Finance & General Ledger
Chart of Accounts (CoA) structure (Assets, Liabilities, Equity, Revenues, Expenses), double-entry journal entries, and income statements.

### 20. Expense Tracking
Employee expense reimbursement claims, category tagging, receipt attachments, and managerial approval workflows.

### 21. Reports & BI Analytics
Real-time executive summaries, revenue vs expenditure trend charts, inventory valuation reports, and CSV/PDF export capabilities.

### 22. Notifications Center
System notification hub delivering real-time alerts for low stock levels, pending leave approvals, overdue invoices, and task assignments.

### 23. Audit Logs
Immutable audit log recording every system mutation: user identity, role, timestamp, action type, affected module, entity ID, and IP address.

### 24. System Settings
Global configuration managing company identity details, base currency, default tax rates, and fiscal year start month.
