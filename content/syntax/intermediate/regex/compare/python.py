import re

text = "사과 3개, 배 12개"
print(bool(re.search(r"\d+", text)))     # 일부라도 있나
print(bool(re.fullmatch(r"\d+", "12")))  # 전체가 맞나
print(re.findall(r"\d+", text))
print(re.sub(r"\d+", "N", text))

m = re.search(r"(?P<name>\S+) (?P<count>\d+)개", text)  # 묶음에 이름 붙이기
if m:
    print(f"{m['name']}={m['count']}")
print(re.split(r"\d+", "a1b22c"))
