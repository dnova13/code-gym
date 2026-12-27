package main

import (
	"bufio"
	"fmt"
	"os"
)

func longestPath(tree [][]int) int {
	// <solve> return -1
	best := 0
	var height func(int) int
	height = func(node int) int { // 아래로 가장 긴 길의 노드 수
		if node == -1 {
			return ⟦0⟧
		}
		left, right := height(tree[node][0]), height(tree[node][1])
		best = max(best, ⟦left+right⟧)
		return ⟦1 + max(left, right)⟧
	}
	height(0)
	return ⟦best⟧
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	tree := make([][]int, n)
	for i := range tree {
		tree[i] = make([]int, 2)
		for j := range tree[i] {
			fmt.Fscan(in, &tree[i][j])
		}
	}
	fmt.Println(longestPath(tree))
}
