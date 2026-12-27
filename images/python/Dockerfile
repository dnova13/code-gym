FROM python:3.13-slim
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
USER runner
WORKDIR /work
