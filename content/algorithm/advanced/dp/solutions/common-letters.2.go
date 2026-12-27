	// 바로 앞 줄만 있으면 된다
	before := make([]int, len(b)+1)
	for i := range len(a) {
		now := make([]int, len(b)+1)
		for j := 1; j <= len(b); j++ {
			if a[i] == b[j-1] {
				now[j] = before[j-1] + 1
			} else {
				now[j] = max(before[j], now[j-1])
			}
		}
		before = now
	}
	return before[len(b)]
