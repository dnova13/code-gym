import sys


def smallest_team(s: int, people: list[int]) -> int:
    # <solve> return -1
    everything = ⟦(1 << s) - 1⟧
    best = -1
    for team in range(⟦1 << len(people)⟧):
        size = team.⟦bit_count()⟧
        if best != -1 and size >= best:  # 더 작아질 수 없으면 건너뛴다
            continue
        skills = 0
        for i, p in enumerate(people):
            if ⟦team >> i & 1⟧:
                skills ⟦|=⟧ p
        if skills == everything:
            best = size
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
s = int(next(data))
people = [int(next(data)) for _ in range(n)]
print(smallest_team(s, people))
