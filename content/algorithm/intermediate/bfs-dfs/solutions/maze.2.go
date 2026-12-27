	// 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
	seen := make([][]bool, h)
	for y := range seen {
		seen[y] = make([]bool, w)
	}
	seen[0][0] = true
	now := [][2]int{{0, 0}}
	for steps := 0; len(now) > 0; steps++ {
		if seen[h-1][w-1] {
			return steps
		}
		after := [][2]int{}
		for _, at := range now {
			y, x := at[0], at[1]
			for _, to := range [][2]int{{y, x + 1}, {y + 1, x}, {y, x - 1}, {y - 1, x}} {
				ny, nx := to[0], to[1]
				if ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] == 1 || seen[ny][nx] {
					continue
				}
				seen[ny][nx] = true
				after = append(after, to)
			}
		}
		now = after
	}
	return -1
