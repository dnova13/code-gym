package main

import (
	"fmt"
	"slices"
)

func cheapest(n int, edges [][]int) int {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if parent[x] != x {
			parent[x] = find(parent[x])
		}
		return parent[x]
	}
	slices.SortFunc(edges, func(x, y []int) int { return x[2] - y[2] }) // 싼 선부터
	total := 0
	for _, e := range edges {
		a, b := find(e[0]), find(e[1])
		if a != b { // 같으면 고리가 생긴다
			parent[a] = b
			total += e[2]
		}
	}
	return total
}

func main() {
	fmt.Println(cheapest(4, [][]int{{0, 1, 3}, {0, 2, 2}, {1, 2, 1}, {2, 3, 4}}))
}
