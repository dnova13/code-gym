i = 2 ** 100        # 정수 크기에 한계가 없다
d = 0.1 + 0.2
ok = i > 0
s = "안녕"

print(i)
print(d == 0.3)     # 실수는 오차가 있다: False
print(type(d), type(ok), type(s))
print(len(s), isinstance(s, str))
