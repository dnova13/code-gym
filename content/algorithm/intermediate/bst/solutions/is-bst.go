package main

import (
	"bufio"
	"fmt"
	"math"
	"os"
)

func isSearchTree(nodes [][]int) bool {
	// <solve> _ = math.MinInt
	// <solve> return false
	var stack []int
	before, now := math.MinInt, 1 // before: 바로 앞에 본 값
	for now != 0 || len(stack) > 0 {
		for now != 0 { // 왼쪽 끝까지 내려가며 쌓는다
			stack = append(stack, now)
			now = ⟦nodes[now-1][1]⟧
		}
		now = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		value := nodes[now-1][0]
		if ⟦value <= before⟧ {
			return false // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
		}
		before = ⟦value⟧
		now = ⟦nodes[now-1][2]⟧
	}
	return true
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	nodes := make([][]int, n)
	for i := range nodes {
		nodes[i] = make([]int, 3)
		for j := range nodes[i] {
			fmt.Fscan(in, &nodes[i][j])
		}
	}
	if isSearchTree(nodes) {
		fmt.Println("yes")
	} else {
		fmt.Println("no")
	}
}
