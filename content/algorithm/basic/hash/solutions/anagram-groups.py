import sys


def count_groups(words: list[str]) -> int:
    # <solve> return -1
    return len(⟦{⟧"".join(⟦sorted(w)⟧) for w in words⟦}⟧)
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
words = [next(data) for _ in range(n)]
print(count_groups(words))
