def longest_growth(a: list[int]) -> int:
    dp = []  # dp[i]: a[i]로 끝나는 가장 긴 길이
    for x in a:
        # 앞에 있는 더 작은 값 뒤에 붙는다. 없으면 나 혼자라 1
        dp.append(1 + max((d for y, d in zip(a, dp) if y < x), default=0))
    return max(dp)


a = [3, 1, 4, 1, 5, 9, 2, 6]
print(longest_growth(a))
