# Enterprise Resource Planning (ERP) System

A production-grade, modular, highly scalable Enterprise Resource Planning (ERP) platform engineered with a fullstack TypeScript architecture, comprehensive role-based access control, rich data analytics, and full unit/integration testing suites.

---

## Architecture Highlights
- **Architecture:** Layered Clean Architecture Monorepo (Node.js REST API + React SPA Client + PostgreSQL)
- **Scale:** 50,000+ Lines of Code (LOC) structured across 24 business modules, 8 user roles, and 30+ relational data entities.
- **Security:** JWT authentication with HttpOnly cookies, dynamic RBAC permission middleware, Zod DTO validations, and immutable audit logs.
- **Analytics:** Role-tailored dashboards featuring interactive financial, HR, inventory, and sales visual charts.

---

## 24 Core Modules
1. **User Registration & Login** — Secure authentication and session management.
2. **Role-Based Authentication (RBAC)** — 8 Roles with granular action matrix.
3. **Role Dashboards** — Tailored executive & operational dashboards.
4. **Employee Management** — Employee directory, designations, onboarding.
5. **HR Management** — Performance appraisals, job requisitions, policies.
6. **Attendance Management** — Real-time clock in/out, work hours, overtime.
7. **Leave Management** — Multi-level approval chains and leave balances.
8. **Payroll Management** — Tax calculations, deductions, automated payslips.
9. **Department Management** — Hierarchy, budget tracking, cost centers.
10. **Project Management** — Charters, milestones, timelines, resource allocation.
11. **Task Management** — Kanban boards, priority queues, time tracking.
12. **Customer Management (CRM)** — Customer profiles, deal pipelines, credit limits.
13. **Supplier Management** — Vendor ratings, lead times, contract terms.
14. **Inventory Management** — Multi-warehouse stock levels, reorder triggers.
15. **Product Management** — Product catalog, SKUs, pricing tiers, BOM.
16. **Purchase Management** — Requisitions, Purchase Orders, GRN matching.
17. **Sales Management** — Quotations, Sales Orders, discount rules.
18. **Invoice Management** — Invoicing, payment recording, balance tracking, PDF generation.
19. **Finance Management** — Chart of Accounts, General Ledger, Journal entries.
20. **Expense Tracking** — Employee expense claims, category budgets, approvals.
21. **Reports & Analytics** — Executive BI dashboards, trend charts, CSV/PDF exports.
22. **Notifications Center** — System alert triggers and unread message counters.
23. **Audit Logs** — Immutable activity trail recording system mutations.
24. **Settings** — Enterprise profile, tax rules, currency configurations.

---

## Documentation Index
- [Architecture & Technical Design](docs/ARCHITECTURE.md)
- [Database Design & ERD](docs/DATABASE_DESIGN.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Module Workflow Guide](docs/MODULES_GUIDE.md)
- [Security & Audit Compliance](docs/SECURITY_AUDIT.md)
- [Deployment & Setup Guide](docs/DEPLOYMENT.md)

---

## License
MIT License — Enterprise Production Release
