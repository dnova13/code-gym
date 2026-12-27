package main

import (
	"bufio"
	"fmt"
	"os"
)

func firstExtra(n int, cables [][]int) int {
	// <solve> return -1
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = ⟦parent[parent[x]]⟧
			x = parent[x]
		}
		return ⟦x⟧
	}
	for i, cable := range cables {
		a, b := find(cable[0]), ⟦find(cable[1])⟧
		if ⟦a == b⟧ { // 이미 이어져 있다
			return ⟦i + 1⟧
		}
		⟦parent[a] = b⟧
	}
	return 0
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	var m int
	fmt.Fscan(in, &m)
	cables := make([][]int, m)
	for i := range cables {
		cables[i] = make([]int, 2)
		for j := range cables[i] {
			fmt.Fscan(in, &cables[i][j])
		}
	}
	fmt.Println(firstExtra(n, cables))
}
