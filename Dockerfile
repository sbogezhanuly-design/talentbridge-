FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
# For development, we'll just install and run dev server
# For production, uncomment: RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV development

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY . .

EXPOSE 3000

ENV PORT 3000

CMD ["npm", "run", "dev"]

