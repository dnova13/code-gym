# C(C17), C++(C++20) 실행 환경. trixie의 GCC 14는 std::format까지 지원한다.
FROM debian:trixie-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends gcc g++ libc6-dev \
 && rm -rf /var/lib/apt/lists/*
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
USER runner
WORKDIR /work
