FROM eclipse-temurin:21-jdk
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
USER runner
WORKDIR /work
