import sys


def move_tower(n: int) -> list[str]:
    # <solve> return []
    moves = []

    def move(count: int, start: int, end: int) -> None:
        if count == ⟦0⟧:
            return
        rest = ⟦6 - start - end⟧  # 남는 막대
        move(count - 1, start, ⟦rest⟧)
        moves.append(f"{start}>{end}")
        move(count - 1, ⟦rest⟧, end)

    move(n, 1, 3)
    return moves
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
print(*move_tower(n), sep="\n")
