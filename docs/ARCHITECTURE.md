# Architecture & Technical Design Document — Enterprise Resource Planning (ERP) System

## System Overview
The Enterprise Resource Planning (ERP) platform is built on a clean, scalable, multi-tier fullstack TypeScript monorepo architecture. It provides centralized operational, financial, human resource, supply chain, and customer relationship management capabilities.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          SYSTEM ARCHITECTURE DIAGRAM                        │
└─────────────────────────────────────────────────────────────────────────────┘

 [ Client Layer ]
   └─ React 18 SPA Client (TypeScript + Vite)
       ├─ Modern Vanilla CSS Design Tokens System
       ├─ TanStack Query (Server State Management & Caching)
       ├─ Chart.js & Recharts Data Visualizations
       └─ Role-Tailored Executive & Operational Dashboards (8 Roles)

                     │  HTTPS / REST API JSON
                     ▼

 [ Application API Server Layer ]
   └─ Node.js + Express.js REST API Server (TypeScript)
       ├─ Security: Helmet, CORS, Rate Limiter, JWT Authentication
       ├─ RBAC Middleware: Dynamic Permission Verification Engine
       ├─ Centralized Middleware: Error Handler, Audit Logging, Request Validator
       ├─ Domain Layer: 24 Isolated Business Module Controllers & Services
       └─ Math Engines: Tax Computation, Payroll Deduction Engine, Financial Ledger

                     │  Prisma ORM Queries / SQL
                     ▼

 [ Database & Persistence Layer ]
   └─ PostgreSQL Relational Database System
       ├─ 30+ Relational Data Models & Indexes
       ├─ Referential Integrity & Foreign Key Constraints
       ├─ Transaction Management for Financial Ledger & Stock Movements
       └─ Immutable System Audit Trails
```

## Layered Software Architecture (Clean Architecture Principles)

1. **Presentation / Frontend Layer (`apps/frontend`)**:
   - Structured into `pages/` (24 Module Management Views + 8 Role Dashboards), `components/` (Reusable Atomic & Molecule Components), `services/` (Axios API Client Wrapper), and `context/` (Auth, Notification, Theme).
   - Dynamic routing gated by `<ProtectedRoute requiredRole={...} requiredPermission={...} />`.

2. **API & Route Layer (`apps/backend/src/routes` & `controllers`)**:
   - HTTP route handlers validate incoming DTO payloads via Zod schema validators before executing business logic.
   - Standardized `ApiResponse<T>` wrappers ensure uniform JSON format across all 24 modules.

3. **Domain Service Layer (`apps/backend/src/services`)**:
   - Contains pure business logic, calculations, state machine transitions (e.g. Purchase Order -> Goods Receipt -> Invoice -> Payment), and validation rules.
   - Decoupled from HTTP concerns to allow easy unit testing.

4. **Data Access & Database Layer (`packages/database`)**:
   - Powered by Prisma ORM and raw SQL query builders.
   - Encapsulates database transactions (`prisma.$transaction`) to guarantee ACID compliance during multi-entity updates (e.g. Invoice payment adjusting General Ledger and Account Balances).

---

## Technical Stack Matrix
- **Programming Language:** TypeScript 5.x
- **Backend Framework:** Node.js v20+ / Express.js
- **Frontend Framework:** React 18 / Vite / Vanilla CSS Design Tokens
- **Database & ORM:** PostgreSQL / Prisma ORM
- **State & Data Fetching:** TanStack Query (React Query) + Axios
- **Auth Protocol:** JWT (JSON Web Tokens) with HttpOnly Refresh Cookies & Bearer Access Tokens
- **Testing Framework:** Vitest / Jest + Supertest
- **Logging & Auditing:** Winston Structured Logger + Immutable Database Audit Trail
