FROM node:22-alpine AS base

WORKDIR /app

COPY package*.json ./

# Development stage
FROM base AS development

RUN npm ci

COPY --chown=node:node . .

ENV NODE_ENV=development
ENV PORT=3000

USER node

EXPOSE 3000

CMD ["npm", "run", "dev"]


# Production dependencies
FROM base AS production-deps

RUN npm ci --omit=dev


# Production stage
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=production-deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package*.json ./
COPY --chown=node:node src ./src
COPY --chown=node:node drizzle ./drizzle

USER node

EXPOSE 3000

CMD ["node", "src/index.js"]
