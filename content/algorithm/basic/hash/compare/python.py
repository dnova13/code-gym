def first_repeat(a: list[int]) -> int:
    seen = set()
    for x in a:
        if x in seen:  # 집합에서는 O(1)
            return x
        seen.add(x)
    return -1


print(first_repeat([3, 8, 5, 8, 3]))
print(first_repeat([1, 2, 3]))
