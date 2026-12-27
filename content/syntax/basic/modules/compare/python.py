import datetime as dt  # 별명
import math            # 이름 앞에 math.을 붙여 쓴다
from pathlib import Path
from math import sqrt  # 이름만으로 쓴다

Path("price.py").write_text(
    "RATE = 0.1\n\ndef with_tax(won):\n    return round(won * (1 + RATE))\n"
)
from price import with_tax  # 옆에 있는 price.py에서 가져온다

print(math.pi > 3, sqrt(16))
print(dt.date(2026, 1, 30))
print(with_tax(1000))
print(__name__)  # 직접 실행한 파일은 __main__
