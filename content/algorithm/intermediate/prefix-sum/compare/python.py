def count_sum(a: list[int], k: int) -> int:
    seen = {0: 1}  # 맨 앞의 0도 한 번 나온 것이다
    total = count = 0
    for x in a:
        total += x
        count += seen.get(total - k, 0)  # total - 앞의 합 = k
        seen[total] = seen.get(total, 0) + 1
    return count


print(count_sum([1, 2, -1, 1, 2], 3))
