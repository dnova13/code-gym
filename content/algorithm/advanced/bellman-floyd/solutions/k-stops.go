package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func cheapestFlight(n int, k int, flights [][]int) int {
	// <solve> _ = slices.Clone[[]int]
	// <solve> return -1
	const far = 1_000_000_000
	dist := slices.Repeat([]int{far}, n+1)
	dist[1] = 0
	for range ⟦k + 1⟧ { // 갈아타기 k번이면 비행기는 k+1번
		before := slices.⟦Clone⟧(dist) // 지난 바퀴의 값을 따로 둔다
		for _, f := range flights {
			from, to, cost := f[0], f[1], f[2]
			dist[to] = min(dist[to], ⟦before[from]+cost⟧)
		}
	}
	if dist[n] >= far {
		return -1
	}
	return dist[n]
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	var k int
	fmt.Fscan(in, &k)
	flights := make([][]int, m)
	for i := range flights {
		flights[i] = make([]int, 3)
		for j := range flights[i] {
			fmt.Fscan(in, &flights[i][j])
		}
	}
	fmt.Println(cheapestFlight(n, k, flights))
}
