# Security & Audit Documentation — ERP System

## Security Architecture Overview

Security is built directly into every layer of the ERP platform:

### 1. Authentication & JWT Token Lifecycle
- **Tokens:** Access tokens (short-lived, 15m) and Refresh tokens (long-lived, 7d).
- **Storage:** Access tokens transmitted in Authorization headers (`Bearer <token>`), Refresh tokens stored in `HttpOnly`, `SameSite=Strict`, `Secure` cookies to prevent XSS theft.
- **Password Hashing:** Passwords hashed using `Bcrypt` with salt rounds = 12.

### 2. Role-Based Access Control (RBAC) Matrix
All API endpoints evaluate incoming user claims against the `ROLE_PERMISSIONS` authorization matrix defined in `@erp/shared`:

```
Super Admin       ─> Unrestricted Read/Write/Delete/Execute across all modules
Admin             ─> Full Operational & Business Management (Excludes Super Admin Tenant Controls)
HR Manager        ─> Employee, HR, Attendance, Leave, Payroll, Department
Manager           ─> Team Members, Attendance Approvals, Leave Approvals, Projects & Tasks
Employee          ─> Self-Service Portal (My Profile, Clock In/Out, My Leaves, My Payslips, My Tasks)
Accountant        ─> Payroll Execution, Invoices, Chart of Accounts, General Ledger, Expenses
Sales Manager     ─> CRM Customers, Product Catalog, Sales Orders, Invoices
Inventory Manager ─> Supplier Directory, Products, Warehouses, Inventory Adjustments, Purchase Orders
```

### 3. Data Sanitization & Input Validation
- All HTTP request bodies, queries, and parameters are validated using strict Zod DTO schemas before reaching controller logic.
- Parameterized queries via Prisma ORM eliminate SQL injection vulnerabilities.
- Response payloads exclude sensitive fields (e.g. `passwordHash`).

### 4. Immutable Audit Logging System
- Every entity modification (Create, Update, Delete, Approve, Execute) triggers an asynchronous entry in the `AuditLog` database table.
- Logs capture User ID, Name, Role, Action, Module, Details JSON diff, and Client IP.
- Audit logs are read-only and cannot be updated or deleted by non-Super-Admin roles.
