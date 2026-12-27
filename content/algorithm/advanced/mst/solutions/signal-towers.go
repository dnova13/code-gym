package main

import (
	"bufio"
	"fmt"
	"os"
)

func connectTowers(spots [][]int) int {
	// <solve> return -1
	abs := func(x int) int { return max(x, -x) }
	n, total := len(spots), 0
	cost := make([]int, n) // 덩어리에서 그 탑까지의 가장 싼 선 하나
	joined := make([]bool, n)
	for i := 1; i < n; i++ {
		cost[i] = 1 << 60
	}
	for range n {
		at := -1
		for i := range n {
			if ⟦!joined[i]⟧ && (at == -1 || cost[i] < cost[at]) {
				at = i
			}
		}
		joined[at] = ⟦true⟧
		total += ⟦cost[at]⟧
		for i := range n {
			line := abs(spots[at][0]-spots[i][0]) + abs(spots[at][1]-spots[i][1])
			cost[i] = min(cost[i], ⟦line⟧) // 합이 아니라 선 하나
		}
	}
	return total
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	spots := make([][]int, n)
	for i := range spots {
		spots[i] = make([]int, 2)
		for j := range spots[i] {
			fmt.Fscan(in, &spots[i][j])
		}
	}
	fmt.Println(connectTowers(spots))
}
