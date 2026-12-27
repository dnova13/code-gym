    # 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
    best = [0] + [amount + 1] * amount
    for c in unit:
        for x in range(c, amount + 1):
            best[x] = min(best[x], best[x - c] + 1)
    return best[amount] if best[amount] <= amount else -1
