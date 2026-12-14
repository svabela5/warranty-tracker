# ---- Stage 1: build the React frontend ----
FROM node:24-slim AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- Stage 2: install the server's packages ----
FROM node:24-slim AS server-deps
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 make g++ \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

# ---- Stage 3: the final, slim image ----
FROM node:24-slim
WORKDIR /app/server
COPY --from=server-deps /app/server/node_modules ./node_modules
COPY server/ ./
COPY --from=frontend /app/dist /app/dist

ENV NODE_ENV=production \
    DATA_DIR=/data \
    PUBLIC_DIR=/app/dist \
    PORT=8099

CMD ["node", "index.js"]