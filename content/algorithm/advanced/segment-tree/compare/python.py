class SumTree:
    def __init__(self, a: list[int]):
        self.size = 1 << (len(a) - 1).bit_length()  # n 이상인 2의 거듭제곱
        self.tree = [0] * (2 * self.size)
        for i, x in enumerate(a):
            self[i] = x

    def __setitem__(self, at: int, value: int) -> None:  # tree[1] = 5처럼 쓴다
        i = at + self.size
        self.tree[i] = value
        while i > 1:
            i //= 2
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def sum(self, start: int, end: int) -> int:  # 양 끝을 포함
        l, r = start + self.size, end + self.size + 1
        total = 0
        while l < r:
            if l % 2:
                total += self.tree[l]
                l += 1
            if r % 2:
                r -= 1
                total += self.tree[r]
            l //= 2
            r //= 2
        return total


def sums(a: list[int]) -> list[int]:
    tree = SumTree(a)
    before = tree.sum(1, 3)
    tree[1] = 5
    return [before, tree.sum(1, 3), tree.sum(0, 1)]


print(*sums([3, 1, 4, 6]))
