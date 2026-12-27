raw = "  apple,banana,kiwi  "
parts = raw.strip().split(",")
print(" / ".join(parts))

name = "kim"
print(f"{name.upper()} {len(name)} {name[:2]}")
print(f"{3.14159:.2f}")

print("an" in raw)               # 들어 있는지
print("a-b-a".replace("a", "x"))
print("abc"[::-1])               # 뒤집기
