package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func joinCost(n int, k int, cables [][]int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	parent := make([]int, n+1)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int { // 무리의 대표
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	slices.SortFunc(cables, func(x, y []int) int { return ⟦x[2] - y[2]⟧ }) // 싼 줄부터
	groups, total := n, 0
	for _, cable := range cables {
		if ⟦groups == k⟧ {
			break // 무리가 k개가 되면 멈춘다
		}
		if a, b := find(cable[0]), find(cable[1]); ⟦a != b⟧ {
			parent[a] = b
			total += ⟦cable[2]⟧
			⟦groups--⟧
		}
	}
	return total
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
	cables := make([][]int, m)
	for i := range cables {
		cables[i] = make([]int, 3)
		for j := range cables[i] {
			fmt.Fscan(in, &cables[i][j])
		}
	}
	fmt.Println(joinCost(n, k, cables))
}
