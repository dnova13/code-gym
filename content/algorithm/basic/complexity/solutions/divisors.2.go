	// 소인수분해: 지수마다 (지수 + 1)을 곱한다
	count := 1
	for p := 2; p*p <= x; p++ {
		power := 0
		for x%p == 0 {
			x /= p
			power++
		}
		count *= power + 1
	}
	if x > 1 {
		count *= 2
	}
	return count
