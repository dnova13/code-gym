	// 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
	lo, hi := longest, total
	best := hi
	for lo <= hi {
		mid := lo + (hi-lo)/2
		if daysNeeded(pages, mid) <= d {
			best = mid
			hi = mid - 1
		} else {
			lo = mid + 1
		}
	}
	return best
