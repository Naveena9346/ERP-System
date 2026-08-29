# API Documentation — Enterprise ERP REST API

## Global Request & Response Format

All REST API endpoints accept and return JSON format with standard HTTP status codes:
- `200 OK`: Successful operation
- `201 Created`: Entity created successfully
- `400 Bad Request`: Validation failure or bad input
- `401 Unauthorized`: Missing or invalid JWT authentication token
- `403 Forbidden`: Insufficient role-based permissions
- `404 Not Found`: Entity does not exist
- `500 Internal Server Error`: Unhandled server exception

### Standard Response Wrapper:
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

## Endpoint Index (24 Modules)

### 1. Authentication & Security (`/api/v1/auth`)
- `POST /api/v1/auth/register`: Register new system user
- `POST /api/v1/auth/login`: Authenticate and receive access & refresh tokens
- `POST /api/v1/auth/refresh`: Refresh expired access token
- `POST /api/v1/auth/logout`: Revoke active session token
- `GET /api/v1/auth/me`: Fetch current user profile and assigned permissions

### 2. User & Role Management (`/api/v1/users`, `/api/v1/roles`)
- `GET /api/v1/users`: List users with filtering, role filter, pagination
- `POST /api/v1/users`: Create user profile and assign role
- `PUT /api/v1/users/:id`: Update user role or active status
- `GET /api/v1/roles`: Retrieve system roles and permission matrix

### 3. Employee Management (`/api/v1/employees`)
- `GET /api/v1/employees`: List employees with department & status filters
- `POST /api/v1/employees`: Onboard new employee
- `GET /api/v1/employees/:id`: Retrieve full employee profile
- `PUT /api/v1/employees/:id`: Update employee details/designation/salary

### 4. Attendance & Leave (`/api/v1/attendance`, `/api/v1/leave`)
- `POST /api/v1/attendance/clock-in`: Record clock-in timestamp
- `POST /api/v1/attendance/clock-out`: Record clock-out timestamp and compute hours
- `GET /api/v1/attendance/summary`: Get department/monthly attendance metrics
- `POST /api/v1/leave/request`: Submit leave request
- `PUT /api/v1/leave/:id/approve`: Approve or reject leave request

### 5. Payroll Management (`/api/v1/payroll`)
- `POST /api/v1/payroll/generate`: Run monthly payroll calculation engine
- `GET /api/v1/payroll/summary`: Executive payroll totals, deductions, tax summaries
- `GET /api/v1/payroll/payslip/:id`: Generate and download detailed payslip

### 6. Inventory & Products (`/api/v1/products`, `/api/v1/inventory`)
- `GET /api/v1/products`: Product catalog list with search and stock levels
- `POST /api/v1/products`: Add new product SKU
- `GET /api/v1/inventory/warehouse-stock`: Stock breakdown across warehouses
- `POST /api/v1/inventory/adjust`: Record manual stock adjustments

### 7. CRM & Sales (`/api/v1/customers`, `/api/v1/sales-orders`)
- `GET /api/v1/customers`: Customer directory & credit limits
- `POST /api/v1/sales-orders`: Create new sales order with line items
- `PUT /api/v1/sales-orders/:id/status`: Update sales order lifecycle status

### 8. Invoicing & Finance (`/api/v1/invoices`, `/api/v1/finance`)
- `POST /api/v1/invoices`: Create invoice from sales order or standalone
- `POST /api/v1/invoices/:id/payment`: Record customer payment and balance update
- `GET /api/v1/finance/chart-of-accounts`: Retrieve accounting ledger accounts
- `GET /api/v1/finance/journal-entries`: Double-entry bookkeeping transactions

### 9. Reports & Analytics (`/api/v1/reports`)
- `GET /api/v1/reports/executive-dashboard`: Aggregated KPI metrics for executive overview
- `GET /api/v1/reports/financial-summary`: Income statement & balance sheet data
- `GET /api/v1/reports/inventory-valuation`: Total inventory asset values
