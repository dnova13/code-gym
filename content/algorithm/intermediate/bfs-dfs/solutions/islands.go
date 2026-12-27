package main

import (
	"bufio"
	"fmt"
	"os"
)

func countIslands(h int, w int, g [][]int) int {
	// <solve> return -1
	var sink func(y, x int)
	sink = func(y, x int) { // Go는 스택이 알아서 자라므로 재귀로 써도 된다
		if y < 0 || y >= h || x < 0 || x >= w || ⟦g[y][x] == 0⟧ {
			return
		}
		g[y][x] = ⟦0⟧ // 들른 땅은 바다로 바꾼다
		sink(y, x+1)
		sink(y+1, x)
		⟦sink(y, x-1)⟧
		sink(y-1, x)
	}
	count := 0
	for y := range h {
		for x := range w {
			if g[y][x] == 1 {
				⟦count++⟧
				sink(y, x)
			}
		}
	}
	return count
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
	fmt.Println(countIslands(h, w, g))
}
