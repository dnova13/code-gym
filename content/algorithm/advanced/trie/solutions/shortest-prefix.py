import sys


def typing_cost(words: list[str]) -> int:
    # <solve> return -1
    next_of, passed = [{}], [0]  # 노드마다 아래로 가는 길과 지나간 단어 수
    for word in words:
        node = 0
        for c in word:
            if ⟦c not in next_of[node]⟧:
                next_of[node][c] = len(next_of)
                next_of.append({})
                passed.append(0)
            node = next_of[node][c]
            ⟦passed[node] += 1⟧
    total = 0
    for word in words:
        node = 0
        for c in word:
            node = ⟦next_of[node][c]⟧
            ⟦total += 1⟧
            if ⟦passed[node] == 1⟧:
                break  # 여기서부터는 나 혼자다
    return total
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
words = [next(data) for _ in range(n)]
print(typing_cost(words))
