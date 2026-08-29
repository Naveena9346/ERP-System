# Multi-stage Dockerfile for Enterprise ERP System Monorepo
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./
COPY packages ./packages
COPY apps ./apps

RUN npm ci --ignore-scripts
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/backend ./apps/backend
COPY --from=builder /app/apps/frontend ./apps/frontend
COPY --from=builder /app/packages ./packages

EXPOSE 3000 5000

CMD [" npm\, \run\, \dev:backend\]
