package main

import (
	"bufio"
	"fmt"
	"os"
)

func countWalks(grid []string) int {
	// <solve> return -1
	open, empty := make([][]bool, len(grid)), 0
	for y, row := range grid {
		open[y] = make([]bool, len(row))
		for x := range row {
			if row[x] == '.' {
				open[y][x] = true
				empty++
			}
		}
	}
	var walk func(y, x, left int) int // left: 남은 칸 수
	walk = func(y, x, left int) int {
		if y < 0 || y >= len(open) || x < 0 || x >= len(open[0]) || !open[y][x] {
			return 0
		}
		if ⟦left == 1⟧ {
			return 1 // 마지막 칸에 섰다
		}
		open[y][x] = ⟦false⟧ // 밟은 칸을 막고
		ways := walk(y+1, x, left-1) + walk(y-1, x, left-1) + walk(y, x+1, left-1) + walk(y, x-1, left-1)
		open[y][x] = ⟦true⟧ // 돌아가기 전에 되돌린다
		return ways
	}
	return walk(0, 0, ⟦empty⟧)
	// <end>
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var h int
	fmt.Fscan(in, &h)
	var w int
	fmt.Fscan(in, &w)
	grid := make([]string, h)
	for i := range grid {
		fmt.Fscan(in, &grid[i])
	}
	fmt.Println(countWalks(grid))
}
