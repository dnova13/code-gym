import sys


# <solve> def count_prefixes(words: list[str], asked: list[str]) -> list[int]:
# <solve>     return []
class Node:
    def __init__(self):
        self.next: dict[str, Node] = {}
        self.count = 0  # 여기를 지나간 단어의 수


def count_prefixes(words: list[str], asked: list[str]) -> list[int]:
    root = Node()
    for word in words:
        node = root
        for c in word:
            if c not in node.next:
                node.next[c] = ⟦Node()⟧
            node = ⟦node.next[c]⟧
            ⟦node.count += 1⟧

    def count(prefix: str) -> int:
        node = root
        for c in prefix:
            if ⟦c not in node.next⟧:
                return ⟦0⟧
            node = node.next[c]
        return node.count

    return [count(prefix) for prefix in asked]
# <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
words = [next(data) for _ in range(n)]
asked = [next(data) for _ in range(q)]
print(*count_prefixes(words, asked), sep="\n")
