import sys


def range_sums(a: list[int], queries: list[list[int]]) -> list[int]:
    # <solve> return []
    sums = [⟦0⟧]
    for x in a:
        sums.append(⟦sums[-1] + x⟧)
    return [⟦sums[r] - sums[l - 1]⟧ for l, r in queries]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
a = [int(next(data)) for _ in range(n)]
queries = [[int(next(data)) for _ in range(2)] for _ in range(q)]
print(*range_sums(a, queries), sep="\n")
