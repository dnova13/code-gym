	// 유니온 파인드: i + n은 "i의 반대 팀"이다
	parent := make([]int, 2*n)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	for _, e := range edges {
		a, b := e[0], e[1]
		if find(a) == find(b) {
			return false
		}
		parent[find(a)] = find(b + n)
		parent[find(b)] = find(a + n)
	}
	return true
