FROM golang:1.25-trixie
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
ENV GOCACHE=/opt/gocache GOFLAGS=-mod=mod GOTOOLCHAIN=local GOTELEMETRY=off CGO_ENABLED=0
RUN mkdir /opt/gocache && chown runner /opt/gocache
USER runner
# 표준 라이브러리를 미리 컴파일해 두면 실행할 때 기다리지 않는다
RUN go build std
WORKDIR /work
