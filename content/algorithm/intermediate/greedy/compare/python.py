def coins(amount: int, unit: list[int]) -> list[int]:
    picked = []
    for u in unit:  # 큰 것부터
        count, amount = divmod(amount, u)  # 몫과 나머지를 한 번에
        picked += [u] * count
    return picked


print(*coins(780, [500, 100, 50, 10]))
