package main

import (
	"bufio"
	"fmt"
	"os"
)

func spiral(h int, w int, g [][]int) []int {
	// <solve> return nil
	var out []int
	top, bottom, left, right := 0, h-1, 0, w-1
	for ⟦top <= bottom && left <= right⟧ {
		for x := left; x <= right; x++ {
			out = append(out, g[top][x])
		}
		⟦top++⟧
		for y := top; y <= bottom; y++ {
			out = append(out, g[y][⟦right⟧])
		}
		right--
		for x := right; ⟦top <= bottom⟧ && x >= left; x-- {
			out = append(out, g[bottom][x])
		}
		bottom--
		for y := bottom; left <= right && y >= ⟦top⟧; y-- {
			out = append(out, g[y][left])
		}
		left++
	}
	return out
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var h int
	fmt.Fscan(in, &h)
	var w int
	fmt.Fscan(in, &w)
	g := make([][]int, h)
	for i := range g {
		g[i] = make([]int, w)
		for j := range g[i] {
			fmt.Fscan(in, &g[i][j])
		}
	}
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()
	for _, x := range spiral(h, w, g) {
		fmt.Fprint(out, x, " ")
	}
	fmt.Fprintln(out)
}
