## 변수·문자열·흐름

```python run
def grade(score, *, cut=90):            # * 뒤는 이름을 붙여서만 넘긴다
    if score >= cut:
        return "A"
    elif 70 <= score < cut:             # 이어서 비교할 수 있다
        return "B"
    return "C"

MAX = 10                                # 상수는 없다. 대문자는 약속일 뿐
a, b = 1, 2
a, b = b, a                             # 바꾸기
total = sum(i for i in range(1, 4))     # 끝은 빼고: 1, 2, 3
for i, ch in enumerate("ab"):
    print(i, ch, end=" ")
print(total, grade(85), grade(85, cut=80))
s = " Python "
print(f"{s.strip().upper()[:3]} {3.14159:.2f}", "-".join("a,b".split(",")), "ab"[::-1])
```

## 리스트·딕셔너리·클래스

```python run
class Account:
    def __init__(self, owner):          # 생성자. self는 직접 적는다
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

    def __repr__(self):
        return f"{self.owner}: {self.balance}"


nums = [3, 1]
nums.append(2)
print(sorted(nums), nums[-1], nums[:2])  # sorted는 새 목록, sort()는 제자리
ages = {"kim": 20}
ages["lee"] = ages.get("lee", 0) + 1     # 없으면 0
for name, age in ages.items():
    print(name, age, end=" ")
account = Account("민수")                 # new가 없다
account.deposit(100)
print(account)
```

## None과 에러

```python run
def parse(text):
    try:
        return int(text)
    except ValueError as e:              # 종류를 적는다. 그냥 except:는 피한다
        print("실패:", type(e).__name__)
        return None
    finally:
        print("항상 실행")


n = parse("abc")
if n is None:                            # == 대신 is
    n = 0
print(n or "0은 거짓이라 이쪽")            # or는 0과 ""도 바꾼다

try:
    raise ValueError("양수만")
except ValueError as e:
    print(e)
```

## 타입 변환과 익명 함수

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
