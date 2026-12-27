	// 2차원 표: best[i][w]는 앞의 i개로 무게 w까지 담을 때의 가치
	n := len(items)
	best := make([][]int, n+1)
	best[0] = make([]int, limit+1)
	for i := 1; i <= n; i++ {
		weight, value := items[i-1][0], items[i-1][1]
		best[i] = make([]int, limit+1)
		for w := 0; w <= limit; w++ {
			best[i][w] = best[i-1][w]
			if w >= weight {
				best[i][w] = max(best[i][w], best[i-1][w-weight]+value)
			}
		}
	}
	return best[n][limit]
