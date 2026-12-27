def insertion_sort(a: list[int]) -> list[int]:
    for i in range(1, len(a)):
        x, j = a[i], i - 1  # x: 끼울 값
        while j >= 0 and a[j] > x:  # 큰 것들을 뒤로 민다
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
    return a


print(*insertion_sort([5, 2, 8, 1]))
