# Database Design & Entity Relationship Document

## Overview
The ERP database is designed for high data integrity, strict referential integrity, and efficient querying across complex enterprise operations.

## Core Schema Models (30+ Entities)

### 1. Identity & Access Management
- **`User`**: System user credentials, email, password hashes, role assignment, active flag.
- **`AuditLog`**: Immutable activity trail tracking user ID, role, action, module, diff details, IP address.
- **`Notification`**: System notifications sent to users with unread state, module tagging, and priority levels.
- **`SystemSettings`**: Global enterprise configuration (Company address, Tax rates, Fiscal year, Base currency).

### 2. Organization & Human Resources
- **`Department`**: Department codes, manager relationships, budget allocated vs spent, headcount caps.
- **`Employee`**: Employee profile, code, designation, salary, department linkage, tax ID, bank details.
- **`Attendance`**: Daily clock in/out times, work hours calculation, overtime tracking, status flags.
- **`Leave`**: Leave balance requests, leave types (Annual, Sick, Casual, Unpaid), approval status chains.
- **`Payroll`**: Pay period records, base salary, bonuses, overtime pay, tax deductions, net pay calculations.
- **`PerformanceReview`**: Employee appraisals, goal achievements, reviewer ratings.

### 3. Projects & Operations
- **`Project`**: Project charters, department ownership, project manager, start/end dates, budget tracking.
- **`Task`**: Task assignments, priority levels (Low, Medium, High, Critical), Kanban status, logged work hours.

### 4. Supply Chain & Procurement
- **`Supplier`**: Vendor profiles, contact details, rating scores (1-5), payment terms.
- **`Product`**: Product master catalog, SKU codes, unit/cost prices, reorder thresholds, inventory totals.
- **`WarehouseStock`**: Stock allocation across multi-warehouse locations, reserved vs available quantities.
- **`PurchaseOrder`**: PO requisitions, supplier linkage, approval state, total cost calculation.
- **`PurchaseOrderItem`**: Line items for purchase orders linked to product catalog.

### 5. Sales & Invoicing
- **`Customer`**: CRM profiles, company details, credit limits, total lifetime purchase values.
- **`SalesOrder`**: Customer orders, order status, tax calculations, discounts, total amounts.
- **`SalesOrderItem`**: Line items for sales orders.
- **`Invoice`**: Billed invoices, due dates, subtotal, tax total, amount paid, balance due, status.
- **`InvoiceItem`**: Line items for invoice bills.

### 6. Finance & Accounting
- **`ChartOfAccount`**: Account codes, account names, account types (Asset, Liability, Equity, Revenue, Expense), balances.
- **`JournalEntry`**: Double-entry bookkeeping transactions with balanced debit and credit totals.
- **`JournalEntryItem`**: Individual debit/credit lines mapped to account codes.
- **`ExpenseClaim`**: Employee expense claims, category breakdown, receipt references, approval status.
