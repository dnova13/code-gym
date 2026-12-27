	// 구간의 양 끝에 길이를 적어 두고, 새 날이 오면 양옆을 잇는다
	length := map[int]int{}
	best := 0
	for _, day := range days {
		if length[day] > 0 {
			continue
		}
		left, right := length[day-1], length[day+1]
		total := left + 1 + right
		length[day] = total
		length[day-left] = total
		length[day+right] = total
		best = max(best, total)
	}
	return best
