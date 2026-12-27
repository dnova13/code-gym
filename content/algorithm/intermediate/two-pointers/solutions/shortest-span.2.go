	// 왼쪽을 하나씩 옮기며, 모자라면 오른쪽을 늘린다
	n := len(a)
	r, total := 0, 0
	best := n + 1
	for l := range n {
		for r < n && total < target {
			total += a[r]
			r++
		}
		if total < target {
			break
		}
		best = min(best, r-l)
		total -= a[l]
	}
	if best > n {
		return 0
	}
	return best
