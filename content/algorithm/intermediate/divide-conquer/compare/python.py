def merge_sort(a: list[int]) -> list[int]:
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])  # 나눠서 풀기
    out = []
    i = j = 0
    while i < len(left) and j < len(right):  # 합치기: 맨 앞끼리 비교해 작은 것부터
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    return out + left[i:] + right[j:]


print(*merge_sort([5, 2, 8, 1, 6]))
