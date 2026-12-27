# pandas, scikit-learn, PyTorch(CPU) 실행 환경
FROM python:3.13-slim
RUN apt-get update && apt-get install -y --no-install-recommends fonts-nanum \
 && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir numpy pandas scikit-learn matplotlib \
 && pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu
COPY cg_backend.py cg_output.py sitecustomize.py /usr/local/lib/python3.13/site-packages/
COPY matplotlibrc /opt/cg/matplotlibrc
COPY add_minus.py /tmp/add_minus.py
RUN python /tmp/add_minus.py && rm /tmp/add_minus.py
ENV MATPLOTLIBRC=/opt/cg/matplotlibrc MPLCONFIGDIR=/opt/cg/mpl PYTHONUNBUFFERED=1 OMP_NUM_THREADS=2
# 글꼴 목록을 미리 만들어 두고 읽기 전용으로 쓴다
RUN mkdir -p /opt/cg/mpl && python -c "import matplotlib.font_manager" && chmod -R a+rX /opt/cg
RUN useradd -u 10001 -m runner && mkdir /work && chown runner /work
ENV PYTHONDONTWRITEBYTECODE=1
USER runner
WORKDIR /work
