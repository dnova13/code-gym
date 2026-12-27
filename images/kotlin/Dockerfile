FROM eclipse-temurin:21-jdk
ARG KOTLIN_VERSION=2.2.20
ARG COROUTINES_VERSION=1.10.2
RUN apt-get update && apt-get install -y --no-install-recommends unzip curl \
 && rm -rf /var/lib/apt/lists/* \
 && curl -fsSL -o /tmp/k.zip https://github.com/JetBrains/kotlin/releases/download/v${KOTLIN_VERSION}/kotlin-compiler-${KOTLIN_VERSION}.zip \
 && unzip -q /tmp/k.zip -d /opt && rm /tmp/k.zip \
 && curl -fsSL -o /opt/kotlinc/lib/coroutines.jar https://repo1.maven.org/maven2/org/jetbrains/kotlinx/kotlinx-coroutines-core-jvm/${COROUTINES_VERSION}/kotlinx-coroutines-core-jvm-${COROUTINES_VERSION}.jar
ENV PATH="/opt/kotlinc/bin:${PATH}"
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
USER runner
WORKDIR /work
