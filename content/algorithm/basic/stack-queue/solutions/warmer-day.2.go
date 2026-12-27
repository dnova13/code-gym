	// 뒤에서부터 채우면, 이미 구한 답만큼 건너뛸 수 있다
	n := len(temps)
	wait := make([]int, n)
	for i := n - 2; i >= 0; i-- {
		j := i + 1
		for j < n && temps[j] <= temps[i] {
			if wait[j] == 0 {
				j = n
			} else {
				j += wait[j]
			}
		}
		if j < n {
			wait[i] = j - i
		}
	}
	return wait
