```python run
# 타입 변환: 타입 이름이 곧 함수
n = int("42")                 # 실패하면 ValueError
s, d = str(n), float(n)
print(bool("False"))          # True! 비어 있지 않은 문자열은 참

# 람다: 식 하나만
add = lambda a, b: a + b
words = sorted(["bbb", "a"], key=lambda w: len(w))
evens = [x * x for x in range(5) if x % 2 == 0]  # map, filter 대신

funcs = [lambda i=i: i for i in range(3)]  # i=i로 값 붙잡기
print(s, d, add(1, 2), words, evens, [f() for f in funcs])
```

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
