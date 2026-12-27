	// times가 곧 큐이므로 시작 위치만 옮긴다
	counts := make([]int, len(times))
	start := 0
	for i, t := range times {
		for times[start] < t-span {
			start++
		}
		counts[i] = i - start + 1
	}
	return counts
