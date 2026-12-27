## 이분 탐색: 정렬된 곳에서 절반씩 버리기 — O(log n)

```python run
def lower_bound(nums, target):  # target 이상이 처음 나오는 위치
    lo, hi = 0, len(nums)       # hi는 포함하지 않는다
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1        # 버릴 때는 +1
        else:
            hi = mid
    return lo

print(lower_bound([1, 3, 3, 7], 3))
```

- 개수 세기: `lower_bound(x + 1) - lower_bound(x)`
- **"조건을 만족하는 가장 작은 값"** 은 답을 정해 놓고 가능한지 확인하며 이분 탐색합니다.

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
