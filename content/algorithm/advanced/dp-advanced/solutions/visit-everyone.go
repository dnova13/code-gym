package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func shortestTour(n int, dist [][]int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	const far = 1_000_000_000
	full := 1 << n
	dp := make([][]int, full) // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
	for seen := range dp {
		dp[seen] = slices.Repeat([]int{far}, n)
	}
	dp[⟦1⟧][0] = 0 // 0번 집에만 들렀다
	for seen := 1; seen < full; seen++ {
		for now, d := range dp[seen] {
			if d == far {
				continue
			}
			for to := range n {
				if ⟦seen>>to&1 == 1⟧ {
					continue // 이미 들렀다
				}
				next := dp[⟦seen|1<<to⟧]
				next[to] = min(next[to], d+⟦dist[now][to]⟧)
			}
		}
	}
	return slices.Min(dp[⟦full-1⟧])
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	dist := make([][]int, n)
	for i := range dist {
		dist[i] = make([]int, n)
		for j := range dist[i] {
			fmt.Fscan(in, &dist[i][j])
		}
	}
	fmt.Println(shortestTour(n, dist))
}
