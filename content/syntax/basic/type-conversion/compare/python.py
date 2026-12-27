n = int("42")      # 문자열 → 정수
d = float(n)       # 정수 → 실수
s = str(n)         # 정수 → 문자열
cut = int(3.9)     # 소수점 버림

try:
    int("abc")
except ValueError as e:
    print("변환 실패:", e)

value = "hello"
if isinstance(value, str):  # 타입 검사
    print(len(value))

print(n, d, s, cut)
