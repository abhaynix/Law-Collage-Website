FROM node:22-alpine AS builder
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 expressjs
COPY --from=builder --chown=expressjs:nodejs /app/node_modules ./node_modules
# Includes drizzle/ (SQL migrations), src/db/ and drizzle.config.js.
# Apply migrations from the running image (no devDependencies needed):
#   docker compose -f docker-compose.prod.yml exec server npm run db:migrate
COPY --chown=expressjs:nodejs . .
USER expressjs
EXPOSE 5000
ENV PORT=5000
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget -qO- http://localhost:5000/api/health || exit 1
CMD ["node", "server.js"]
