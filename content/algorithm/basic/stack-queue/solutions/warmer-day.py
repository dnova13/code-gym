import sys


def days_to_wait(temps: list[int]) -> list[int]:
    # <solve> return []
    wait = [0] * len(temps)
    open_days = []  # 아직 답을 못 찾은 날의 번호
    for i, t in enumerate(temps):
        while open_days and ⟦temps[open_days[-1]] < t⟧:
            day = open_days.⟦pop()⟧
            wait[day] = ⟦i - day⟧
        open_days.append(⟦i⟧)
    return wait
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
temps = [int(next(data)) for _ in range(n)]
print(*days_to_wait(temps))
