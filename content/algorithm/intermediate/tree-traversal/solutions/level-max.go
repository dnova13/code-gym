package main

import (
	"bufio"
	"fmt"
	"os"
)

func levelMax(tree [][]int) []int {
	// <solve> return nil
	var best []int
	level := []int{⟦0⟧}
	for len(level) > 0 {
		top := 0
		var next []int // 다음 층
		for _, at := range ⟦level⟧ {
			top = max(top, tree[at][0])
			for _, child := range tree[at][1:] {
				if child != ⟦-1⟧ {
					next = ⟦append(next, child)⟧
				}
			}
		}
		best = append(best, top)
		level = ⟦next⟧
	}
	return best
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	tree := make([][]int, n)
	for i := range tree {
		tree[i] = make([]int, 3)
		for j := range tree[i] {
			fmt.Fscan(in, &tree[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range levelMax(tree) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
