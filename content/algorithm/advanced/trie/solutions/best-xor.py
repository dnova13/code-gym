import sys


def best_xor(a: list[int]) -> int:
    # <solve> return -1
    root = [None, None]  # [0 쪽, 1 쪽]
    for x in a:  # 넣기
        node = root
        for bit in range(⟦29, -1, -1⟧):
            mine = x >> bit & 1
            if node[mine] is None:
                node[mine] = ⟦[None, None]⟧
            node = node[mine]

    best = 0
    for x in set(a):  # 다른 비트 쪽으로 내려가기
        node, value = root, 0
        for bit in range(29, -1, -1):
            mine = x >> bit & 1
            if node[⟦1 - mine⟧] is not None:
                value |= ⟦1 << bit⟧
                node = node[1 - mine]
            else:
                node = ⟦node[mine]⟧
        best = max(best, value)
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(best_xor(a))
