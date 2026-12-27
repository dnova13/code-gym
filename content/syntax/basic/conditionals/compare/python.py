score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
print(grade)

day = "토"
match day:                 # Python 3.10부터
    case "토" | "일":
        print("주말")
    case _:                # 나머지 전부
        print("평일")

items = []
if not items:              # 빈 리스트는 거짓
    print("비어 있음")
