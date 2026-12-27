package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
)

func powerLines(n int, lines [][]int) int {
	// <solve> _ = slices.Sort[[]int]
	// <solve> return -1
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	slices.SortFunc(lines, func(x, y []int) int { return ⟦x[2] - y[2]⟧ }) // 싼 것부터
	total, picked := 0, 0
	for _, line := range lines {
		a, b := find(line[0]), find(line[1])
		if ⟦a == b⟧ { // 이미 이어져 있다
			continue
		}
		⟦parent[a] = b⟧
		total += line[2]
		picked++
	}
	if picked != ⟦n-1⟧ {
		return -1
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
	lines := make([][]int, m)
	for i := range lines {
		lines[i] = make([]int, 3)
		for j := range lines[i] {
			fmt.Fscan(in, &lines[i][j])
		}
	}
	fmt.Println(powerLines(n, lines))
}
