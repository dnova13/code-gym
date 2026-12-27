# 코드 정리(Ctrl+S) 도구 모음. 언어마다 많이 쓰는 도구를 하나씩 담는다
FROM python:3.13-slim AS wheels
RUN pip install --no-cache-dir --target /w ruff==0.17.8 clang-format==23.1.8 \
 && mkdir /bin-out && cp /w/bin/ruff /bin-out/ \
 && cp "$(find /w/clang_format -name clang-format -type f | head -1)" /bin-out/

FROM golang:1.25-trixie AS go

# ktfmt에는 jdk.compiler가 필요한데 일반 JRE에는 없어서, 쓰는 모듈만 골라 담는다
FROM eclipse-temurin:21-jdk AS jre
RUN jlink --add-modules java.base,java.desktop,java.logging,java.management,java.xml,jdk.compiler,jdk.unsupported \
      --strip-debug --no-header-files --no-man-pages --output /opt/java-min

FROM node:22-slim
ARG KTFMT_VERSION=0.64
RUN mkdir /opt/fmt
COPY --from=wheels /bin-out/ /usr/local/bin/
COPY --from=go /usr/local/go/bin/gofmt /usr/local/bin/gofmt
COPY --from=jre /opt/java-min /opt/java
ADD --chmod=644 https://repo1.maven.org/maven2/com/facebook/ktfmt/${KTFMT_VERSION}/ktfmt-${KTFMT_VERSION}-with-dependencies.jar /opt/fmt/ktfmt.jar
RUN npm install -g --no-audit --no-fund prettier@3.10.3
COPY --chmod=644 *.clang-format /opt/fmt/
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
USER runner
WORKDIR /work
