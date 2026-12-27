package main

import (
	"bufio"
	"fmt"
	"os"
)

func escape(h int, w int, g [][]int) int {
	// <solve> return -1
	dist := make([]int, h*w)
	for i := range dist {
		dist[i] = ⟦-1⟧
	}
	dist[0] = 0
	queue := []int{0}
	for i := 0; i < ⟦len(queue)⟧; i++ {
		at := queue[i]
		for _, way := range [][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}} {
			y, x := at/w+way[0], at%w+way[1]
			if y < 0 || y >= h || x < 0 || x >= w || ⟦g[y][x] == 1⟧ || dist[y*w+x] != -1 {
				continue
			}
			dist[y*w+x] = ⟦dist[at] + 1⟧
			queue = ⟦append(queue, y*w+x)⟧
		}
	}
	return dist[h*w-1]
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
	fmt.Println(escape(h, w, g))
}
