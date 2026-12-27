package main

import (
	"bufio"
	"fmt"
	"os"
)

func canSplit(n int, edges [][]int) bool {
	// <solve> return false
	near := make([][]int, n)
	for _, e := range edges {
		near[e[0]] = append(near[e[0]], e[1])
		near[e[1]] = append(near[e[1]], e[0])
	}
	team := make([]int, n) // 0: 아직, 1과 -1: 두 팀
	for start := range n {
		if team[start] != 0 {
			continue
		}
		team[start] = 1
		queue := []int{start}
		for i := 0; i < len(queue); i++ {
			at := queue[i]
			for _, to := range near[at] {
				if ⟦team[to] == team[at]⟧ {
					return false
				}
				if team[to] == ⟦0⟧ {
					team[to] = ⟦-team[at]⟧
					queue = append(queue, to)
				}
			}
		}
	}
	return ⟦true⟧
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	edges := make([][]int, m)
	for i := range edges {
		edges[i] = make([]int, 2)
		for j := range edges[i] {
			fmt.Fscan(in, &edges[i][j])
		}
	}
	if canSplit(n, edges) {
		fmt.Println("yes")
	} else {
		fmt.Println("no")
	}
}
