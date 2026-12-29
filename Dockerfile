# better-sqlite3를 빌드하려면 python과 컴파일러가 있는 이미지가 필요하다
FROM node:22-bookworm AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/
COPY apps/server/package.json apps/server/
COPY apps/runner/package.json apps/runner/
RUN npm ci

FROM node:22-bookworm-slim AS base
WORKDIR /app
COPY --from=deps /app ./
COPY . .

# 화면과 API
FROM base AS app
ARG BASE_PATH=/
RUN npm run build && mkdir data && chown node data
ENV NODE_ENV=production SERVER_HOST=0.0.0.0
USER node
EXPOSE 4300
WORKDIR /app/apps/server
CMD ["npx", "tsx", "src/index.ts"]

# 코드 실행 담당. Docker로 일회용 컨테이너를 띄운다
FROM base AS runner
COPY --from=docker:28-cli /usr/local/bin/docker /usr/local/bin/docker
ENV NODE_ENV=production RUNNER_HOST=0.0.0.0
EXPOSE 4301
WORKDIR /app/apps/runner
CMD ["npx", "tsx", "src/index.ts"]
