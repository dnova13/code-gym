#!/usr/bin/env bash
# 언어별 실행 이미지를 만든다. 이름을 주면 그것만 만든다. 예: scripts/build-images.sh go python
set -euo pipefail
cd "$(dirname "$0")/../images"
targets=("$@")
[ ${#targets[@]} -eq 0 ] && targets=(gcc java kotlin go python node python-ai format)
for name in "${targets[@]}"; do
  echo "== code-gym-$name"
  docker build -q -t "code-gym-$name" "$name"
done
