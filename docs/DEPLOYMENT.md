# Deployment & Environment Configuration Guide

## Environment Variables Configuration

Create a `.env` file in `apps/backend/` and `apps/frontend/`:

### Backend `.env` (`apps/backend/.env`)
```env
PORT=5000
NODE_ENV=production
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/erp_db?schema=public"
JWT_SECRET="super-secret-jwt-key-change-in-production-12345"
JWT_EXPIRES_IN="15m"
REFRESH_TOKEN_SECRET="super-secret-refresh-key-67890"
REFRESH_TOKEN_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:3000"
LOG_LEVEL="info"
```

### Frontend `.env` (`apps/frontend/.env`)
```env
VITE_API_BASE_URL="http://localhost:5000/api/v1"
VITE_APP_TITLE="Enterprise ERP System"
```

---

## Local Development Execution

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Generate Database Models & Seed Data:**
   ```bash
   npm run db:generate --workspace=packages/database
   npm run db:seed --workspace=packages/database
   ```

3. **Start Development Servers:**
   ```bash
   # Start backend API server
   npm run dev:backend

   # Start frontend client app
   npm run dev:frontend
   ```

---

## Production Build

```bash
# Typecheck and build workspace packages
npm run build

# Run unit and API automated test suites
npm test
```
