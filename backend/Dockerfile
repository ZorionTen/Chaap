FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install -g npm@11.12.1
RUN npm install -g @nestjs/cli
RUN npm ci

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

RUN chown -R nodejs:nodejs /app
USER nodejs

EXPOSE 3000

CMD sh -c "npm install && npm run start:dev"