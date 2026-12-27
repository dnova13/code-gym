package main

import "fmt"

func distances(n int, roads [][]int) []int {
	const far = 1 << 60
	dist := make([]int, n)
	for i := 1; i < n; i++ {
		dist[i] = far
	}
	for range n - 1 { // 모든 길을 n-1번 되풀이해 본다
		for _, road := range roads {
			from, to, cost := road[0], road[1], road[2]
			if dist[from] != far {
				dist[to] = min(dist[to], dist[from]+cost)
			}
		}
	}
	return dist
}

func main() {
	fmt.Println(distances(4, [][]int{{2, 3, 1}, {1, 2, -2}, {0, 1, 4}, {0, 2, 3}}))
}
