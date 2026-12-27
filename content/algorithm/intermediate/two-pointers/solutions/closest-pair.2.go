	// 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
	slices.SortFunc(a, func(x, y int) int { return max(x, -x) - max(y, -y) })
	best := 2_000_000_000
	for i := 1; i < len(a); i++ {
		sum := a[i-1] + a[i]
		best = min(best, max(sum, -sum))
	}
	return best
