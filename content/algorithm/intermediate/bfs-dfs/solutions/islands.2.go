	// BFS로 땅을 하나씩 넓혀 간다
	count := 0
	for sy := range h {
		for sx := range w {
			if g[sy][sx] == 0 {
				continue
			}
			count++
			g[sy][sx] = 0
			queue := [][2]int{{sy, sx}}
			for i := 0; i < len(queue); i++ {
				y, x := queue[i][0], queue[i][1]
				for _, to := range [][2]int{{y, x + 1}, {y + 1, x}, {y, x - 1}, {y - 1, x}} {
					ny, nx := to[0], to[1]
					if ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] == 0 {
						continue
					}
					g[ny][nx] = 0
					queue = append(queue, to)
				}
			}
		}
	}
	return count
