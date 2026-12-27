import sys


def common_boss(x: int, y: int, nodes: list[list[int]]) -> int:
    # <solve> return -1
    now = ⟦1⟧
    while True:
        value, left, right = nodes[now - 1]
        if ⟦x < value and y < value⟧:
            now = ⟦left⟧  # 둘 다 왼쪽에 있다
        elif ⟦x > value and y > value⟧:
            now = right  # 둘 다 오른쪽에 있다
        else:
            return ⟦value⟧  # 여기서 갈라진다
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
x = int(next(data))
y = int(next(data))
nodes = [[int(next(data)) for _ in range(3)] for _ in range(n)]
print(common_boss(x, y, nodes))
