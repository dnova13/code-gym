	// 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
	best := make([]int, amount+1)
	for x := range best {
		best[x] = amount + 1
	}
	best[0] = 0
	for _, c := range unit {
		for x := c; x <= amount; x++ {
			best[x] = min(best[x], best[x-c]+1)
		}
	}
	if best[amount] > amount {
		return -1
	}
	return best[amount]
