from pathlib import Path

path = Path("memo.txt")
path.write_text("우유\n빵\n", encoding="utf-8")  # 새로 쓰기. 있던 내용은 지워진다
with open(path, "a", encoding="utf-8") as f:     # a는 뒤에 이어 쓰기
    f.write("사과\n")

print(path.read_text(encoding="utf-8").strip())
with open(path, encoding="utf-8") as f:          # with를 벗어나면 저절로 닫힌다
    for line in f:                               # 한 줄씩. 줄바꿈이 함께 온다
        print("-", line.rstrip("\n"))

print(Path("none.txt").exists())
path.unlink()
