	// 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
	counts := map[int]int{}
	for _, x := range a {
		counts[x]++
	}
	pairs := 0
	for _, x := range a {
		pairs += counts[target-x]
		if x*2 == target {
			pairs-- // 자기 자신은 짝이 아니다
		}
	}
	return pairs / 2
