## 해시: 본 것을 적어 두고 바로 찾기 — O(n)

```python run
def two_sum(nums, target):          # 더해서 target이 되는 두 자리
    seen = {}                       # 값 → 자리
    for i, n in enumerate(nums):
        if target - n in seen:      # 먼저 찾고
            return seen[target - n], i
        seen[n] = i                 # 나중에 적는다

print(two_sum([2, 7, 11, 15], 9))
```

- "있나?", "몇 개?", "짝이 있나?"가 나오면 해시부터 떠올립니다.

## 스택·큐: 마지막 것부터, 먼저 온 것부터 — O(1)

```python run
from collections import deque

def balanced(text):                 # 괄호 짝 맞추기
    pair = {")": "(", "]": "["}
    stack = []
    for ch in text:
        if ch in "([":
            stack.append(ch)
        elif not stack or stack.pop() != pair[ch]:
            return False
    return not stack                # 남으면 안 된다

queue = deque([1, 2])
queue.append(3)
print(balanced("([])"), balanced("([)]"), queue.popleft())  # list.pop(0)은 느리다
```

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

## 투 포인터·슬라이딩 윈도우: 되돌아가지 않기 — O(n)

```python run
def longest_unique(text):           # 겹치는 글자가 없는 가장 긴 구간
    seen, left, best = set(), 0, 0
    for right, ch in enumerate(text):
        while ch in seen:           # 조건이 깨지면 왼쪽을 줄인다
            seen.remove(text[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))
```

- **이어진 구간**의 최대, 최소, 개수를 물으면 떠올립니다.

## BFS·DFS: 이어진 곳 모두 가 보기 — O(칸 + 길)

```python run
from collections import deque

def shortest(grid):                 # 0만 밟고 끝까지 가는 가장 적은 걸음
    h, w = len(grid), len(grid[0])
    dist = {(0, 0): 0}              # 방문 표시와 거리를 함께
    queue = deque([(0, 0)])
    while queue:
        y, x = queue.popleft()
        if (y, x) == (h - 1, w - 1):
            return dist[y, x]
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < h and 0 <= nx < w and grid[ny][nx] == 0 and (ny, nx) not in dist:
                dist[ny, nx] = dist[y, x] + 1  # 넣을 때 표시한다
                queue.append((ny, nx))
    return -1

print(shortest([[0, 1, 0], [0, 0, 0], [1, 1, 0]]))
```

- **가장 적은 걸음**은 BFS, **모두 가 보기나 묶음 세기**는 DFS도 됩니다.

## DP: 작은 답을 적어 두고 다시 쓰기

```python run
def coins(kinds, amount):           # amount를 만드는 가장 적은 동전 수
    INF = float("inf")
    dp = [0] + [INF] * amount       # dp[n]: n원을 만드는 답
    for n in range(1, amount + 1):
        for coin in kinds:
            if coin <= n:
                dp[n] = min(dp[n], dp[n - coin] + 1)
    return dp[amount] if dp[amount] < INF else -1

print(coins([1, 3, 4], 6), coins([5], 3))
```

- **① dp[i]의 뜻 → ② 앞의 답으로 만드는 식 → ③ 처음 값 → ④ 채우는 순서** 차례로 정합니다.
