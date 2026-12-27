	// 구간에 든 글자를 표시하고, 겹치면 왼쪽부터 지운다
	seen := map[byte]bool{}
	l, best := 0, 0
	for r := range len(s) {
		for seen[s[r]] {
			seen[s[l]] = false
			l++
		}
		seen[s[r]] = true
		best = max(best, r-l+1)
	}
	return best
