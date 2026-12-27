def subset_sum(a: list[int], target: int) -> int:
    count = 0
    for mask in range(1 << len(a)):  # 모든 부분집합
        if sum(x for i, x in enumerate(a) if mask >> i & 1) == target:
            count += 1
    return count


print(subset_sum([3, 1, 4, 2], 5))
