import sys


def min_semesters(n: int, rules: list[list[int]]) -> int:
    # <solve> return -1
    waiting = [[] for _ in range(n)]
    left = [0] * n  # 앞에 남은 과목 수
    for a, b in rules:
        waiting[a].append(⟦b⟧)
        left[⟦b⟧] += 1
    now = [i for i in range(n) if ⟦left[i] == 0⟧]  # 이번 학기에 듣는 과목
    count = done = 0
    while now:
        count += 1
        done += ⟦len(now)⟧
        after = []
        for at in now:
            for b in waiting[at]:
                left[b] -= 1
                if ⟦left[b] == 0⟧:
                    after.append(b)
        now = ⟦after⟧
    return count if ⟦done == n⟧ else -1
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
rules = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print(min_semesters(n, rules))
