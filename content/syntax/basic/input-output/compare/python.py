import sys

print("한 줄에", end=" ")
print("이어서")
print(f"{42:5d}|{42:05d}|{3.14159:.2f}|{'kim':<5}|")
print("a", "b", sep="-")

line = sys.stdin.readline().strip()  # 입력이 끝났으면 빈 문자열
print("읽은 줄:", line or "(입력 없음)")

rest = sys.stdin.read().split()      # 나머지를 공백으로 나눠 모두 읽기
print(len(rest))
