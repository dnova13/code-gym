import sys


def days_needed(pages, limit):
    """하루 최대 limit쪽일 때 걸리는 날짜"""
    days, today = 1, 0
    for p in pages:
        if today + p > limit:
            days += 1
            today = 0
        today += p
    return days


def smallest_limit(pages, d):
    # <solve> return 0
    lo, hi = ⟦max(pages)⟧, sum(pages)
    while lo < hi:
        mid = (lo + hi) // 2
        if ⟦days_needed(pages, mid) <= d⟧:
            hi = mid
        else:
            lo = ⟦mid + 1⟧
    return lo
    # <end>


n, d, *pages = map(int, sys.stdin.read().split())
print(smallest_limit(pages, d))
