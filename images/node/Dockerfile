# JavaScript, TypeScript 실행 환경
FROM node:22-slim
RUN mkdir /opt/ts && cd /opt/ts && npm init -y >/dev/null \
 && npm install --no-audit --no-fund typescript@5.9 @types/node@22
COPY tsconfig.json /opt/ts/tsconfig.json
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
USER runner
WORKDIR /work
