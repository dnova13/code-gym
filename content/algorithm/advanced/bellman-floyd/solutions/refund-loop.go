package main

import (
	"bufio"
	"fmt"
	"os"
)

func hasRefundLoop(n int, roads [][]int) bool {
	// <solve> return false
	const far = 1 << 60
	dist := make([]int, n)
	for i := 1; i < n; i++ {
		dist[i] = far
	}
	for range ⟦n⟧ { // n-1번이면 정해져야 한다. 한 번 더 해 본다
		changed := false
		for _, road := range roads {
			from, to, cost := road[0], road[1], road[2]
			if ⟦dist[from] != far⟧ && ⟦dist[from]+cost < dist[to]⟧ {
				dist[to] = dist[from] + cost
				changed = ⟦true⟧
			}
		}
		if !changed {
			return ⟦false⟧
		}
	}
	return true
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	roads := make([][]int, m)
	for i := range roads {
		roads[i] = make([]int, 3)
		for j := range roads[i] {
			fmt.Fscan(in, &roads[i][j])
		}
	}
	if hasRefundLoop(n, roads) {
		fmt.Println("yes")
	} else {
		fmt.Println("no")
	}
}
